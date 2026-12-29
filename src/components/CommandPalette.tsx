import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Code,
  Copy,
  Download,
  FileText,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { portfolioData } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigateResume: () => void;
  onToggleTheme: () => void;
  isDark: boolean;
}

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Actions' | 'Projects & Links';
  label: string;
  hint?: string;
  icon: typeof Home;
  keywords: string;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigateResume,
  onToggleTheme,
  isDark,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const jumpTo = (id: string) => {
    onClose();
    const target = document.getElementById(id);
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, offsetTop), behavior: 'smooth' });
    }
  };

  const items = useMemo<CommandItem[]>(() => {
    const emailFull = `${portfolioData.emailUser}@${portfolioData.emailDomain}`;
    return [
      {
        id: 'nav-hero',
        group: 'Navigation',
        label: 'Home',
        hint: '#hero',
        icon: Home,
        keywords: 'top intro hero home',
        action: () => jumpTo('hero'),
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'About',
        hint: '#about',
        icon: User,
        keywords: 'about bio summary',
        action: () => jumpTo('about'),
      },
      {
        id: 'nav-work',
        group: 'Navigation',
        label: 'Work Experience',
        hint: 'Zepto, Gojek, Nokia',
        icon: Briefcase,
        keywords: 'work experience career zepto gojek nokia',
        action: () => jumpTo('work'),
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Projects',
        hint: '6 shipped',
        icon: Code,
        keywords: 'projects swapcode socialcrm learn superdms',
        action: () => jumpTo('projects'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Skills & Stack',
        hint: 'Golang, AI Agents',
        icon: Wrench,
        keywords: 'skills tech stack golang python kafka rag',
        action: () => jumpTo('skills'),
      },
      {
        id: 'nav-education',
        group: 'Navigation',
        label: 'Education',
        hint: '#education',
        icon: BookOpen,
        keywords: 'education cdac btech college',
        action: () => jumpTo('education'),
      },
      {
        id: 'nav-certs',
        group: 'Navigation',
        label: 'Certifications',
        hint: '#certifications',
        icon: Award,
        keywords: 'certifications awards nokia hpes',
        action: () => jumpTo('certifications'),
      },
      {
        id: 'nav-pubs',
        group: 'Navigation',
        label: 'Publications & Speaking',
        hint: 'MongoDB, Zepto Blog',
        icon: FileText,
        keywords: 'publications speaking talks mongodb blog',
        action: () => jumpTo('publications'),
      },
      {
        id: 'act-hld',
        group: 'Actions',
        label: 'Visual HLD Animated Lessons',
        hint: '/hld/',
        icon: BookOpen,
        keywords: 'hld system design animated lessons l4 l7 load balancer health checks consistent hashing caching strategies thundering herd database replication lag wal read your writes monotonic reads failover split brain rate limiter circuit breaker retry storm exponential backoff jitter bulkhead isolation apache kafka architecture partitions zero copy sendfile consumer groups isr kraft url shortener tinyurl bitly base62 kgs 301 302 redirect whatsapp real time chat websocket connection registry offline mailbox apns fcm presence heartbeat cassandra e2ee search typeahead autocomplete trie sharding debounce redis zset flink spark s3 instagram photo feed hybrid fanout fan-out presigned s3 webp cdn cursor pagination sharded counters twitter x snowflake home mixer heavy ranker memcached hydration headless tweets earlybird elasticsearch regional trends reddit homepage hot ranking log10 wilson score best vote fuzzing brigading thingdb postgres cassandra materialized path comment tree webhook delivery stripe github transactional outbox debezium cdc fair share queue hmac sha256 dual secret rotation ssrf dns rebinding pin ip static nat sqs dlq replay clickhouse audit log uber eats food delivery doordash h3 res-9 k-ring temporal order saga stripe auth capture double entry ledger mysql bipartite matching jit dispatch redis 250k gps cassandra flink surge busy mode spark sagemaker visual',
        action: () => {
          onClose();
          window.location.href = '/hld/';
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'View Resume',
        hint: '/resume',
        icon: FileText,
        keywords: 'view resume cv print',
        action: () => {
          onClose();
          onNavigateResume();
        },
      },
      {
        id: 'act-download',
        group: 'Actions',
        label: 'Download Resume PDF',
        hint: '.pdf',
        icon: Download,
        keywords: 'download resume pdf file',
        action: () => {
          onClose();
          const link = document.createElement('a');
          link.href = portfolioData.staticResumeUrl;
          link.download = 'Kshitij_Singh_Resume.pdf';
          link.click();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: 'Send Email',
        hint: portfolioData.emailDisplay,
        icon: Mail,
        keywords: 'email mail contact reach hire',
        action: () => {
          onClose();
          window.location.href = `mailto:${emailFull}`;
        },
      },
      {
        id: 'act-copy-url',
        group: 'Actions',
        label: 'Copy Portfolio URL',
        hint: 'ikshitij.com',
        icon: Copy,
        keywords: 'copy link share url',
        action: async () => {
          onClose();
          try {
            await navigator.clipboard.writeText(window.location.href);
            toast.success('Portfolio link copied!', {
              description: 'Ready to share with friends and colleagues',
            });
          } catch {
            toast.error('Could not copy link');
          }
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        icon: isDark ? Sun : Moon,
        keywords: 'theme dark light mode appearance',
        action: () => {
          onClose();
          onToggleTheme();
        },
      },
      ...portfolioData.socialLinks.map((s) => ({
        id: `social-${s.platform}`,
        group: 'Projects & Links' as const,
        label: `Open ${s.platform}`,
        hint: `@${s.username.replace(/^https?:\/\/(www\.)?github\.com\//, '')}`,
        icon: ArrowUpRight,
        keywords: `${s.platform} ${s.username} social`,
        action: () => {
          onClose();
          window.open(s.url, '_blank', 'noopener,noreferrer');
        },
      })),
    ];
  }, [isDark, onClose, onNavigateResume, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  const groups = ['Navigation', 'Actions', 'Projects & Links'] as const;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[6000] flex items-start justify-center px-4 pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-zinc-200 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/95"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-zinc-200/80 px-4 py-3 dark:border-white/[0.08]">
              <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open resume, or run a command..."
                className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-zinc-500">
                  No matching commands for &quot;{query}&quot;
                </div>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((i) => i.group === group);
                  if (!groupItems.length) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div className="px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                        {group}
                      </div>
                      {groupItems.map((item) => {
                        const globalIndex = filtered.indexOf(item);
                        const isSelected = globalIndex === activeIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIndex)}
                            onClick={item.action}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                              isSelected
                                ? 'bg-zinc-100 text-zinc-950 dark:bg-white/[0.08] dark:text-white'
                                : 'text-zinc-700 dark:text-zinc-300'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <Icon
                                className="h-4 w-4 text-zinc-400 dark:text-zinc-500"
                                aria-hidden="true"
                              />
                              <span>{item.label}</span>
                            </span>
                            {item.hint && (
                              <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                                {item.hint}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-zinc-200/80 px-4 py-2 font-mono text-[11px] text-zinc-400 dark:border-white/[0.08] dark:text-zinc-500">
              <span>↑↓ navigate · ↵ select</span>
              <span>ESC close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
