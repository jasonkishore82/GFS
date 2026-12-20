import { homeHref } from '../lib/router.js';

export default function Masthead() {
  return (
    <header className="masthead">
      <div className="page masthead__inner">
        <a className="masthead__name" href={homeHref}>
          GFS
        </a>
        <p className="masthead__langs">
          <span lang="en">English</span>
          <span lang="de">Deutsch</span>
          <span lang="fr">Français</span>
          <span lang="es">Español</span>
        </p>
      </div>
    </header>
  );
}
