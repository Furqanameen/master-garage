import { useParams } from 'react-router-dom';
import { Link } from '../components/Link.jsx';
import { useApi, isNotFound } from '../api.js';
import { useSeo } from '../seo.js';
import { PageHero } from '../components/Content.jsx';
import { crumbsForJob } from '../breadcrumbs.js';
import LeadForm from '../components/LeadForm.jsx';
import NotFound from './NotFound.jsx';
import ServerContent from '../components/ServerContent.jsx';

export default function JobPost() {
  const { slug } = useParams();
  const { data: job, error, loading } = useApi(`/job?slug=${encodeURIComponent(slug)}`);

  useSeo({
    title: job?.seo_title || job?.title,
    description: job?.meta_description || job?.excerpt,
    canonicalPath: job?.path,
    noindex: isNotFound(error),
    skip: loading || (!!error && !isNotFound(error)),
  });

  if (loading) return <ServerContent />;
  if (isNotFound(error)) return <NotFound />;
  if (error || !job) return <ServerContent failed />;

  return (
    <>
      <PageHero
        h1={job.title}
        subtitle={`${job.employment_type}${job.department ? ` · ${job.department}` : ''} · ${job.location}`}
        breadcrumbs={crumbsForJob(job)}
      />
      <div className="container narrow">
        <p className="meta"><Link to="/careers/">All open roles</Link></p>
        <article className="prose" dangerouslySetInnerHTML={{ __html: job.body_html || `<p>${job.excerpt || ''}</p>` }} />
      </div>
      <LeadForm apply title="Apply for this role" />
    </>
  );
}
