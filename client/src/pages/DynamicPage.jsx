import { useLocation } from 'react-router-dom';
import { useApi, isNotFound } from '../api.js';
import { useSeo } from '../seo.js';
import { PageHero, ServiceHero, Article, RelatedStrip, ContactDetails, Breadcrumbs } from '../components/Content.jsx';
import LeadForm from '../components/LeadForm.jsx';
import GoogleReviews from '../components/GoogleReviews.jsx';
import { crumbsForPage } from '../breadcrumbs.js';
import Home from './Home.jsx';
import { ServicesIndex, SpareParts, FaqPage, GalleryPage, BlogIndex, SpecializationsIndex, CareersIndex, BrandPage, ContactPage, BookingPage } from './Lists.jsx';
import NotFound from './NotFound.jsx';
import ServerContent from '../components/ServerContent.jsx';

const withSlash = (p) => (p.endsWith('/') ? p : p + '/');

export default function DynamicPage() {
  const { pathname } = useLocation();
  const path = withSlash(pathname);
  const { data: page, error, loading } = useApi(`/page?path=${encodeURIComponent(path)}`);

  const notFound = isNotFound(error);

  useSeo({
    title: page?.title || (notFound ? 'Page not found – Master Mechanics' : undefined),
    description: page?.meta_description,
    canonicalPath: page?.path,
    image: page?.hero_image || page?.card_image,
    noindex: notFound || !!page?.noindex,
    // Only a real 404 may change robots/canonical; otherwise keep the server's <head>.
    skip: loading || (!!error && !notFound),
  });

  if (loading) return <ServerContent />;
  if (notFound) return <NotFound />;
  if (error || !page) return <ServerContent failed />;

  switch (page.type) {
    case 'home': return <Home page={page} />;
    case 'services_index': return <ServicesIndex page={page} />;
    case 'spare_parts': return <SpareParts page={page} />;
    case 'faq': return <FaqPage page={page} />;
    case 'gallery': return <GalleryPage page={page} />;
    case 'specializations_index': return <SpecializationsIndex page={page} />;
    case 'brand':
    case 'specialization': return <BrandPage page={page} />;
    case 'careers_index': return <CareersIndex page={page} />;
    case 'contact': return <ContactPage page={page} />;
    case 'booking': return <BookingPage page={page} />;
    case 'blog_index':
    case 'blog_category': return <BlogIndex page={page} />;
    case 'service': {
      const related = page.content?.related_links || page.content?.related;
      return (
        <>
          <ServiceHero
            page={page}
            form={<LeadForm panel title="Send your booking request" />}
          />
          <div className="container svc-crumbs">
            <Breadcrumbs items={crumbsForPage(page)} />
          </div>
          <div className="container narrow">
            <Article content={page.content} bodyHtml={page.body_html} faq={page.faq} h1={page.h1 || page.title} />
          </div>
          {/* Mobile: contact card under content when hero aside is hidden */}
          <div className="container svc-hero__aside svc-hero__aside--mobile">
            <LeadForm panel title="Send your booking request" />
          </div>
          <GoogleReviews limit={6} />
          <RelatedStrip links={related} title="Related services & specialist makes" />
          <LeadForm />
        </>
      );
    }
    default: { // static | location
      const related = page.content?.related_links || page.content?.related;
      const kicker = page.type === 'location' ? 'Areas we serve' : undefined;
      if (page.path === '/contact/') return <ContactPage page={page} />;
      if (page.path === '/booking/') return <BookingPage page={page} />;
      const about = page.path === '/about/';
      const aboutContent = about
        ? { ...page.content, sections: (page.content?.sections || []).filter((s) => !/contact/i.test(s.heading || '')) }
        : page.content;
      return (
        <>
          <PageHero
            h1={page.h1 || page.title}
            subtitle={page.subtitle}
            image={page.type === 'static' ? page.hero_image : null}
            kicker={kicker}
            page={page}
          />
          <div className="container narrow">
            <Article content={aboutContent} bodyHtml={about ? null : page.body_html} faq={page.faq} h1={page.h1 || page.title} />
            {about ? <><h2>Contact us</h2><ContactDetails /></> : null}
          </div>
          {page.path !== '/about/' && page.path !== '/thank-you/' ? (
            <RelatedStrip
              links={related}
              title={page.type === 'location' ? 'Services & specialist makes nearby' : 'Explore related pages'}
            />
          ) : null}
          {page.path !== '/thank-you/' && (
            <LeadForm />
          )}
        </>
      );
    }
  }
}
