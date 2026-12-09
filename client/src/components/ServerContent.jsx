import { useLocation } from 'react-router-dom';
import { serverHtmlFor } from '../boot.js';

/**
 * Shown while page data is loading, or if it could not be loaded (network error, 5xx, blocked):
 * the crawlable HTML the server already sent for this URL, instead of a "Loading…" or
 * "Page not found" screen. Only a real 404 from the API shows the not-found view.
 */
export default function ServerContent({ failed = false }) {
  const { pathname } = useLocation();
  const html = serverHtmlFor(pathname);
  if (!html) {
    return failed
      ? <div className="container narrow"><p>This page didn’t load fully. <a href={pathname}>Reload the page</a>.</p></div>
      : <div className="container loading" aria-busy="true">Loading…</div>;
  }
  return <div className="container narrow ssr-content" dangerouslySetInnerHTML={{ __html: html }} />;
}
