import { useEffect, useState } from 'react';
import { ArrowLeft, Moon, Sun } from 'lucide-react';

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
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-[#fafafa]/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#09090b]/90">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2.5 text-sm">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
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
            className="font-semibold tracking-tight text-zinc-950 dark:text-white"
          >
            HLD
          </a>
        </div>

        <nav aria-label="HLD navigation" className="flex items-center gap-3">
          {isLessonPage && (
            <a
              href="/hld/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/hld/');
              }}
              className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
            >
              All Lessons
            </a>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-200/60 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
