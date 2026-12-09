import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import LeadForm from '../components/LeadForm.jsx';
import { brandHref } from '../brandLinks.js';
import { Faq } from '../components/Content.jsx';

const Stars = ({ n }) => <span className="stars" aria-label={`${n} out of 5`}>{'★'.repeat(n)}{'☆'.repeat(5 - n)}</span>;

function BrandTabs({ groups }) {
  const [active, setActive] = useState(groups?.[0]?.name || '');
  if (!groups?.length) return null;
  const current = groups.find((g) => g.name === active) || groups[0];
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Car brands we serve">
        {groups.map((g) => (
          <button
            key={g.name}
            type="button"
            role="tab"
            aria-selected={g.name === current.name}
            className={g.name === current.name ? 'tabs__btn tabs__btn--on' : 'tabs__btn'}
            onClick={() => setActive(g.name)}
          >
            {g.name}
          </button>
        ))}
      </div>
      <div className="logos" role="tabpanel">
        {current.logos.map((l, i) => {
          const href = brandHref(l.alt, current.name);
          return (
            <Link key={`${l.src}-${i}`} className="logo-link" to={href} title={l.alt.replace(/ logo$/i, ' service')}>
              <img src={l.src} alt={l.alt} loading="lazy" height="56" />
            </Link>
          );
        })}
      </div>
    </>
  );
}

export default function Home({ page }) {
  const c = page?.content || {};
  const hero = c.hero || {};
  const why = c.why || {};
  const services = Array.isArray(c.services) ? c.services : [];
  const testimonials = Array.isArray(c.testimonials) ? c.testimonials : [];
  const brandStrip = Array.isArray(c.brandStrip) ? c.brandStrip : [];
  const faq = Array.isArray(page?.faq) ? page.faq : [];
  const relatedLinks = Array.isArray(c.related_links) ? c.related_links.filter((l) => l?.href && l?.text) : [];
  const { hash } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (hash === '#booking') navigate('/booking/', { replace: true });
  }, [hash, navigate]);
  return (
    <>
      <section className="hero hero--photo">
        {hero.image ? (
          <img
            className="hero__bg"
            src={hero.image}
            alt=""
            width="1200"
            height="800"
            fetchPriority="high"
            decoding="async"
          />
        ) : null}
        <div className="container hero__copy">
          <h1>{page.h1}</h1>
          {hero.sub ? <p className="hero__sub">{hero.sub}</p> : null}
          <a className="btn" href="#services">{hero.cta || 'Explore Services'}</a>
        </div>
      </section>

      <section className="section" id="booking">
        <div className="container enquire">
          {(c.workshopImage || hero.image) ? (
            <img
              className="enquire__img"
              src={c.workshopImage || hero.image}
              alt="Master Mechanics Garage workshop in Dubai Investment Park"
              width="640"
              height="400"
              loading="lazy"
              decoding="async"
            />
          ) : null}
          <div>
            <h2 className="enquire__badge">{c.badge || 'Book a service in Dubai Investment Park'}</h2>
            <LeadForm compact title="" />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="center">{c.brandsTitle || 'Car Brands We Serve'}</h2>
          {c.brandGroups?.length ? (
            <BrandTabs groups={c.brandGroups} />
          ) : (
            <div className="logos">
              {brandStrip.map((src) => <img key={src} src={src} alt="Car brand logo" loading="lazy" height="56" />)}
            </div>
          )}
          <p className="center"><Link to="/specializations/">Specialist makes we service →</Link></p>
        </div>
      </section>

      {why.items?.length ? (
        <section className="section">
          <div className="container">
            <h2 className="center">{why.title || 'Why Choose Us'}</h2>
            {why.intro ? <p className="center lead-p">{why.intro}</p> : null}
            <div className="grid grid--5">
              {why.items.map((i) => (
                <div className="why" key={i.title}>
                  <img src={i.icon} alt="" width="64" height="64" loading="lazy" />
                  <h3>{i.title}</h3>
                  <p>{i.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {services.length ? (
        <section className="section section--alt" id="services">
          <div className="container">
            <h2 className="center">{c.servicesTitle || 'Our Services'}</h2>
            <div className="grid grid--2">
              {services.map((s) => (
                <article className="card" key={s.path}>
                  <img src={s.image} alt={s.title} loading="lazy" width="640" height="360" />
                  <div className="card__body">
                    <h3><Link to={s.path}>{s.title}</Link></h3>
                    <p>{s.text}</p>
                    <Link className="btn btn--sm" to="/booking/">Book Now</Link>{' '}
                    <Link className="btn btn--sm btn--ghost" to={s.path}>Learn more</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {(c.closing || relatedLinks.length) ? (
        <section className="section">
          <div className="container narrow">
            {c.closing ? <p className="center lead-p">{c.closing}</p> : null}
            {relatedLinks.length ? (
              <ul className="chips-list">
                {relatedLinks.map((l) => (
                  <li key={l.href}><Link to={l.href}>{l.text}</Link></li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}

      {faq.length ? (
        <section className="section section--alt">
          <div className="container narrow">
            <Faq items={faq} title={c.faqTitle || 'Car service questions'} />
          </div>
        </section>
      ) : null}

      {testimonials.length ? (
        <section className="section">
          <div className="container">
            <h2 className="center">{c.testimonialsTitle || 'Happy Clients & Feedbacks'}</h2>
            <div className="grid grid--3">
              {testimonials.map((t) => (
                <blockquote className="quote" key={t.name}>
                  <Stars n={t.rating} />
                  <p>“{t.text}”</p>
                  <footer>{t.name}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
