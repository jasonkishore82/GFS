import { useEffect, useRef } from 'react';
import { useRoute } from './lib/router.js';
import { LanguageProvider } from './lib/language.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { Footer, SchoolBar, SidePanel, TabBar } from './components/AppShell.jsx';
import Learn from './pages/Learn.jsx';
import Lesson from './pages/Lesson.jsx';
import Exam from './pages/Exam.jsx';
import Day from './pages/Day.jsx';
import Words from './pages/Words.jsx';
import Section from './pages/Section.jsx';
import Body from './pages/Body.jsx';
import FamilyPortrait from './pages/FamilyPortrait.jsx';
import { Grammar, GrammarTopic } from './pages/Grammar.jsx';
import Images from './pages/Images.jsx';
import Routine from './pages/Routine.jsx';
import Progress from './pages/Progress.jsx';
import Assessment from './pages/Assessment.jsx';
import Welcome from './pages/Welcome.jsx';
import School from './pages/School.jsx';
import Schools from './pages/Schools.jsx';
import Grade1 from './school/grade1/Pages.jsx';

function Page({ route }) {
  switch (route.name) {
    case 'day':
      return <Day number={route.day} />;
    case 'words':
      return <Words />;
    case 'section':
      return <Section key={route.section} id={route.section} />;
    case 'body':
      return <Body />;
    case 'family':
      return <FamilyPortrait />;
    case 'grammar':
      return <Grammar />;
    case 'grammar-topic':
      return <GrammarTopic key={route.topic} id={route.topic} />;
    case 'images':
      return <Images />;
    case 'routine':
      return <Routine />;
    case 'progress':
      return <Progress />;
    case 'assessment':
      return <Assessment />;
    case 'school':
      return <School lang={route.lang} />;
    case 'schools':
      return <Schools />;
    case 'learn':
      return <Learn />;
    default:
      return <Words />;
  }
}

// After a link, keyboard and screen reader users start at the new page, not at the old link.
// A page that has already put the focus somewhere itself keeps it there.
function useFocusOnPage(route) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const main = document.querySelector('main');
    if (!main || main.contains(document.activeElement)) return;
    main.tabIndex = -1;
    main.focus({ preventScroll: true });
  }, [route]);
}

export default function App() {
  const route = useRoute();
  useFocusOnPage(route);
  if (route.name === 'newyear') return null; // the browser is on its way to /newyear/
  const school = ['school', 'schools'].includes(route.name) ? route.name : undefined;
  return (
    <LanguageProvider>
      <ErrorBoundary place={route}>
        {route.name === 'welcome' ? (
          <Welcome />
        ) : route.name === 'grade1' ? (
          <Grade1 lang={route.lang} unit={route.unit} act={route.act} />
        ) : route.name === 'lesson' ? (
          <Lesson key={route.lesson} id={route.lesson} />
        ) : route.name === 'exam' ? (
          <Exam key={route.test} id={route.test} />
        ) : (
          <div className={school ? 'app app--school' : 'app'}>
            {/* GFS School has its own small menu in the side panel and tab bar. */}
            <SidePanel route={route} school={school} lang={route.lang} />
            <Page route={route} />
            <Footer />
            {school ? <SchoolBar here={school} lang={route.lang} /> : <TabBar route={route} />}
          </div>
        )}
      </ErrorBoundary>
    </LanguageProvider>
  );
}
