import { useState } from 'react';
import { Link } from '../components/Link.jsx';
import { useApi } from '../api.js';
import { useSite } from '../SiteContext.jsx';
import { PageHero, Faq, Article, RelatedStrip, ContactDetails } from '../components/Content.jsx';
import LeadForm from '../components/LeadForm.jsx';
import { brandHref, GROUP_HREF } from '../brandLinks.js';

const enc = (p) => encodeURI(p);
const LOGO = '/images/master-mechanics-garage-logo.png';

/** Inline [label](/path/) links for index page body copy. */
function RichInline({ text }) {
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
      : <Link key={i} to={enc(p.href)}>{p.text}</Link>
  ));
}

export function ServicesIndex({ page }) {
  const { data: services = [] } = useApi('/pages?type=service');
  const { data: brands = [] } = useApi('/pages?type=specialization');
  const { data: areas = [] } = useApi('/pages?type=location');
  const c = page.content;
  return (
    <>
      <PageHero h1={page.h1} subtitle={page.subtitle} page={page} />
      <div className="container">
        {c.intro?.map((p, i) => <p key={i} className="lead-p narrow"><RichInline text={p} /></p>)}
        <div className="grid grid--3 mt">
          {(services || []).map((s) => {
            const label = (s.keywords || '').split(',')[0].trim() || s.nav_label || s.h1;
            return (
              <Link className="tile" key={s.path} to={enc(s.path)}>
                <img
                  src={s.card_image || LOGO}
                  alt={`${label} – Master Mechanics Garage DIP`}
                  loading="lazy"
                  className={s.card_image ? '' : 'tile__logo'}
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>

        {(c.sections || []).map((s, i) => (
          <section key={i} className="mt">
            {s.heading ? <h2>{s.heading}</h2> : null}
            {s.paragraphs?.map((p, j) => <p key={j} className="narrow"><RichInline text={p} /></p>)}
            {s.bullets?.length ? (
              <ul className="checks cols">
                {s.bullets.map((b) => <li key={typeof b === 'string' ? b : b.title}><RichInline text={typeof b === 'string' ? b : `${b.title}: ${b.text}`} /></li>)}
              </ul>
            ) : null}
          </section>
        ))}

        {c.highlights?.length ? (
          <>
            <h2 className="mt">Also included</h2>
            <ul className="checks cols">{c.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          </>
        ) : null}
        {c.perks?.length ? <ul className="chips chips--left">{c.perks.map((h) => <li key={h}>{h}</li>)}</ul> : null}

        <h2 className="mt">Specializations</h2>
        <ul className="chips chips--left">{(brands || []).map((b) => <li key={b.path}><Link to={enc(b.path)}>{(b.keywords || '').split(',')[0].trim() || b.nav_label}</Link></li>)}</ul>
        <p className="mt"><Link to="/specializations/">car specialist DIP</Link></p>
        <h2 className="mt">Areas we serve</h2>
        <ul className="chips chips--left">{(areas || []).map((a) => <li key={a.path}><Link to={enc(a.path)}>{(a.keywords || '').split(',')[0].trim() || a.nav_label}</Link></li>)}</ul>
        <p className="mt">
          <Link to="/blog/">Car care blog</Link>
          {' · '}<Link to="/chinese-car-service-dip/">Chinese car service</Link>
          {' · '}<Link to="/german-car-specialist-dip/">German specialists</Link>
          {' · '}<Link to="/booking/">Book a service</Link>
        </p>
      </div>
      <RelatedStrip links={c.related_links || c.related} title="Popular services & specialist makes" />
      <LeadForm />
    </>
  );
}

export function BrandPage({ page }) {
  const { site } = useSite();
  const related = page.content?.related_links || page.content?.related;
  const c = page.content || {};
  const imgLabel = page.nav_label || page.h1 || 'Brand';
  const supportLabel = String(page.h1 || page.nav_label || 'your car')
    .replace(/\s+in\s+DIP\s*2.*$/i, '')
    .trim() || 'your car';
  const wa = site?.whatsapp;
  const waHref = wa ? `https://wa.me/${wa}` : null;
  const trust = [
    'Independent DIP 2 workshop',
    'Written estimates',
    'Genuine / OEM parts options',
    'WhatsApp booking',
  ];
  return (
    <>
      <PageHero
        h1={page.h1 || page.title}
        subtitle={page.subtitle}
        kicker="Specialize"
        page={page}
      />
      <div className="container narrow">
        {page.card_image && (
          <img
            src={page.card_image}
            alt={`${imgLabel} service Dubai – Master Mechanics Garage`}
            className="tile__logo"
            width="160"
            height="88"
            style={{ margin: '0 0 16px' }}
          />
        )}
        <ul className="chips chips--left brand-trust">
          {trust.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="brand-cta">
          <Link className="btn" to="/booking/">Book inspection</Link>
          {waHref ? (
            <a className="btn btn--wa" href={waHref} target="_blank" rel="noopener noreferrer">
              WhatsApp {site.mobileDisplay || ''}
            </a>
          ) : null}
        </div>
        <Article content={{ ...c, sections: (c.sections || []).filter((s) => !/related/i.test(s.heading || '')) }} faq={page.faq} h1={page.h1 || page.title} bodyHtml={page.body_html} />
        <section className="brand-cta-block mt">
          <h2>Need {supportLabel} support?</h2>
          <p>Share the model, year, VIN when available, and the symptom — Master Mechanics will reply with the next step from DIP 2.</p>
          <div className="brand-cta">
            <Link className="btn" to="/booking/">Book inspection</Link>
            {waHref ? (
              <a className="btn btn--wa" href={waHref} target="_blank" rel="noopener noreferrer">
                WhatsApp workshop
              </a>
            ) : null}
          </div>
        </section>
        <RelatedStrip links={related} title="Related services, makes & guides" />
      </div>
      <LeadForm />
    </>
  );
}

/** Leaf make URLs 301 into hubs — link customers straight to the hub. */
const MAKE_HUB = {
  '/bmw-service-dubai/': '/german-car-specialist-dip/',
  '/mercedes-service-dubai/': '/german-car-specialist-dip/',
  '/audi-service-dubai/': '/german-car-specialist-dip/',
  '/mini-service-dubai/': '/german-car-specialist-dip/',
  '/toyota-service-dubai/': '/japanese-car-service-dip/',
  '/nissan-service-dubai/': '/japanese-car-service-dip/',
  '/lexus-service-dubai/': '/japanese-car-service-dip/',
  '/honda-service-dubai/': '/japanese-car-service-dip/',
  '/mitsubishi-service-dubai/': '/japanese-car-service-dip/',
  '/infiniti-service-dubai/': '/japanese-car-service-dip/',
  '/suzuki-service-dubai/': '/japanese-car-service-dip/',
  '/mazda-service-dubai/': '/japanese-car-service-dip/',
  '/ford-service-dubai/': '/american-car-repair-dip/',
  '/chevrolet-service-dubai/': '/american-car-repair-dip/',
  '/gmc-service-dubai/': '/american-car-repair-dip/',
  '/mg-service-dubai/': '/chinese-car-service-dip/',
  '/chery-service-dubai/': '/chinese-car-service-dip/',
  '/jetour-service-dubai/': '/chinese-car-service-dip/',
  '/jac-service-dubai/': '/chinese-car-service-dip/',
  '/geely-service-dubai/': '/chinese-car-service-dip/',
  '/byd-service-dubai/': '/chinese-car-service-dip/',
};

function makeLabel(path = '') {
  return decodeURIComponent(path).replace(/\/$/, '').split('/').pop()
    .replace(/-service-dubai|-repair-dubai/g, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function SpecializationsIndex({ page }) {
  // Hubs are type=specialization; individual make pages are unpublished (301 → hub).
  const { data: hubs = [] } = useApi('/pages?type=specialization');
  const c = page.content || {};
  const groups = Array.isArray(c.groups) ? c.groups : [];
  return (
    <>
      <PageHero h1={page.h1} subtitle={page.subtitle} kicker="Specialize" page={page} />
      <div className="container">
        {c.intro?.map((p, i) => (
          <p key={i} className="lead-p narrow"><RichInline text={p} /></p>
        ))}

        <h2 className="mt">Specialist groups</h2>
        <div className="grid grid--2 mt spec-grid">
          {(hubs || []).map((b) => {
            const label = b.nav_label || b.h1 || b.title;
            return (
              <Link className="tile tile--brand" key={b.path} to={enc(b.path)}>
                <img
                  src={b.card_image || b.hero_image || LOGO}
                  alt={`${label} – Master Mechanics Garage DIP`}
                  width="160"
                  height="88"
                  loading="lazy"
                  className="tile__logo"
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>

        {groups.map((g) => (
          <section key={g.heading} className="mt">
            <h2>{g.heading}</h2>
            <ul className="chips chips--left">
              {(g.paths || [])
                .filter((p) => !/german-car-specialist|japanese-car-service|american-car-repair|chinese-car-service/.test(p))
                .map((path) => {
                  const href = MAKE_HUB[path] || path;
                  return (
                    <li key={path}>
                      <Link to={enc(href)}>{makeLabel(path)}</Link>
                    </li>
                  );
                })}
            </ul>
            {GROUP_HREF[g.heading] ? (
              <p><Link to={GROUP_HREF[g.heading]}>View {g.heading} specialist hub →</Link></p>
            ) : null}
          </section>
        ))}

        <RelatedStrip links={c.related_links || c.related} title="Services & booking" />
        <p className="mt">
          <Link to="/services/">All services</Link>
          {' · '}<Link to="/booking/">Book a visit</Link>
          {' · '}<Link to="/blog/">Car care blog</Link>
        </p>
      </div>
      <LeadForm />
    </>
  );
}

const PART_HREF = {
  Filters: '/oil-change-service/',
  'Brake shoes': '/car-brake-service/',
  'Brake disc / drum': '/car-brake-pad-replacement/',
  'Disc brake pads': '/car-brake-pad-replacement/',
  'Disc brakes': '/car-brake-service/',
  Tyres: '/car-tyre-replacement/',
  'AC compressors': '/ac-repair-service/',
  'Interior filter': '/ac-repair-service/',
  'Car battery': '/car-battery-replacement/',
  Alternator: '/alternator-repair/',
  Starter: '/starter-motor-repair/',
  'Spark plugs': '/spark-plug-replacement/',
  'Shock absorbers': '/shock-absorber-replacement/',
  'Injectors / carburettors': '/injector-cleaning-service/',
  'Automatic transmission components': '/car-gearbox-transmission-service/',
  'Manual transmission components': '/car-gearbox-transmission-service/',
};

export function SpareParts({ page }) {
  const { site } = useSite();
  const c = page.content || {};
  const related = c.related_links || c.related;
  return (
    <>
      <PageHero
        h1={page.h1}
        subtitle={page.subtitle || 'Genuine and OEM parts, ordered for your car and fitted in DIP 2.'}
        kicker="Spare parts"
        page={page}
      />
      <div className="container">
        {(c.intro || []).map((p, i) => <p key={i} className="lead-p narrow">{p}</p>)}
        {site && (
          <p className="narrow">
            WhatsApp <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">{site.mobileDisplay}</a>
            {' '}or call <a href={`tel:${site.mobile}`}>{site.mobileDisplay}</a>
            {' '}· <Link to="/booking/">book car service DIP</Link>
            {' '}· <Link to="/specializations/">car specialist DIP</Link>
          </p>
        )}
        {(c.groups || []).map((g) => (
          <section key={g.name} className="mt">
            <h2><Link to={GROUP_HREF[g.name] || '/specializations/'}>{g.name} car parts in DIP</Link></h2>
            <div className="logos logos--left">
              {g.logos.map((l, i) => (
                <Link key={i} to={enc(brandHref(l.alt, g.name))} className="logo-link" aria-label={l.alt}>
                  <img src={l.src} alt={l.alt} loading="lazy" height="56" />
                </Link>
              ))}
            </div>
          </section>
        ))}
        <h2 className="mt">Parts we source and fit</h2>
        <div className="grid grid--3 mt">
          {(c.categories || []).map((cat) => (
            <section key={cat.title} className="panel">
              <h3>{cat.title}</h3>
              <ul className="checks">
                {cat.items.map((item) => {
                  const label = typeof item === 'string' ? item : item.name;
                  const href = (typeof item === 'object' && item.href) || PART_HREF[label];
                  return (
                    <li key={label}>
                      {href ? <Link to={enc(href)}>{label}</Link> : label}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <ContactDetails />
      </div>
      <RelatedStrip links={related} title="Related services & specialist makes" />
      <div className="container narrow">
        <Faq items={page.faq} />
      </div>
      <LeadForm title="Ask about a spare part" />
    </>
  );
}

export function FaqPage({ page }) {
  const { data: faqs = [] } = useApi('/faqs');
  return (
    <>
      <PageHero h1={page.h1} subtitle="You’ve got questions? We’ve got answers." page={page} />
      <div className="container narrow"><Faq items={faqs || []} title="" /></div>
      <LeadForm title="Still have a question?" />
    </>
  );
}

export function GalleryPage({ page }) {
  const { data: images = [] } = useApi('/gallery');
  const [open, setOpen] = useState(null);
  return (
    <>
      <PageHero h1={page.h1} page={page} />
      <div className="container">
        <div className="gallery">
          {(images || []).map((g, i) => (
            <button key={g.image} className="gallery__item" onClick={() => setOpen(g)} aria-label={`Open photo ${i + 1}`}>
              <img src={g.image} alt={g.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <img src={open.image} alt={open.alt} />
        </div>
      )}
    </>
  );
}

export function BookingPage({ page }) {
  const related = page.content?.related_links || page.content?.related;
  return (
    <>
      <PageHero
        h1={page.h1 || 'Book an appointment'}
        subtitle={page.subtitle || 'Tell us about your car and we will confirm a time.'}
        kicker="Booking"
        compact
        page={page}
      />
      <LeadForm centered title="Send your booking request" />
      <RelatedStrip links={related} title="Related services & specialist makes" />
    </>
  );
}

export function ContactPage({ page }) {
  const related = page.content?.related_links || page.content?.related;
  return (
    <>
      <PageHero
        h1={page.h1 || 'Contact Us'}
        subtitle={page.subtitle || 'Call, WhatsApp or visit our workshop in Dubai Investment Park 2.'}
        kicker="Contact"
        page={page}
      />
      <div className="container contact-page">
        <p className="lead-p">{page.content?.intro?.[0]}</p>
        <div className="contact-page__grid">
          <div>
            <h2>Contact information</h2>
            <ContactDetails mapEmbed />
          </div>
        </div>
      </div>
      <RelatedStrip links={related} title="Related services & booking" />
      <LeadForm title="Send us a message" />
    </>
  );
}

export function CareersIndex({ page }) {
  const { data: jobs = [] } = useApi('/jobs');
  const c = page.content || {};
  return (
    <>
      <PageHero h1={page.h1} subtitle={page.subtitle} kicker="Careers" page={page} />
      <div className="container">
        <p className="lead-p narrow">{c.intro?.[0]}</p>
        <div className="grid grid--3 mt">
          {(jobs || []).map((j) => (
            <Link className="tile tile--job" key={j.path} to={enc(j.path)}>
              <span>{j.title}</span>
              <small>{j.employment_type}{j.department ? ` · ${j.department}` : ''}</small>
            </Link>
          ))}
        </div>
        {!jobs?.length && <p className="mt">No open roles right now. Send a CV via the <Link to="/contact/">contact page</Link> or WhatsApp.</p>}
      </div>
      <LeadForm title="General application" apply />
    </>
  );
}

export function BlogIndex({ page }) {
  const cat = page.content?.category_slug;
  const related = page.content?.related_links || page.content?.related;
  const { data: posts = [] } = useApi(cat ? `/posts?category=${encodeURIComponent(cat)}` : '/posts');
  return (
    <>
      <PageHero
        h1={page.h1}
        subtitle={cat ? `${page.content?.category_name || page.h1} articles from Master Mechanics.` : 'Car care tips, servicing guides and brand advice for Dubai drivers.'}
        page={page}
      />
      <div className="container">
        <div className="grid grid--3">
          {(posts || []).map((p) => (
            <article className="card" key={p.path}>
              {p.image && <img src={p.image} alt="" loading="lazy" width="640" height="360" />}
              <div className="card__body">
                <p className="kicker">{p.category_name}</p>
                <h3><Link to={enc(p.path)}>{p.title}</Link></h3>
                <p>{p.excerpt}</p>
                <Link to={enc(p.path)}>Read more →</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
      <RelatedStrip links={related} title="Related services & specialist makes" />
    </>
  );
}

export { Article };
