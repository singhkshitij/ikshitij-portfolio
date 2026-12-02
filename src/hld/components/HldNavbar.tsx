import { useEffect, useState } from 'react';
import { ArrowLeft, Layers, Moon, Sun } from 'lucide-react';

interface HldNavbarProps {
  onNavigate: (path: string) => void;
  currentPath: string;
}

export function HldNavbar({ onNavigate, currentPath }: HldNavbarProps) {
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true
  );

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    const root = document.documentElement;
    if (nextDark) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
      localStorage.setItem('theme', 'light');
    }
    setIsDark(nextDark);
  };

  const isLessonPage = currentPath.replace(/\/+$/, '') !== '/hld';

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-[#fafafa]/85 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#09090b]/85">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white px-2.5 py-1 font-mono text-xs text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ikshitij.com</span>
          </a>

          <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
            /
          </span>

          <a
            href="/hld/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/hld/');
            }}
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-tight text-zinc-950 dark:text-white"
          >
            <Layers className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <span>HLD Visual Studio</span>
          </a>
        </div>

        <nav aria-label="HLD navigation" className="flex items-center gap-2">
          {isLessonPage && (
            <a
              href="/hld/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/hld/');
              }}
              className="hidden rounded-lg border border-zinc-200/80 px-3 py-1.5 font-mono text-xs text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 sm:inline-flex dark:border-white/[0.08] dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
            >
              All Lessons
            </a>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-zinc-200/80 bg-white text-zinc-600 transition-colors hover:text-zinc-950 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:text-white"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
