import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { useTheme } from './lib/theme';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';

const Work = lazy(() => import('./pages/Work').then((m) => ({ default: m.Work })));
const ProjectDetail = lazy(() =>
  import('./pages/ProjectDetail').then((m) => ({ default: m.ProjectDetail })),
);
const Achievements = lazy(() =>
  import('./pages/Achievements').then((m) => ({ default: m.Achievements })),
);
const Experience = lazy(() =>
  import('./pages/Experience').then((m) => ({ default: m.Experience })),
);
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));
const PrintPortfolio = lazy(() =>
  import('./pages/PrintPortfolio').then((m) => ({ default: m.PrintPortfolio })),
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();

  // The print portfolio is a standalone A4 document — no site chrome.
  if (pathname === '/print') {
    return (
      <Suspense fallback={null}>
        <PrintPortfolio />
      </Suspense>
    );
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Suspense fallback={<div className="shell page-header" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<ProjectDetail />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <AppShell />
    </BrowserRouter>
  );
}
