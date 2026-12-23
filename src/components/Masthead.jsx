import { homeHref } from '../lib/router.js';
import Owl from './Owl.jsx';

export default function Masthead() {
  return (
    <header className="masthead">
      <div className="page masthead__inner">
        <a className="masthead__name" href={homeHref}>
          <Owl size={34} label="" className="masthead__owl" />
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
