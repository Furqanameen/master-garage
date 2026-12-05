import { useState } from 'react';
import { adminApi } from './adminApi.js';

const empty = { currentPassword: '', newPassword: '', confirmPassword: '' };

export default function Account() {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setOk('');
    try {
      const d = await adminApi('/password', { method: 'POST', body: JSON.stringify(form) });
      setOk(d.message || 'Password updated.');
      setForm(empty);
    } catch (err) {
      setError(err.message || 'Could not update password.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="adm-head">
        <h1>Account</h1>
      </div>
      <p className="adm-muted">
        Change the admin sign-in password. You must already be signed in and know the current password —
        this page cannot be used by outsiders who only guess the URL. Use at least 12 characters with letters and numbers.
      </p>
      <form className="adm-form" onSubmit={submit} style={{ maxWidth: 420 }}>
        <label>
          Current password
          <input
            type="password"
            autoComplete="current-password"
            value={form.currentPassword}
            onChange={set('currentPassword')}
            required
          />
        </label>
        <label>
          New password
          <input
            type="password"
            autoComplete="new-password"
            value={form.newPassword}
            onChange={set('newPassword')}
            required
            minLength={12}
          />
        </label>
        <label>
          Confirm new password
          <input
            type="password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={set('confirmPassword')}
            required
            minLength={12}
          />
        </label>
        {error && <p className="adm-error" role="alert">{error}</p>}
        {ok && <p className="adm-ok" role="status">{ok}</p>}
        <button className="adm-btn" type="submit" disabled={busy}>
          {busy ? 'Saving…' : 'Update password'}
        </button>
      </form>
    </>
  );
}
