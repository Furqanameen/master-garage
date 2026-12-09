import { useParams } from 'react-router-dom';
import { Link } from '../components/Link.jsx';
import { useApi, isNotFound } from '../api.js';
import { useSeo } from '../seo.js';
import { PageHero, Article, RelatedStrip } from '../components/Content.jsx';
import { crumbsForPost } from '../breadcrumbs.js';
import LeadForm from '../components/LeadForm.jsx';
import NotFound from './NotFound.jsx';
import ServerContent from '../components/ServerContent.jsx';

export default function BlogPost() {
  const { category, slug } = useParams();
  const { data: post, error, loading } = useApi(
    `/post?category=${encodeURIComponent(category)}&slug=${encodeURIComponent(slug)}`,
  );

  useSeo({
    title: post?.seo_title || post?.title,
    description: post?.meta_description || post?.excerpt,
    canonicalPath: post?.path,
    image: post?.image,
    noindex: isNotFound(error),
    skip: loading || (!!error && !isNotFound(error)),
  });

  if (loading) return <ServerContent />;
  if (isNotFound(error)) return <NotFound />;
  if (error || !post) return <ServerContent failed />;

  return (
    <>
      <PageHero h1={post.title} breadcrumbs={crumbsForPost(post)} />
      <div className="container narrow">
        <p className="meta">
          <time dateTime={post.published_at}>{new Date(post.published_at).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
          {' · '}<Link to="/blog/">All articles</Link>
          {post.category_slug ? <>{' · '}<Link to={`/blog/category/${post.category_slug}/`}>{post.category_name || 'Category'}</Link></> : null}
        </p>
        {post.image && <img className="post__img" src={post.image} alt={post.title} width="960" height="540" />}
        <Article content={post.content} bodyHtml={post.body_html} faq={post.faq} />
      </div>
      <RelatedStrip links={post.content?.related_links || post.content?.related} title="Related services & specialist makes" />
      <LeadForm title="Book a service" />
    </>
  );
}
