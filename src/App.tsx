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

function isResumePath(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') === '/resume';
}

export default function App() {
  const [route, setRoute] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setRoute(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: string) => {
    if (window.location.pathname === to) return;
    window.history.pushState({}, '', to);
    setRoute(to);
  };

  if (isResumePath(route)) {
    return <ResumePage onNavigateHome={() => navigate('/')} />;
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-white antialiased dark:bg-gray-950">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-8 pt-28 sm:px-6 md:pt-35">
        <Hero onOpenResume={() => navigate('/resume')} />
        <About />
        <WorkExperience />
        <Projects />
        <Skills />
        <Education />
        <Certifications />
        <Publications />
      </main>

      <ContactFooter />
      <ShareWidget />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}
