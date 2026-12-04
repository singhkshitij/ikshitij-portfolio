import { useEffect, useState } from 'react';
import { Toaster } from 'sonner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WorkExperience } from './components/WorkExperience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Publications } from './components/Publications';
import { ContactFooter } from './components/ContactFooter';
import { ShareWidget } from './components/ShareWidget';
import { ResumePage } from './components/ResumePage';
import { HldHubPage } from './hld/components/HldHubPage';
import { HldLessonPage } from './hld/components/HldLessonPage';
import { getLessonBySlug } from './hld/lessons';

function normalizePath(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean || '/';
}

function isResumePath(pathname: string): boolean {
  return normalizePath(pathname) === '/resume';
}

function parseHldPath(pathname: string): { isHld: boolean; slug?: string } {
  const clean = normalizePath(pathname);
  if (clean === '/hld') return { isHld: true };
  if (clean.startsWith('/hld/')) {
    return { isHld: true, slug: clean.slice('/hld/'.length) };
  }
  return { isHld: false };
}

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const [route, setRoute] = useState<string>(() =>
    initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  useEffect(() => {
    const onPopState = () => setRoute(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: string) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname === to) return;
    window.history.pushState({}, '', to);
    setRoute(to);
  };

  if (isResumePath(route)) {
    return <ResumePage onNavigateHome={() => navigate('/')} />;
  }

  const hldRoute = parseHldPath(route);
  if (hldRoute.isHld) {
    if (hldRoute.slug) {
      const lesson = getLessonBySlug(hldRoute.slug);
      if (lesson) {
        return <HldLessonPage lesson={lesson} onNavigate={navigate} />;
      }
    }
    return <HldHubPage onNavigate={navigate} />;
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#fafafa] text-zinc-950 antialiased dark:bg-[#09090b] dark:text-zinc-50">
      {/* Subtle architectural dot-grid & top ambient glow */}
      <div
        aria-hidden="true"
        className="bg-agentic-grid pointer-events-none fixed inset-0 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-15%,rgba(16,185,129,0.09),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_-15%,rgba(16,185,129,0.12),transparent_70%)]"
      />

      <Navbar
        onNavigateResume={() =>
          window.open('/resume', '_blank', 'noopener,noreferrer')
        }
      />

      <main className="relative z-10 mx-auto max-w-4xl px-4 py-8 pt-26 sm:px-6 md:pt-32">
        <Hero />
        <About />
        <WorkExperience />
        <Projects />
        <Skills />
        <Education />
        <Certifications />
        <Publications />
      </main>

      <div className="relative z-10">
        <ContactFooter />
      </div>
      <ShareWidget />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}
