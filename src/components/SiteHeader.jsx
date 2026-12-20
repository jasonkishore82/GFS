import { homeHref } from '../lib/router.js';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="wordmark" href={homeHref} aria-label="GFS home">
          <span className="wordmark__mark" aria-hidden="true">G</span>
          <span className="wordmark__text">
            <strong>GFS</strong>
            <span>German · French · Spanish</span>
          </span>
        </a>
      </div>
    </header>
  );
}
