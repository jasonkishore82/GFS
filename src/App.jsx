import { useRoute } from './lib/router.js';
import Masthead from './components/Masthead.jsx';
import Colophon from './components/Colophon.jsx';
import { DoodleFilters } from './components/Doodle.jsx';
import Landing from './pages/Landing.jsx';
import Day from './pages/Day.jsx';
import Section from './pages/Section.jsx';

export default function App() {
  const route = useRoute();
  return (
    <div className="site">
      <DoodleFilters />
      <Masthead />
      {route.name === 'day' ? (
        <Day number={route.day} />
      ) : route.name === 'section' ? (
        <Section id={route.section} />
      ) : (
        <Landing />
      )}
      <Colophon />
    </div>
  );
}
