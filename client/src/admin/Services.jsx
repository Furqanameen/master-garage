import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { adminApi } from './adminApi.js';
import Editor from './Editor.jsx';

function slugFrom(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function ServiceList() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const load = () => adminApi('/services').then(setRows).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function remove(row) {
    if (!window.confirm(`Delete “${row.nav_label || row.h1}”? This cannot be undone.`)) return;
    await adminApi(`/services/${row.id}`, { method: 'DELETE' });
    load();
  }

  if (!rows) return <p>{error || 'Loading…'}</p>;
  return (
    <>
      <div className="adm-head">
        <h1>Services</h1>
        <Link className="adm-btn" to="/admin/services/new">New service</Link>
      </div>
      <table className="adm-table">
        <thead><tr><th>Name</th><th>URL</th><th>Menu</th><th>Published</th><th /></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td><Link to={`/admin/services/${r.id}`}>{r.nav_label || r.h1}</Link></td>
              <td><code>{r.path}</code></td>
              <td>{r.in_menu ? 'Yes' : 'No'}</td>
              <td>{r.published ? 'Yes' : 'Draft'}</td>
              <td className="adm-row-actions">
                <Link to={`/admin/services/${r.id}`}>View</Link>
                <Link to={`/admin/services/${r.id}/edit`}>Edit</Link>
                <button type="button" className="adm-link danger" onClick={() => remove(r)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export function ServiceForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [k]: v, ...(k === 'h1' && !id ? { slug: slugFrom(e.target.value) } : {}) }));
  };

  useEffect(() => {
    if (!id) {
      setForm({
        h1: '', title: '', slug: '', nav_label: '', subtitle: '', meta_description: '',
        card_image: '', body_html: '', faq: [], in_menu: true, published: true, sort_order: 50,
      });
      return;
    }
    adminApi(`/services/${id}`).then((r) => {
      setForm({
        ...r,
        slug: r.path.replace(/^\/|\/$/g, ''),
        body_html: r.body_html || '',
        faq: Array.isArray(r.faq) ? r.faq.map((f) => ({ q: f.q || f.question || '', a: f.a || f.answer || '' })) : [],
      });
    }).catch((e) => setError(e.message));
  }, [id]);

  async function uploadCard(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const body = new FormData();
    body.append('file', file);
    const { url } = await adminApi('/upload', { method: 'POST', body });
    setForm((f) => ({ ...f, card_image: url }));
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const payload = { ...form, title: form.title || form.h1, nav_label: form.nav_label || form.h1 };
      const saved = id
        ? await adminApi(`/services/${id}`, { method: 'PUT', body: JSON.stringify(payload) })
        : await adminApi('/services', { method: 'POST', body: JSON.stringify(payload) });
      navigate(`/admin/services/${saved.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (!form) return <p>{error || 'Loading…'}</p>;
  return (
    <form className="adm-form" onSubmit={submit}>
      <h1>{id ? 'Edit service' : 'New service'}</h1>
      <label>Headline (H1)<input value={form.h1} onChange={set('h1')} required /></label>
      <label>Menu label<input value={form.nav_label} onChange={set('nav_label')} placeholder="Shown in Services menu" /></label>
      <label>SEO title<input value={form.title} onChange={set('title')} /></label>
      <label>URL slug<code>/{form.slug || '…'}/</code><input value={form.slug} onChange={set('slug')} required /></label>
      <label>Subtitle<input value={form.subtitle || ''} onChange={set('subtitle')} /></label>
      <label>Meta description<textarea rows="2" value={form.meta_description || ''} onChange={set('meta_description')} /></label>
      <label>Card / cover image
        {form.card_image && <img className="adm-thumb" src={form.card_image} alt="" />}
        <input value={form.card_image || ''} onChange={set('card_image')} placeholder="/uploads/…" />
        <input type="file" accept="image/*" onChange={(e) => uploadCard(e).catch((err) => setError(err.message))} />
      </label>
      <label>Body (Visual or Source)
        <Editor key={id || 'new'} value={form.body_html} onChange={(html) => setForm((f) => ({ ...f, body_html: html }))} />
      </label>
      <FaqEditor items={form.faq || []} onChange={(faq) => setForm((f) => ({ ...f, faq }))} />
      <div className="adm-checks">
        <label><input type="checkbox" checked={!!form.in_menu} onChange={set('in_menu')} /> Show in Services menu</label>
        <label><input type="checkbox" checked={!!form.published} onChange={set('published')} /> Published</label>
        <label>Order<input type="number" value={form.sort_order} onChange={set('sort_order')} /></label>
      </div>
      {error && <p className="adm-error">{error}</p>}
      <div className="adm-actions">
        <button className="adm-btn" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
        <Link to={id ? `/admin/services/${id}` : '/admin/services'} className="adm-btn adm-btn--ghost">Cancel</Link>
      </div>
    </form>
  );
}

export function ServiceShow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [row, setRow] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    adminApi(`/services/${id}`).then(setRow).catch((e) => setError(e.message));
  }, [id]);

  async function remove() {
    if (!window.confirm('Delete this service?')) return;
    await adminApi(`/services/${id}`, { method: 'DELETE' });
    navigate('/admin/services');
  }

  if (!row) return <p>{error || 'Loading…'}</p>;
  return (
    <>
      <div className="adm-head">
        <h1>{row.h1}</h1>
        <div className="adm-actions">
          <a className="adm-btn adm-btn--ghost" href={row.path} target="_blank" rel="noreferrer">Open on site</a>
          <Link className="adm-btn" to={`/admin/services/${id}/edit`}>Edit</Link>
          <button type="button" className="adm-btn adm-btn--danger" onClick={remove}>Delete</button>
        </div>
      </div>
      <p className="adm-muted">{row.path} · {row.published ? 'Published' : 'Draft'}</p>
      {row.card_image && <img className="adm-hero" src={row.card_image} alt="" />}
      <article className="prose adm-preview" dangerouslySetInnerHTML={{ __html: row.body_html || '<p>No body yet.</p>' }} />
    </>
  );
}

/**
 * FAQ list for a page. Shown on the page under the body and used for FAQPage JSON-LD.
 * Plain text; links can be written as [label](/path/).
 */
export function FaqEditor({ items, onChange }) {
  const update = (i, key, value) => onChange(items.map((f, j) => (j === i ? { ...f, [key]: value } : f)));
  const remove = (i) => onChange(items.filter((_, j) => j !== i));
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = items.slice();
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <fieldset className="adm-faq">
      <legend>FAQs ({items.length})</legend>
      <p className="adm-muted">Shown under the page content and used for Google's FAQ markup. Plain text; links as [label](/path/).</p>
      {items.map((f, i) => (
        <div className="adm-faq__item" key={i}>
          <label>Question {i + 1}<input value={f.q} maxLength={300} onChange={(e) => update(i, 'q', e.target.value)} /></label>
          <label>Answer<textarea rows="3" value={f.a} maxLength={1500} onChange={(e) => update(i, 'a', e.target.value)} /></label>
          <div className="adm-actions">
            <button type="button" className="adm-btn adm-btn--ghost" onClick={() => move(i, -1)} disabled={i === 0}>Up</button>
            <button type="button" className="adm-btn adm-btn--ghost" onClick={() => move(i, 1)} disabled={i === items.length - 1}>Down</button>
            <button type="button" className="adm-btn adm-btn--danger" onClick={() => remove(i)}>Remove</button>
          </div>
        </div>
      ))}
      <button type="button" className="adm-btn adm-btn--ghost" onClick={() => onChange([...items, { q: '', a: '' }])}>Add FAQ</button>
    </fieldset>
  );
}

