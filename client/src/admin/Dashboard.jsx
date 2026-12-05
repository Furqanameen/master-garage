import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { adminApi } from './adminApi.js';

export default function Dashboard() {
  const [counts, setCounts] = useState({ leads: 0, services: 0, specs: 0, posts: 0, jobs: 0 });
  useEffect(() => {
    Promise.all([
      adminApi('/leads'),
      adminApi('/services'),
      adminApi('/specializations'),
      adminApi('/posts'),
      adminApi('/jobs'),
    ]).then(([l, s, b, p, j]) => {
      setCounts({ leads: l.length, services: s.length, specs: b.length, posts: p.length, jobs: j.length });
    }).catch(() => {});
  }, []);
  return (
    <>
      <h1>Dashboard</h1>
      <p className="adm-lead">Booking enquiries land under Leads. You can also manage services, specialist makes, blog posts and jobs here.</p>
      <div className="adm-stats">
        <Link to="/admin/leads" className="adm-stat">
          <strong>{counts.leads}</strong>
          <span>Leads</span>
        </Link>
        <Link to="/admin/services" className="adm-stat">
          <strong>{counts.services}</strong>
          <span>Services</span>
        </Link>
        <Link to="/admin/specializations" className="adm-stat">
          <strong>{counts.specs}</strong>
          <span>Specializations</span>
        </Link>
        <Link to="/admin/blogs" className="adm-stat">
          <strong>{counts.posts}</strong>
          <span>Blog posts</span>
        </Link>
        <Link to="/admin/careers" className="adm-stat">
          <strong>{counts.jobs}</strong>
          <span>Jobs</span>
        </Link>
      </div>
      <div className="adm-actions">
        <Link className="adm-btn" to="/admin/leads">View leads</Link>
        <Link className="adm-btn" to="/admin/services/new">New service</Link>
        <Link className="adm-btn" to="/admin/specializations/new">New specialist make</Link>
        <Link className="adm-btn adm-btn--ghost" to="/admin/blogs/new">New blog post</Link>
        <Link className="adm-btn adm-btn--ghost" to="/admin/careers/new">New job</Link>
      </div>
    </>
  );
}
