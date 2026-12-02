import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Briefcase,
  Code,
  Command,
  FileText,
  Home,
  Moon,
  Sun,
  User,
  Wrench,
} from 'lucide-react';
import { CommandPalette } from './CommandPalette';

const navItems = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'work', label: 'Work', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Code },
  { id: 'skills', label: 'Stack', icon: Wrench },
  { id: 'education', label: 'Education', icon: BookOpen },
  { id: 'certifications', label: 'Certs', icon: Award },
  { id: 'publications', label: 'Writing', icon: FileText },
] as const;

interface NavbarProps {
  onNavigateResume: () => void;
}

export function Navbar({ onNavigateResume }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true
  );
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      let current = 'hero';

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const applyTheme = (nextDark: boolean) => {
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

  const toggleTheme = async () => {
    const nextDark = !isDark;
    const btn = toggleButtonRef.current;

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (
      !doc.startViewTransition ||
      !btn ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      applyTheme(nextDark);
      return;
    }

    const { top, left, width, height } = btn.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const right = window.innerWidth - left;
    const bottom = window.innerHeight - top;
    const maxRadius = Math.hypot(Math.max(left, right), Math.max(top, bottom));

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        applyTheme(nextDark);
      });
    });

    await transition.ready;

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 480,
        easing: 'ease-in-out',
        pseudoElement: '::view-transition-new(root)',
      }
    );
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="fixed top-4 right-3 left-3 z-[5000] mx-auto max-w-4xl sm:top-5 sm:right-6 sm:left-6"
      >
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between gap-2 rounded-full border border-zinc-200/90 bg-white/80 px-2.5 py-1.5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-xl sm:px-3.5 dark:border-white/[0.09] dark:bg-zinc-950/75 dark:shadow-[0_8px_30px_rgb(0,0,0,0.45)]"
        >
          {/* Left Identity Pill */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hidden items-center gap-2 pl-1 font-mono text-xs font-medium tracking-tight text-zinc-900 md:flex dark:text-zinc-100"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>ikshitij.com</span>
          </a>

          {/* Center Nav Links */}
          <div className="flex flex-1 items-center justify-around gap-0.5 md:flex-initial md:gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-label={item.label}
                  title={item.label}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveSection(item.id);
                    const target = document.getElementById(item.id);
                    if (target) {
                      const offsetTop =
                        target.getBoundingClientRect().top + window.scrollY - 96;
                      window.scrollTo({
                        top: Math.max(0, offsetTop),
                        behavior: 'smooth',
                      });
                    }
                  }}
                  className={`relative flex min-h-8 min-w-8 items-center justify-center rounded-full px-2 py-1.5 text-xs font-medium transition-colors md:px-2.5 ${
                    isActive
                      ? 'text-zinc-950 dark:text-white'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-zinc-900/[0.07] dark:bg-white/[0.1]"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4 md:hidden" />
                  <span className="relative z-10 hidden md:inline">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Right Controls: ⌘K + Theme */}
          <div className="flex items-center gap-1 border-l border-zinc-200/80 pl-1.5 sm:gap-1.5 sm:pl-2 dark:border-white/[0.08]">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              title="Command Palette (⌘K)"
              className="flex h-8 cursor-pointer items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-50 px-2 font-mono text-[11px] text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-zinc-100"
            >
              <Command className="h-3 w-3" aria-hidden="true" />
              <span className="hidden sm:inline">K</span>
            </button>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-zinc-100"
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigateResume={onNavigateResume}
        onToggleTheme={toggleTheme}
        isDark={isDark}
      />
    </>
  );
}
