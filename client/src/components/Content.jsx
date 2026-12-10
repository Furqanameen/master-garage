import { Link } from './Link.jsx';
import { useSite } from '../SiteContext.jsx';
import ContactActions, { PhoneIcon, LandlineIcon } from './SocialLinks.jsx';
import { crumbsForPage } from '../breadcrumbs.js';

/** Clickable NAP used in the footer, Contact page and About. */
export function ContactDetails({ hours = true, mapEmbed = false }) {
  const { site } = useSite();
  if (!site) return null;
  return (
    <div className="nap">
      <ContactActions site={site} />
      <ul className="nap__list">
        <li>
          <a href={site.mapUrl} target="_blank" rel="noopener noreferrer">
            {site.addressLine}
          </a>
        </li>
        <li>
          <a className="nap__line" href={`tel:${site.mobile}`}>
            <PhoneIcon size={15} />
            <span>Mobile: {site.mobileDisplay}</span>
          </a>
        </li>
        <li>
          <a className="nap__line" href={`tel:${site.landline}`}>
            <LandlineIcon size={15} />
            <span>Landline: {site.landlineDisplay}</span>
          </a>
        </li>
        <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
        {hours ? <li>{site.hours}</li> : null}
      </ul>
      {mapEmbed ? (
        <div className="nap__map">
          <a
            className="nap__map-link"
            href={site.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Master Mechanics Garage LLC on Google Maps"
          >
            <iframe
              title="Master Mechanics Garage LLC on Google Maps"
              src={`https://www.google.com/maps?q=${site.geoLat || 24.9685316},${site.geoLng || 55.1922678}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              tabIndex={-1}
            />
          </a>
          <p>
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer">
              Open garage location on Google Maps
            </a>
          </p>
        </div>
      ) : null}
    </div>
  );
}

export function Breadcrumbs({ items = [] }) {
  if (!items.length) return null;
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="breadcrumbs__list">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.path || c.name}-${i}`} className="breadcrumbs__item">
              {last || !c.path ? (
                <span className="breadcrumbs__current" aria-current={last ? 'page' : undefined}>{c.name}</span>
              ) : (
                <Link className="breadcrumbs__link" to={c.path}>{c.name}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export const PageHero = ({ h1, subtitle, image, kicker, compact = false, breadcrumbs, page }) => {
  const crumbs = breadcrumbs || (page ? crumbsForPage(page) : []);
  return (
    <section className={compact ? 'pagehero pagehero--compact' : 'pagehero'} style={image ? { '--hero': `url(${encodeURI(image)})` } : undefined}>
      <div className="container">
        <Breadcrumbs items={crumbs} />
        {!crumbs.length && kicker ? <p className="kicker">{kicker}</p> : null}
        <h1>{h1}</h1>
        {subtitle && <p className="pagehero__sub">{subtitle}</p>}
      </div>
    </section>
  );
};

/**
 * Service page hero — QS-style split: large H1 + subtitle left, booking request form right,
 * over a full-bleed workshop photo. Breadcrumbs sit under the hero.
 */
export function ServiceHero({ page, form }) {
  const image = page?.hero_image || page?.card_image;
  return (
    <section
      className="pagehero pagehero--service"
      style={image ? { '--hero': `url(${encodeURI(image)})` } : undefined}
    >
      <div className="container svc-hero">
        <div className="svc-hero__copy">
          <h1>{page?.h1 || page?.title}</h1>
          {page?.subtitle ? <p className="pagehero__sub">{page.subtitle}</p> : null}
        </div>
        <div className="svc-hero__aside svc-hero__aside--desktop">
          {form}
        </div>
      </div>
    </section>
  );
}

/** Render plain text with optional [label](/path/) markdown links. */
function RichText({ text }) {
  const s = String(text ?? '');
  const parts = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(s))) {
    if (m.index > last) parts.push(s.slice(last, m.index));
    parts.push({ href: m[2], text: m[1] });
    last = m.index + m[0].length;
  }
  if (last < s.length) parts.push(s.slice(last));
  if (!parts.length) return s;
  return parts.map((p, i) => (
    typeof p === 'string'
      ? <span key={i}>{p}</span>
      : <Link key={i} to={p.href}>{p.text}</Link>
  ));
}

function Bullets({ items }) {
  return (
    <ul className="checks">
      {items.map((b, i) => (
        <li key={i}>
          {typeof b === 'string'
            ? <RichText text={b} />
            : <><strong>{b.title}</strong> – <RichText text={b.text} /></>}
        </li>
      ))}
    </ul>
  );
}

/** Anchor text is the target page’s Dubai search phrase, not the menu label. */
function relatedItems(links, nav) {
  const all = [...(nav?.services || []), ...(nav?.brands || []), ...(nav?.locations || [])];
  return (links || []).map((l) => {
    if (l && typeof l === 'object' && l.href) {
      return { href: l.href, text: l.text || l.href };
    }
    const href = String(l);
    const decoded = decodeURIComponent(href);
    const hit = all.find((x) => x.path === decoded || x.path === href);
    const text = hit?.keyword || hit?.label || decoded.replace(/\/$/, '').split('/').pop().replace(/-/g, ' ');
    return { href, text };
  });
}

function RelatedLinks({ links }) {
  const { nav } = useSite();
  const items = relatedItems(links, nav);
  if (!items.length) return null;
  return (
    <ul className="related">
      {items.map((l) => <li key={l.href}><Link to={l.href}>{l.text}</Link></li>)}
    </ul>
  );
}

export function RelatedStrip({ links, title = 'Explore related pages' }) {
  if (!links?.length) return null;
  return (
    <section className="container narrow related-block">
      <h2>{title}</h2>
      <p className="related-block__hint">Services, specialist makes and guides that match this page.</p>
      <RelatedLinks links={links} />
    </section>
  );
}

export function Faq({ items = [], title = 'Frequently asked questions' }) {
  if (!items.length) return null;
  return (
    <section className="faq">
      <h2>{title}</h2>
      {items.map((f, i) => (
        <details key={i}>
          <summary>{f.q || f.question}</summary>
          <p><RichText text={f.a || f.answer} /></p>
        </details>
      ))}
    </section>
  );
}

/** Drop WP hero headings so they do not repeat the page banner h1. */
export function stripDuplicateHero(html = '') {
  let out = String(html);
  for (let i = 0; i < 6; i += 1) {
    const m = out.match(/^\s*<(h[1-6])\b[^>]*>[\s\S]*?<\/\1>/i);
    if (!m) break;
    out = out.slice(m[0].length);
  }
  return out.trim();
}

/** Renders `content` JSON (intro + sections) or imported `body_html`. */
export function Article({ content = {}, bodyHtml, faq, h1 }) {
  const intro = Array.isArray(content.intro) ? content.intro : content.intro ? [content.intro] : [];
  const html = bodyHtml ? stripDuplicateHero(bodyHtml) : '';
  return (
    <article className="article">
      {html ? (
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <>
          {intro.map((p, i) => <p key={i} className="lead-p"><RichText text={p} /></p>)}
          {(content.sections || []).map((s, i) => (
            <section key={i}>
              {s.heading && <h2>{s.heading}</h2>}
              {s.paragraphs?.map((p, j) => <p key={j}><RichText text={p} /></p>)}
              {s.bullets && <Bullets items={s.bullets} />}
              {(s.related_links || s.links) && <RelatedLinks links={s.related_links || s.links} />}
            </section>
          ))}
        </>
      )}
      <Faq items={faq} />
    </article>
  );
}
