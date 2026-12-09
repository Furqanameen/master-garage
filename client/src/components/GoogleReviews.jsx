import { useSite } from '../SiteContext.jsx';
import { GOOGLE_REVIEW_SUMMARY, GOOGLE_REVIEWS } from '../data/googleReviews.js';

function Stars({ n }) {
  const full = Math.max(0, Math.min(5, Math.round(Number(n) || 0)));
  return (
    <span className="stars" aria-label={`${full} out of 5`}>
      {'★'.repeat(full)}{'☆'.repeat(5 - full)}
    </span>
  );
}

/**
 * Google reviews strip for service pages.
 * Shows public rating (4.9 · 80+) + curated real quotes; links out to Maps.
 */
export default function GoogleReviews({ limit = 6 }) {
  const { site } = useSite();
  const summary = site?.googleReviews || GOOGLE_REVIEW_SUMMARY;
  const rating = summary.rating ?? GOOGLE_REVIEW_SUMMARY.rating;
  const countLabel = summary.countLabel || GOOGLE_REVIEW_SUMMARY.countLabel;
  const quotes = GOOGLE_REVIEWS.slice(0, limit);
  const mapsHref = site?.mapUrl;

  return (
    <section className="section section--alt reviews" aria-labelledby="google-reviews-heading">
      <div className="container">
        <div className="reviews__head">
          <div>
            <p className="kicker">Google reviews</p>
            <h2 id="google-reviews-heading">{GOOGLE_REVIEW_SUMMARY.title}</h2>
            <p className="reviews__summary">
              <span className="reviews__score" aria-label={`${rating} out of 5`}>
                {rating}
              </span>
              <Stars n={5} />
              <span className="reviews__count">
                {countLabel} Google reviews for Master Mechanics Garage LLC
              </span>
            </p>
          </div>
          {mapsHref ? (
            <a
              className="btn btn--ghost reviews__maps"
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read on Google Maps
            </a>
          ) : null}
        </div>
        <div className="grid grid--3 reviews__grid">
          {quotes.map((t) => (
            <blockquote className="quote" key={t.name}>
              <Stars n={t.rating} />
              <p>“{t.text}”</p>
              <footer>
                {t.name}
                <span className="reviews__via"> · Google</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
