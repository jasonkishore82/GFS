import { useRoute } from './lib/router.js';
import { LanguageProvider } from './lib/language.jsx';
import { Footer, Header, TabBar } from './components/AppShell.jsx';
import Timeline from './pages/Timeline.jsx';
import Day from './pages/Day.jsx';
import Cards from './pages/Cards.jsx';
import Section from './pages/Section.jsx';
import Body from './pages/Body.jsx';
import Progress from './pages/Progress.jsx';
import Play from './pages/Play.jsx';

function Page({ route }) {
  switch (route.name) {
    case 'day':
      return <Day number={route.day} />;
    case 'cards':
      return <Cards />;
    case 'section':
      return <Section id={route.section} />;
    case 'body':
      return <Body />;
    case 'progress':
      return <Progress />;
    case 'play':
      return <Play />;
    default:
      return <Timeline />;
  }
}

export default function App() {
  const route = useRoute();
  return (
    <LanguageProvider>
      <div className="app">
        <Header route={route} />
        <Page route={route} />
        <Footer />
        <TabBar route={route} />
      </div>
    </LanguageProvider>
  );
}
