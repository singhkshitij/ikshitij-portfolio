import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Film,
  HelpCircle,
  Layers,
  Play,
  Search,
} from 'lucide-react';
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
  const totalPlanned =
    hldLessons.length +
    plannedLessons.filter((p) => !publishedSlugSet.has(p.slug)).length;

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-950 antialiased dark:bg-[#09090b] dark:text-zinc-50">
      <HldNavbar onNavigate={onNavigate} currentPath="/hld/" />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
        {/* Hero Header */}
        <section className="mb-12 grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-5">
            <div className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Interactive System Design Curriculum · /hld/
            </div>

            <h1 className="text-3xl leading-[1.08] font-bold tracking-[-0.035em] text-zinc-950 sm:text-5xl dark:text-white">
              High-Level Design, Animated Step by Step.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              See how real production systems handle 100K+ RPM before drawing boxes on a whiteboard.
              Every lesson combines ByteByteGo-style pictorial architecture diagrams, live changing
              latency &amp; throughput telemetry, capacity math, and 9:16 vertical Reel playback.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`/hld/${hldLessons[0].slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/hld/${hldLessons[0].slug}`);
                }}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start Lesson 01</span>
              </a>

              <a
                href="#syllabus"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:bg-white/[0.08]"
              >
                <BookOpen className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>Browse Syllabus</span>
              </a>
            </div>
          </div>

          {/* Right: Progress & Curriculum Telemetry Card */}
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs dark:border-white/[0.09] dark:bg-zinc-900/45">
            <div className="flex items-center justify-between font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <span>CURRICULUM PROGRESS</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {completedCount}/{hldLessons.length} LIVE COMPLETED
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{
                  width: `${
                    hldLessons.length
                      ? Math.round((completedCount / hldLessons.length) * 100)
                      : 0
                  }%`,
                }}
              />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-zinc-200/80 pt-4 text-center dark:border-white/[0.08]">
              <div>
                <div className="font-mono text-xl font-bold text-zinc-950 dark:text-white">
                  {hldLessons.length}
                </div>
                <div className="font-mono text-[10px] text-zinc-500 uppercase">
                  Interactive Live
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-zinc-950 dark:text-white">
                  {totalPlanned}
                </div>
                <div className="font-mono text-[10px] text-zinc-500 uppercase">
                  Planned Roadmap
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-zinc-950 dark:text-white">
                  9:16
                </div>
                <div className="font-mono text-[10px] text-zinc-500 uppercase">
                  Reel Studio Ready
                </div>
              </div>
            </div>

            <p className="mt-4 border-t border-zinc-200/80 pt-3.5 text-xs leading-relaxed text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400">
              Authored by{' '}
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="font-medium text-zinc-900 underline dark:text-zinc-200"
              >
                Kshitij Singh
              </a>{' '}
              (Engineering Manager @ Zepto, ex-Gojek, Nokia). 100% free, zero paywall, progress
              saved locally in your browser.
            </p>
          </div>
        </section>

        {/* Search & Module Filter Bar */}
        <section aria-label="Filter HLD lessons" className="mb-8 space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search lessons (e.g. consistent hashing, rate limiter, DNS)..."
                aria-label="Search HLD lessons"
                className="h-10 w-full rounded-xl border border-zinc-200/90 bg-white pr-4 pl-10 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none dark:border-white/[0.1] dark:bg-zinc-900/60 dark:text-white dark:placeholder:text-zinc-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedModule('all')}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                  selectedModule === 'all'
                    ? 'border-zinc-950 bg-zinc-950 font-semibold text-white dark:border-white dark:bg-white dark:text-zinc-950'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                All Modules
              </button>
              {hldModules.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedModule(mod.id)}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors ${
                    selectedModule === mod.id
                      ? 'border-zinc-950 bg-zinc-950 font-semibold text-white dark:border-white dark:bg-white dark:text-zinc-950'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {mod.shortTitle}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Published Interactive Lessons Showcase */}
        <section aria-label="Published interactive lessons" className="mb-16">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
              Interactive Animated Lessons
            </h2>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {filteredPublished.length} available now
            </span>
          </div>

          {filteredPublished.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200/80 bg-white p-10 text-center font-mono text-sm text-zinc-500 dark:border-white/[0.08] dark:bg-zinc-900/40">
              No published lessons match &quot;{query}&quot; in this module yet. Check the syllabus
              roadmap below.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPublished.map((lesson) => {
                const isDone = completedSlugs.includes(lesson.slug);
                const previewStep = lesson.steps[Math.min(2, lesson.steps.length - 1)];

                return (
                  <article
                    key={lesson.slug}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-all hover:border-emerald-500/50 hover:shadow-md dark:border-white/[0.09] dark:bg-zinc-900/45"
                  >
                    {/* Live Pictorial Miniature Diagram Preview */}
                    <a
                      href={`/hld/${lesson.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/hld/${lesson.slug}`);
                      }}
                      aria-label={`Open animated lesson: ${lesson.title}`}
                      className="relative block aspect-[960/500] overflow-hidden border-b border-zinc-200/80 bg-zinc-950 p-1.5 dark:border-white/[0.08]"
                    >
                      <HldDiagramSvg
                        lesson={lesson}
                        step={previewStep}
                        mode="landscape"
                        theme={theme}
                        isPlaying={false}
                      />
                      <span className="absolute top-3 left-3 rounded-md bg-zinc-950/85 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-400 backdrop-blur-xs">
                        LESSON {String(lesson.lessonNumber).padStart(2, '0')}
                      </span>
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md bg-zinc-950/85 px-2 py-0.5 font-mono text-[10px] text-zinc-200 backdrop-blur-xs">
                        <Film className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                        9:16 Reel
                      </span>
                    </a>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                          <span>{lesson.difficulty}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {lesson.seo.readingTimeMinutes} min
                          </span>
                          <span>·</span>
                          <span>{lesson.steps.length} steps</span>
                          {isDone && (
                            <CheckCircle2
                              className="ml-auto h-4 w-4 text-emerald-500"
                              aria-label="Completed"
                            />
                          )}
                        </div>

                        <h3 className="mt-2 text-lg leading-snug font-bold tracking-tight text-zinc-950 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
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

                        <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {lesson.subtitle}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-zinc-200/70 pt-3.5 dark:border-white/[0.07]">
                        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                          {lesson.quiz.length} quizzes · Capacity math
                        </span>
                        <a
                          href={`/hld/${lesson.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/hld/${lesson.slug}`);
                          }}
                          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                        >
                          <span>Launch</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Full 6-Module Curriculum Syllabus */}
        <section id="syllabus" aria-label="Full HLD Curriculum Syllabus" className="mb-16 space-y-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Structured 6-Module Roadmap</span>
            </div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Complete High-Level System Design Syllabus
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-zinc-600 dark:text-zinc-300">
              Follow the curriculum from raw network fundamentals through sharding, distributed
              reliability, event streaming, and full end-to-end production system case studies.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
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
                    className="rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-white/[0.09] dark:bg-zinc-900/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[10.5px] font-bold tracking-wider text-zinc-400 uppercase">
                          MODULE 0{mod.order}
                        </span>
                        <h3 className="mt-0.5 text-base font-bold text-zinc-950 dark:text-white">
                          {mod.title}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10.5px] text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                        {liveInMod.length} live · {plannedInMod.length} planned
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {mod.description}
                    </p>

                    <ul className="mt-4 divide-y divide-zinc-200/70 border-t border-zinc-200/70 dark:divide-white/[0.06] dark:border-white/[0.06]">
                      {liveInMod.map((l) => (
                        <li key={l.slug} className="py-2.5">
                          <a
                            href={`/hld/${l.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/hld/${l.slug}`);
                            }}
                            className="group flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                                  {String(l.lessonNumber).padStart(2, '0')}
                                </span>
                                <span className="truncate text-sm font-semibold text-zinc-950 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                                  {l.title}
                                </span>
                              </div>
                            </div>
                            <span className="shrink-0 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                              INTERACTIVE
                            </span>
                          </a>
                        </li>
                      ))}

                      {plannedInMod.map((p) => (
                        <li key={p.slug} className="py-2.5 opacity-75">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[11px] text-zinc-400">
                                  {String(p.lessonNumber).padStart(2, '0')}
                                </span>
                                <span className="truncate text-sm font-medium text-zinc-700 dark:text-zinc-300">
                                  {p.title}
                                </span>
                              </div>
                              <p className="mt-0.5 pl-6 text-[11.5px] text-zinc-500 dark:text-zinc-400">
                                {p.teaser}
                              </p>
                            </div>
                            <span className="shrink-0 rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[9.5px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                              SOON
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
          </div>
        </section>

        {/* High-Value SEO Editorial Guide for /hld/ Hub */}
        <section className="mb-16 grid gap-6 rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8 lg:grid-cols-2 dark:border-white/[0.09] dark:bg-zinc-900/40">
          <div className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              How to Use Visual HLD Lessons for Senior Interviews
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              Memorizing static architecture diagrams fails the moment an interviewer asks &ldquo;what
              happens when Redis flushes?&rdquo; or &ldquo;why did p99 jump to 8 seconds during a flash
              sale?&rdquo; Each animated lesson here deliberately shows the system under baseline load,
              under failure, and after applying the right distributed pattern — tying every box on the
              diagram directly to latency, QPS, and memory numbers.
            </p>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              Start by stepping through the live animation with your own narration aloud. Click any
              component node to inspect its real-world technology stack and scaling bottleneck, then
              verify your intuition with the trade-off quiz and back-of-the-envelope capacity math.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              The 5-Step Production HLD Framework
            </h2>
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              <li>
                <strong className="text-zinc-950 dark:text-white">Clarify Scale &amp; SLAs:</strong>{' '}
                Lock down read/write ratio, peak RPS, latency p99 target, and consistency guarantees.
              </li>
              <li>
                <strong className="text-zinc-950 dark:text-white">Do the Math Early:</strong> Size QPS,
                bandwidth, RAM cache footprint, and storage growth before picking databases.
              </li>
              <li>
                <strong className="text-zinc-950 dark:text-white">Trace the Happy Path:</strong> Connect
                Client → DNS/CDN → L7 LB → Stateless App → Cache → Durable Store.
              </li>
              <li>
                <strong className="text-zinc-950 dark:text-white">Break Every Hop:</strong> Introduce
                hot keys, cache stampedes, replica lag, and bot floods to justify each added component.
              </li>
              <li>
                <strong className="text-zinc-950 dark:text-white">State Trade-Offs Clearly:</strong>{' '}
                Compare alternatives (Token Bucket vs Sliding Window, Fail-Open vs Fail-Closed).
              </li>
            </ol>
          </div>
        </section>

        {/* Hub FAQs (1:1 with FAQPage JSON-LD) */}
        <section id="faq" aria-label="Frequently Asked Questions" className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            About Visual HLD Lessons
          </h2>
          <dl className="grid gap-4 md:grid-cols-2">
            {hldHubFaqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-white/[0.08] dark:bg-zinc-900/40"
              >
                <dt className="text-sm font-bold text-zinc-950 dark:text-white">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="mt-16 border-t border-zinc-200/80 py-8 text-center font-mono text-xs text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400">
        <div className="mx-auto max-w-6xl px-4">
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
          · Visual High-Level System Design
        </div>
      </footer>
    </div>
  );
}
