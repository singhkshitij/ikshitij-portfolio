import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { hldLessons } from '../lessons';
import {
  getModuleById,
  getSystemDesignCategoryById,
  hldModules,
  plannedLessons,
  plannedWorkflows,
  systemDesignCategories,
} from '../modules';
import { applyClientSeo, buildHldHubSeo, hldHubFaqs } from '../seo';
import { HldNavbar } from './HldNavbar';
import { HldDiagramSvg } from './HldDiagramSvg';

const STORAGE_KEY = 'ikshitij_hld_completed_v1';

type TrackFilter = 'all' | 'system-design-workflow' | 'concept-lesson';

interface HldHubPageProps {
  onNavigate: (path: string) => void;
}

export function HldHubPage({ onNavigate }: HldHubPageProps) {
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([]);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');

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

  const workflowLessons = useMemo(
    () => hldLessons.filter((l) => l.track === 'system-design-workflow'),
    []
  );

  const conceptLessons = useMemo(
    () => hldLessons.filter((l) => l.track !== 'system-design-workflow'),
    []
  );

  const visibleLessons = useMemo(() => {
    if (trackFilter === 'system-design-workflow') return workflowLessons;
    if (trackFilter === 'concept-lesson') return conceptLessons;
    return hldLessons;
  }, [trackFilter, workflowLessons, conceptLessons]);

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 antialiased dark:bg-[#09090b] dark:text-zinc-100">
      <HldNavbar onNavigate={onNavigate} currentPath="/hld/" />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-14">
        {/* Clean, Uncluttered Hero */}
        <section className="mb-12 max-w-2xl space-y-4">
          <h1 className="text-3xl leading-[1.14] font-bold tracking-[-0.03em] text-zinc-950 sm:text-5xl dark:text-white">
            High-Level Design, animated step by step.
          </h1>

          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            Interactive architecture lessons and end-to-end system design workflows showing how
            real systems route traffic, handle failures, and scale. No fluff, no paywall.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`/hld/${hldLessons[0].slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/hld/${hldLessons[0].slug}`);
              }}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>Start Lesson 01</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {workflowLessons[0] && (
              <a
                href={`/hld/${workflowLessons[0].slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/hld/${workflowLessons[0].slug}`);
                }}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
              >
                <span>Explore System Design Workflows</span>
              </a>
            )}
          </div>
        </section>

        {/* Live Interactive Lessons & Workflows */}
        <section aria-label="Published interactive lessons" className="mb-16">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Published
            </h2>

            {/* Track Filter Tabs within /hld/ */}
            <div
              role="tablist"
              aria-label="Filter by track"
              className="inline-flex rounded-lg border border-zinc-200/90 bg-white p-0.5 text-xs dark:border-zinc-800 dark:bg-zinc-900/70"
            >
              {(
                [
                  { id: 'all', label: `All (${hldLessons.length})` },
                  {
                    id: 'system-design-workflow',
                    label: `System Design Workflows (${workflowLessons.length})`,
                  },
                  { id: 'concept-lesson', label: `Core Lessons (${conceptLessons.length})` },
                ] as const
              ).map((tab) => {
                const active = trackFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTrackFilter(tab.id)}
                    className={`cursor-pointer rounded-md px-3 py-1.5 font-medium transition-colors ${
                      active
                        ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                        : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleLessons.map((lesson) => {
              const isDone = completedSlugs.includes(lesson.slug);
              const isWorkflow = lesson.track === 'system-design-workflow';
              const sdCategory = getSystemDesignCategoryById(lesson.systemDesignCategory);
              const coreMod = getModuleById(lesson.moduleId);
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
                    className="flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-zinc-200/80 bg-[#f8f9fb] p-1.5 dark:border-zinc-800 dark:bg-[#0c0c0f]"
                  >
                    <HldDiagramSvg
                      lesson={lesson}
                      step={previewStep}
                      mode="landscape"
                      theme={theme}
                      isPlaying={false}
                      activeFlowId={isWorkflow ? 'all' : null}
                      compact={true}
                    />
                  </a>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="font-mono text-emerald-600 dark:text-emerald-400">
                          {String(lesson.lessonNumber).padStart(2, '0')}
                        </span>
                        <span>·</span>
                        <span
                          className={
                            isWorkflow
                              ? 'font-medium text-blue-600 dark:text-blue-400'
                              : 'text-zinc-500 dark:text-zinc-400'
                          }
                        >
                          {isWorkflow
                            ? `Workflow · ${sdCategory?.shortTitle ?? 'System Design'}`
                            : coreMod?.shortTitle ?? 'Core HLD'}
                        </span>
                        {isDone && (
                          <CheckCircle2
                            className="ml-auto h-4 w-4 text-emerald-500"
                            aria-label="Completed"
                          />
                        )}
                      </div>

                      <h3 className="mt-2 text-lg leading-snug font-semibold tracking-tight text-zinc-950 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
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
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* System Design Workflows Roadmap (9 Categories — Deduplicated) */}
        <section
          id="system-design-workflows"
          aria-label="System Design Workflows Roadmap"
          className="mb-16 space-y-6"
        >
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              System Design Workflows
            </h2>
            <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              End-to-end multi-tier architecture workflows covering write paths, read paths,
              async pipelines, and failure handling across 9 domains.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {systemDesignCategories.map((cat) => {
              const liveInCat = workflowLessons.filter(
                (l) => l.systemDesignCategory === cat.id
              );
              const plannedInCat = plannedWorkflows.filter(
                (p) =>
                  p.categoryId === cat.id &&
                  !publishedSlugSet.has(p.slug) &&
                  !(p.replacesExistingSlug && publishedSlugSet.has(p.replacesExistingSlug))
              );
              const upgradeCandidatesInCat = plannedWorkflows.filter(
                (p) =>
                  p.categoryId === cat.id &&
                  p.replacesExistingSlug &&
                  publishedSlugSet.has(p.replacesExistingSlug) &&
                  !liveInCat.some((l) => l.slug === p.replacesExistingSlug)
              );

              return (
                <div
                  key={cat.id}
                  className="border-t border-zinc-200/80 pt-5 dark:border-zinc-800"
                >
                  <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                    {cat.order}. {cat.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {cat.description}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {liveInCat.map((l) => (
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
                            {l.title}
                          </span>
                          <span className="shrink-0 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            Interactive
                          </span>
                        </a>
                      </li>
                    ))}

                    {upgradeCandidatesInCat.map((p) => {
                      const existingSlug = p.replacesExistingSlug!;
                      return (
                        <li key={p.slug}>
                          <a
                            href={`/hld/${existingSlug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/hld/${existingSlug}`);
                            }}
                            className="group flex items-baseline justify-between gap-3"
                          >
                            <span className="text-[15px] font-medium text-zinc-800 group-hover:text-emerald-600 dark:text-zinc-200 dark:group-hover:text-emerald-400">
                              {p.title}
                            </span>
                            <span className="shrink-0 text-xs text-zinc-500 dark:text-zinc-400">
                              Read lesson
                            </span>
                          </a>
                        </li>
                      );
                    })}

                    {plannedInCat.map((p) => (
                      <li
                        key={p.slug}
                        className="flex items-baseline justify-between gap-3 text-zinc-500 dark:text-zinc-400"
                      >
                        <span className="text-[15px]">{p.title}</span>
                        <span className="shrink-0 text-xs text-zinc-400">Soon</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Core HLD Syllabus Roadmap (Deduplicated against System Design Workflows) */}
        <section id="syllabus" aria-label="Core HLD Curriculum Syllabus" className="mb-16 space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Core HLD Building Blocks
            </h2>
            <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              First-principles mechanics behind networking, load balancing, caching, replication,
              and distributed reliability.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {hldModules.map((mod) => {
              const liveInMod = conceptLessons.filter((l) => l.moduleId === mod.id);
              const plannedInMod = plannedLessons.filter(
                (p) => p.moduleId === mod.id && !publishedSlugSet.has(p.slug)
              );

              if (liveInMod.length === 0 && plannedInMod.length === 0) return null;

              return (
                <div
                  key={mod.id}
                  className="border-t border-zinc-200/80 pt-5 dark:border-zinc-800"
                >
                  <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                    {mod.order}. {mod.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {mod.description}
                  </p>

                  <ul className="mt-4 space-y-2.5">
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
                            {l.title}
                          </span>
                          <span className="shrink-0 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            Read
                          </span>
                        </a>
                      </li>
                    ))}

                    {plannedInMod.map((p) => (
                      <li
                        key={p.slug}
                        className="flex items-baseline justify-between gap-3 text-zinc-500 dark:text-zinc-400"
                      >
                        <span className="text-[15px]">{p.title}</span>
                        <span className="shrink-0 text-xs text-zinc-400">Soon</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Concise Human Note & FAQ */}
        <section className="mb-14 max-w-3xl space-y-4 border-t border-zinc-200/80 pt-10 dark:border-zinc-800">
          <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Why learn system design visually?
          </h2>
          <p className="text-base leading-7 text-zinc-600 dark:text-zinc-300">
            Static box-and-arrow diagrams hide what actually breaks in production. Every lesson
            and workflow here walks through baseline traffic, concrete request paths, failure modes
            (cache flush, node crash, scraper spike), and the fix, paired with real numbers you can
            cite in an interview or design doc.
          </p>
        </section>

        <section id="faq" aria-label="Frequently Asked Questions" className="max-w-3xl space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
            FAQ
          </h2>
          <dl className="divide-y divide-zinc-200/80 border-t border-zinc-200/80 dark:divide-zinc-800 dark:border-zinc-800">
            {hldHubFaqs.map((faq) => (
              <div key={faq.question} className="py-4">
                <dt className="text-base font-semibold text-zinc-950 dark:text-white">
                  {faq.question}
                </dt>
                <dd className="mt-1.5 text-base leading-7 text-zinc-600 dark:text-zinc-300">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="mt-16 border-t border-zinc-200/80 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <div className="mx-auto max-w-4xl px-4">
          Written by{' '}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="underline hover:text-zinc-950 dark:hover:text-white"
          >
            Kshitij Singh
          </a>
        </div>
      </footer>
    </div>
  );
}
