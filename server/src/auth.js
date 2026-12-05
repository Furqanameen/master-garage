import crypto from 'node:crypto';
import { config } from './config.js';
import { query } from './db.js';

const COOKIE = 'mm_admin';
const MAX_AGE_MS = 8 * 60 * 60 * 1000; // 8 hours
const SCRYPT = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const lockout = new Map(); // ip -> { fails, until }
const WEAK = /^(admin123|admin|password|12345678|change-me|changeme|mastermechanics|master123)$/i;

function sha(s) {
  return crypto.createHash('sha256').update(String(s)).digest();
}

function safeEqual(a, b) {
  if (!Buffer.isBuffer(a) || !Buffer.isBuffer(b) || a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/** Env-bootstrap hash (legacy salt derived from SESSION_SECRET). */
function scryptEnv(password) {
  const salt = sha(`mm-admin:${config.sessionSecret}`);
  return crypto.scryptSync(String(password), salt, 64, SCRYPT);
}

function scryptSalted(password, salt) {
  return crypto.scryptSync(String(password), salt, 64, SCRYPT);
}

function encodeStored(salt, hash) {
  return `v1$${salt.toString('base64url')}$${hash.toString('base64url')}`;
}

function decodeStored(raw) {
  const parts = String(raw || '').split('$');
  if (parts.length !== 3 || parts[0] !== 'v1') return null;
  try {
    const salt = Buffer.from(parts[1], 'base64url');
    const hash = Buffer.from(parts[2], 'base64url');
    if (salt.length < 8 || hash.length !== 64) return null;
    return { salt, hash };
  } catch {
    return null;
  }
}

const userHash = sha(config.adminUser);
let verifier = { kind: 'env', hash: scryptEnv(config.adminPassword) };

export function validateStrongPassword(password) {
  const p = String(password || '');
  if (p.length < 12) return 'Use at least 12 characters.';
  if (p.length > 200) return 'Password is too long.';
  if (WEAK.test(p)) return 'That password is too common. Choose a stronger one.';
  if (!/[A-Za-z]/.test(p) || !/[0-9]/.test(p)) return 'Include at least one letter and one number.';
  return '';
}

export async function loadAdminAuth() {
  try {
    const { rows } = await query('SELECT password_hash FROM admin_auth WHERE id = 1');
    const decoded = decodeStored(rows[0]?.password_hash);
    if (decoded) {
      verifier = { kind: 'stored', salt: decoded.salt, hash: decoded.hash };
      console.log('[admin] using password saved from admin UI');
      return;
    }
  } catch (err) {
    console.warn('[admin] could not load saved password — using ADMIN_PASSWORD from env:', err?.message || err);
  }
  verifier = { kind: 'env', hash: scryptEnv(config.adminPassword) };
}

function passwordMatches(password) {
  if (verifier.kind === 'stored') {
    return safeEqual(scryptSalted(password, verifier.salt), verifier.hash);
  }
  return safeEqual(scryptEnv(password), verifier.hash);
}

function sign(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', config.sessionSecret).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function unsign(token) {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', config.sessionSecret).update(data).digest('base64url');
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const payload = JSON.parse(Buffer.from(data, 'base64url').toString());
    if (payload?.v !== 1 || !payload?.exp || payload.exp < Date.now() || !payload.u) return null;
    return payload;
  } catch {
    return null;
  }
}

export function parseCookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i < 1) continue;
    out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

function cookieFlags() {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  return `HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age=${Math.floor(MAX_AGE_MS / 1000)}${secure}`;
}

export function setSession(res, user) {
  const token = sign({ v: 1, u: user, exp: Date.now() + MAX_AGE_MS, n: crypto.randomBytes(16).toString('hex') });
  res.append('Set-Cookie', `${COOKIE}=${token}; ${cookieFlags()}`);
}

export function clearSession(res) {
  res.append('Set-Cookie', `${COOKIE}=; HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age=0`);
}

export function readSession(req) {
  return unsign(parseCookies(req)[COOKIE]);
}

function clientIp(req) {
  const xf = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return xf || req.ip || req.socket?.remoteAddress || 'unknown';
}

export function loginAllowed(req) {
  const ip = clientIp(req);
  const row = lockout.get(ip);
  if (row?.until && row.until > Date.now()) {
    return { ok: false, wait: Math.ceil((row.until - Date.now()) / 1000) };
  }
  return { ok: true, ip };
}

export function recordLoginFail(ip) {
  const row = lockout.get(ip) || { fails: 0, until: 0 };
  row.fails += 1;
  if (row.fails >= 8) {
    row.until = Date.now() + 15 * 60 * 1000;
    row.fails = 0;
  }
  lockout.set(ip, row);
}

export function recordLoginOk(ip) {
  lockout.delete(ip);
}

export function checkCredentials(username, password) {
  // Always hash so timing does not reveal whether the username exists.
  const passOk = passwordMatches(password);
  const userOk = safeEqual(sha(username), userHash);
  return userOk && passOk;
}

export async function changeAdminPassword(currentPassword, newPassword) {
  if (!passwordMatches(currentPassword)) {
    const err = new Error('Current password is wrong.');
    err.status = 400;
    throw err;
  }
  const strength = validateStrongPassword(newPassword);
  if (strength) {
    const err = new Error(strength);
    err.status = 400;
    throw err;
  }
  if (String(currentPassword) === String(newPassword)) {
    const err = new Error('New password must be different from the current one.');
    err.status = 400;
    throw err;
  }
  const salt = crypto.randomBytes(16);
  const hash = scryptSalted(newPassword, salt);
  const encoded = encodeStored(salt, hash);
  await query(
    `INSERT INTO admin_auth (id, password_hash, updated_at)
     VALUES (1, $1, now())
     ON CONFLICT (id) DO UPDATE SET password_hash = EXCLUDED.password_hash, updated_at = now()`,
    [encoded],
  );
  verifier = { kind: 'stored', salt, hash };
}

export function requireAdmin(req, res, next) {
  const session = readSession(req);
  if (!session?.u) return res.status(401).json({ error: 'Please sign in.' });
  req.admin = session.u;
  next();
}

/** Block cross-site POSTs so a planted form cannot use the admin cookie. */
export function requireSameOrigin(req, res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  const origin = req.headers.origin;
  const referer = req.headers.referer;
  const allowed = config.adminOrigins;
  const hostOf = (u) => {
    try { return new URL(u).host; } catch { return ''; }
  };
  if (origin) {
    if (!allowed.has(hostOf(origin))) return res.status(403).json({ error: 'Forbidden.' });
    return next();
  }
  if (referer) {
    if (!allowed.has(hostOf(referer))) return res.status(403).json({ error: 'Forbidden.' });
  }
  next();
}
