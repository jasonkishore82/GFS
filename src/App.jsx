import { useRoute } from './lib/router.js';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import Landing from './pages/Landing.jsx';
import Day from './pages/Day.jsx';

export default function App() {
  const route = useRoute();
  return (
    <div className="site">
      <SiteHeader />
      {route.name === 'day' ? <Day number={route.day} /> : <Landing />}
      <SiteFooter />
    </div>
  );
}
