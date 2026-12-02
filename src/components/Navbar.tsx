import { Fragment, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Briefcase,
  Code,
  FileText,
  Home,
  Moon,
  Sun,
  User,
  Wrench,
} from 'lucide-react';

const navItems = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'work', label: 'Work Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Code },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'education', label: 'Education', icon: BookOpen },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'publications', label: 'Publications & Speaking', icon: FileText },
] as const;

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isDark, setIsDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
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
        duration: 500,
        easing: 'ease-in-out',
        pseudoElement: '::view-transition-new(root)',
      }
    );
  };

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      aria-label="Primary navigation"
      className="fixed top-4 right-3 left-3 z-[5000] flex w-auto items-center justify-between rounded-lg border border-border bg-card/85 px-1.5 py-1.5 shadow-lg backdrop-blur-md sm:top-6 sm:right-4 sm:left-4 sm:px-2 sm:py-2 md:right-auto md:left-1/2 md:w-fit md:-translate-x-1/2 md:px-4 md:py-3"
    >
      <div className="flex flex-1 items-center justify-around gap-0.5 md:flex-initial md:gap-1">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <Fragment key={item.id}>
              <a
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
                className={`relative flex min-h-9 min-w-8 items-center justify-center rounded-md p-1.5 transition-colors hover:bg-accent hover:text-foreground sm:min-w-9 md:p-2 ${
                  isActive ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-primary/10"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 md:h-[18px] md:w-[18px]" />
              </a>
              {index < navItems.length - 1 && (
                <div
                  className="hidden h-4 w-px bg-border min-[380px]:block sm:mx-0.5"
                  aria-hidden="true"
                />
              )}
            </Fragment>
          );
        })}
      </div>

      <div className="mx-1 h-6 w-px bg-border md:mx-2" aria-hidden="true" />

      <button
        ref={toggleButtonRef}
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:p-2"
      >
        {isDark ? (
          <Sun className="h-4 w-4 md:h-5 md:w-5" />
        ) : (
          <Moon className="h-4 w-4 md:h-5 md:w-5" />
        )}
      </button>
    </motion.nav>
  );
}
