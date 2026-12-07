/** Inline markdown links: [label](/path/) → HTML or tokens for React. */

const LINK_RE = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;

export function extractMarkdownLinks(text = '') {
  const links = [];
  String(text).replace(LINK_RE, (_m, label, href) => {
    links.push({ href, text: label });
    return _m;
  });
  return links;
}

export function countMarkdownLinks(value) {
  if (typeof value === 'string') return extractMarkdownLinks(value).length;
  if (Array.isArray(value)) return value.reduce((n, v) => n + countMarkdownLinks(v), 0);
  if (value && typeof value === 'object') {
    return Object.values(value).reduce((n, v) => n + countMarkdownLinks(v), 0);
  }
  return 0;
}

/** Split text into ['plain', {href,text}, 'plain', ...] */
export function richTextParts(text = '') {
  const s = String(text);
  const parts = [];
  let last = 0;
  LINK_RE.lastIndex = 0;
  let m;
  while ((m = LINK_RE.exec(s))) {
    if (m.index > last) parts.push(s.slice(last, m.index));
    parts.push({ href: m[2], text: m[1] });
    last = m.index + m[0].length;
  }
  if (last < s.length) parts.push(s.slice(last));
  return parts.length ? parts : [s];
}

export function richTextToHtml(text, { escapeHtml, encodePath }) {
  return richTextParts(text).map((p) => {
    if (typeof p === 'string') return escapeHtml(p);
    return `<a href="${escapeHtml(encodePath(p.href))}">${escapeHtml(p.text)}</a>`;
  }).join('');
}
