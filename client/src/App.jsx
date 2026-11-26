import { BackToTop, Footer, Navbar, ScrollProgress } from './components';
import useServerWarmup from './hooks/useServerWarmup';
import {
  About,
  Contact,
  CurrentlyLearning,
  Education,
  Events,
  Hero,
  Projects,
  Skills,
} from './sections';

export default function App() {
  useServerWarmup();

  return (
    <div className="min-h-screen bg-canvas bg-infra-grid text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas focus:outline-none"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <CurrentlyLearning />
        <Projects />
        <Education />
        <Events />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
