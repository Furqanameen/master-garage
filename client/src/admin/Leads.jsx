import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { adminApi } from './adminApi.js';

function when(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return String(iso);
  }
}

export function LeadList() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const load = () => adminApi('/leads').then(setRows).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function remove(row) {
    if (!window.confirm(`Delete enquiry from “${row.name}”?`)) return;
    await adminApi(`/leads/${row.id}`, { method: 'DELETE' });
    load();
  }

  if (!rows) return <p>{error || 'Loading…'}</p>;
  return (
    <>
      <div className="adm-head">
        <h1>Leads</h1>
        <button type="button" className="adm-btn adm-btn--ghost" onClick={load}>Refresh</button>
      </div>
      <p className="adm-muted">
        Booking and contact form submissions. Newest first. Emails still go to carcare; this list is the permanent record.
      </p>
      <table className="adm-table">
        <thead>
          <tr>
            <th>When</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Page</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{when(r.created_at)}</td>
              <td><Link to={`/admin/leads/${r.id}`}>{r.name}</Link></td>
              <td><a href={`tel:${r.phone}`}>{r.phone}</a></td>
              <td>{r.email ? <a href={`mailto:${r.email}`}>{r.email}</a> : '—'}</td>
              <td className="adm-muted">{r.source_page || '—'}</td>
              <td className="adm-row-actions">
                <Link to={`/admin/leads/${r.id}`}>View</Link>
                <button type="button" className="adm-link danger" onClick={() => remove(r)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <p className="adm-muted">No leads yet. Submit the booking form to see one appear here.</p>}
    </>
  );
}

export function LeadShow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [row, setRow] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    adminApi(`/leads/${id}`).then(setRow).catch((e) => setError(e.message));
  }, [id]);

  async function remove() {
    if (!window.confirm(`Delete enquiry from “${row?.name}”?`)) return;
    await adminApi(`/leads/${id}`, { method: 'DELETE' });
    navigate('/admin/leads');
  }

  if (!row) return <p>{error || 'Loading…'}</p>;

  const fields = [
    ['Name', row.name],
    ['Phone', row.phone],
    ['Email', row.email],
    ['Vehicle', row.vehicle],
    ['Service', row.service],
    ['Page', row.source_page],
    ['Submitted', when(row.created_at)],
    ['Message', row.message],
  ].filter(([, v]) => v);

  return (
    <>
      <div className="adm-head">
        <h1>{row.name}</h1>
        <div className="adm-row-actions">
          <Link className="adm-btn adm-btn--ghost" to="/admin/leads">Back</Link>
          {row.phone && (
            <a className="adm-btn" href={`tel:${row.phone}`}>Call</a>
          )}
          {row.email && (
            <a className="adm-btn adm-btn--ghost" href={`mailto:${row.email}`}>Email</a>
          )}
          <button type="button" className="adm-link danger" onClick={remove}>Delete</button>
        </div>
      </div>
      <table className="adm-table">
        <tbody>
          {fields.map(([k, v]) => (
            <tr key={k}>
              <th style={{ width: 140 }}>{k}</th>
              <td style={{ whiteSpace: k === 'Message' ? 'pre-wrap' : undefined }}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
