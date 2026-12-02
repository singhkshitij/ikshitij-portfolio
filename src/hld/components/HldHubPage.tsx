import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Play, Search } from 'lucide-react';
import { hldLessons } from '../lessons';
import { hldModules, plannedLessons } from '../modules';
import type { HldModuleId } from '../types';
import { applyClientSeo, buildHldHubSeo, hldHubFaqs } from '../seo';
import { HldNavbar } from './HldNavbar';
import { HldDiagramSvg } from './HldDiagramSvg';

const STORAGE_KEY = 'ikshitij_hld_completed_v1';

interface HldHubPageProps {
  onNavigate: (path: string) => void;
}

export function HldHubPage({ onNavigate }: HldHubPageProps) {
  const [query, setQuery] = useState('');
  const [selectedModule, setSelectedModule] = useState<HldModuleId | 'all'>('all');
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([]);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    applyClientSeo(buildHldHubSeo(hldLessons));
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) setCompletedSlugs(parsed);
      } catch {
        // ignore
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncTheme = () => {
      setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  const publishedSlugSet = useMemo(
    () => new Set(hldLessons.map((l) => l.slug)),
    []
  );

  const filteredPublished = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hldLessons.filter((lesson) => {
      const modOk = selectedModule === 'all' || lesson.moduleId === selectedModule;
      if (!modOk) return false;
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.subtitle.toLowerCase().includes(q) ||
        lesson.seo.primaryKeyword.toLowerCase().includes(q) ||
        lesson.seo.secondaryKeywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedModule]);

  const completedCount = hldLessons.filter((l) =>
    completedSlugs.includes(l.slug)
  ).length;

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 antialiased dark:bg-[#09090b] dark:text-zinc-100">
      <HldNavbar onNavigate={onNavigate} currentPath="/hld/" />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14">
        {/* Clean Minimal Hero */}
        <section className="mb-12 max-w-3xl space-y-5">
          <p className="font-mono text-xs font-medium tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
            Visual High-Level Design
          </p>

          <h1 className="text-3xl leading-[1.12] font-bold tracking-[-0.03em] text-zinc-950 sm:text-5xl dark:text-white">
            System design, animated step by step.
          </h1>

          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            Watch how production architectures route requests, survive failures, and scale past
            100K+ RPM. Every lesson pairs an interactive diagram with real latency math and
            engineering trade-offs.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href={`/hld/${hldLessons[0].slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/hld/${hldLessons[0].slug}`);
              }}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Start Lesson 01</span>
            </a>

            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              {completedCount} of {hldLessons.length} live lessons completed
            </span>
          </div>
        </section>

        {/* Minimal Search & Module Filter */}
        <section aria-label="Filter HLD lessons" className="mb-10 space-y-4">
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lessons (e.g. consistent hashing, rate limiter)..."
              aria-label="Search HLD lessons"
              className="h-10 w-full rounded-lg border border-zinc-200 bg-white pr-4 pl-10 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedModule('all')}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-sm transition-colors ${
                selectedModule === 'all'
                  ? 'bg-zinc-950 font-medium text-white dark:bg-white dark:text-zinc-950'
                  : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
              }`}
            >
              All
            </button>
            {hldModules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedModule(mod.id)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-sm transition-colors ${
                  selectedModule === mod.id
                    ? 'bg-zinc-950 font-medium text-white dark:bg-white dark:text-zinc-950'
                    : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
                }`}
              >
                {mod.shortTitle}
              </button>
            ))}
          </div>
        </section>

        {/* Published Interactive Lessons */}
        <section aria-label="Published interactive lessons" className="mb-16">
          <h2 className="mb-6 text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
            Interactive Lessons
          </h2>

          {filteredPublished.length === 0 ? (
            <p className="text-base text-zinc-500 dark:text-zinc-400">
              No published lessons match &quot;{query}&quot; in this module yet.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPublished.map((lesson) => {
                const isDone = completedSlugs.includes(lesson.slug);
                const previewStep = lesson.steps[Math.min(2, lesson.steps.length - 1)];

                return (
                  <article
                    key={lesson.slug}
                    className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-600"
                  >
                    <a
                      href={`/hld/${lesson.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/hld/${lesson.slug}`);
                      }}
                      aria-label={`Open animated lesson: ${lesson.title}`}
                      className="block aspect-[960/500] overflow-hidden border-b border-zinc-200/80 p-1.5 dark:border-zinc-800"
                    >
                      <HldDiagramSvg
                        lesson={lesson}
                        step={previewStep}
                        mode="landscape"
                        theme={theme}
                        isPlaying={false}
                      />
                    </a>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="font-mono font-medium text-emerald-600 dark:text-emerald-400">
                            {String(lesson.lessonNumber).padStart(2, '0')}
                          </span>
                          <span>·</span>
                          <span>{lesson.difficulty}</span>
                          <span>·</span>
                          <span>{lesson.seo.readingTimeMinutes} min</span>
                          {isDone && (
                            <CheckCircle2
                              className="ml-auto h-4 w-4 text-emerald-500"
                              aria-label="Completed"
                            />
                          )}
                        </div>

                        <h3 className="mt-2.5 text-lg leading-snug font-semibold tracking-tight text-zinc-950 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                          <a
                            href={`/hld/${lesson.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/hld/${lesson.slug}`);
                            }}
                          >
                            {lesson.title}
                          </a>
                        </h3>

                        <p className="mt-2 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {lesson.subtitle}
                        </p>
                      </div>

                      <div className="mt-5">
                        <a
                          href={`/hld/${lesson.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/hld/${lesson.slug}`);
                          }}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-950 group-hover:text-emerald-600 dark:text-zinc-100 dark:group-hover:text-emerald-400"
                        >
                          <span>Start lesson</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Full 6-Module Syllabus */}
        <section id="syllabus" aria-label="Full HLD Curriculum Syllabus" className="mb-16 space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Curriculum Syllabus
            </h2>
            <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              Six structured modules moving from request fundamentals through sharding,
              reliability, messaging, and end-to-end system design case studies.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {hldModules
              .filter((m) => selectedModule === 'all' || m.id === selectedModule)
              .map((mod) => {
                const liveInMod = hldLessons.filter((l) => l.moduleId === mod.id);
                const plannedInMod = plannedLessons.filter(
                  (p) => p.moduleId === mod.id && !publishedSlugSet.has(p.slug)
                );

                return (
                  <div
                    key={mod.id}
                    className="border-t border-zinc-200/80 pt-5 dark:border-zinc-800"
                  >
                    <span className="font-mono text-xs text-zinc-400">
                      Module 0{mod.order}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-zinc-950 dark:text-white">
                      {mod.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {mod.description}
                    </p>

                    <ul className="mt-4 space-y-3">
                      {liveInMod.map((l) => (
                        <li key={l.slug}>
                          <a
                            href={`/hld/${l.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/hld/${l.slug}`);
                            }}
                            className="group flex items-baseline justify-between gap-3"
                          >
                            <span className="text-[15px] font-medium text-zinc-950 group-hover:text-emerald-600 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                              <span className="mr-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                                {String(l.lessonNumber).padStart(2, '0')}
                              </span>
                              {l.title}
                            </span>
                            <span className="shrink-0 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                              Live
                            </span>
                          </a>
                        </li>
                      ))}

                      {plannedInMod.map((p) => (
                        <li
                          key={p.slug}
                          className="flex items-baseline justify-between gap-3 text-zinc-500 dark:text-zinc-400"
                        >
                          <span className="text-[15px]">
                            <span className="mr-2 font-mono text-xs text-zinc-400">
                              {String(p.lessonNumber).padStart(2, '0')}
                            </span>
                            {p.title}
                          </span>
                          <span className="shrink-0 text-xs text-zinc-400">
                            Soon
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
          </div>
        </section>

        {/* Clean Editorial Overview */}
        <section className="mb-16 grid gap-10 border-t border-zinc-200/80 pt-10 md:grid-cols-2 dark:border-zinc-800">
          <div className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              How to Study HLD Visually
            </h2>
            <p className="text-base leading-7 text-zinc-600 dark:text-zinc-300">
              Static architecture diagrams rarely explain what breaks under load. Each animated
              lesson here walks from baseline traffic through a real production failure and into
              the scaling safeguard — pairing every component with concrete latency, QPS, and
              memory numbers.
            </p>
            <p className="text-base leading-7 text-zinc-600 dark:text-zinc-300">
              Click any component in a diagram to inspect its real-world stack, primary bottleneck,
              and scaling tip, then test your intuition with the capacity math and scenario quiz.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              The 5-Step Interview Framework
            </h2>
            <ol className="list-decimal space-y-2.5 pl-5 text-base leading-7 text-zinc-600 dark:text-zinc-300">
              <li>
                <strong className="font-medium text-zinc-950 dark:text-white">
                  Clarify Scale &amp; SLAs:
                </strong>{' '}
                Lock down read/write ratios, peak RPS, latency p99, and consistency targets.
              </li>
              <li>
                <strong className="font-medium text-zinc-950 dark:text-white">
                  Run the Math Early:
                </strong>{' '}
                Estimate QPS, cache RAM, bandwidth, and storage before picking tools.
              </li>
              <li>
                <strong className="font-medium text-zinc-950 dark:text-white">
                  Trace the Happy Path:
                </strong>{' '}
                Connect Client → DNS/CDN → L7 LB → Stateless App → Cache → Store.
              </li>
              <li>
                <strong className="font-medium text-zinc-950 dark:text-white">
                  Break Every Hop:
                </strong>{' '}
                Introduce hot keys, cache misses, replica lag, and bot surges.
              </li>
              <li>
                <strong className="font-medium text-zinc-950 dark:text-white">
                  State Trade-Offs Clearly:
                </strong>{' '}
                Compare alternatives with concrete pros, cons, and failure behavior.
              </li>
            </ol>
          </div>
        </section>

        {/* Hub FAQs */}
        <section id="faq" aria-label="Frequently Asked Questions" className="space-y-5">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Frequently Asked Questions
          </h2>
          <dl className="divide-y divide-zinc-200/80 border-t border-zinc-200/80 dark:divide-zinc-800 dark:border-zinc-800">
            {hldHubFaqs.map((faq) => (
              <div key={faq.question} className="py-5">
                <dt className="text-base font-semibold text-zinc-950 dark:text-white">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-300">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="mt-16 border-t border-zinc-200/80 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <div className="mx-auto max-w-5xl px-4">
          © {new Date().getFullYear()}{' '}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="underline hover:text-zinc-950 dark:hover:text-white"
          >
            Kshitij Singh
          </a>{' '}
          · Visual High-Level Design
        </div>
      </footer>
    </div>
  );
}
