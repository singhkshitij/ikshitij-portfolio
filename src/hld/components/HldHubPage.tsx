import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { hldLessons } from '../lessons';
import { hldModules, plannedLessons } from '../modules';
import { applyClientSeo, buildHldHubSeo, hldHubFaqs } from '../seo';
import { HldNavbar } from './HldNavbar';
import { HldDiagramSvg } from './HldDiagramSvg';

const STORAGE_KEY = 'ikshitij_hld_completed_v1';

interface HldHubPageProps {
  onNavigate: (path: string) => void;
}

export function HldHubPage({ onNavigate }: HldHubPageProps) {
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
            Short visual lessons on how real systems route traffic, handle failures, and scale.
            No fluff, no paywall.
          </p>

          <div className="pt-1">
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
          </div>
        </section>

        {/* Live Interactive Lessons */}
        <section aria-label="Published interactive lessons" className="mb-16">
          <h2 className="mb-5 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Lessons
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hldLessons.map((lesson) => {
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
                        <span className="font-mono text-emerald-600 dark:text-emerald-400">
                          {String(lesson.lessonNumber).padStart(2, '0')}
                        </span>
                        <span>·</span>
                        <span>{lesson.seo.readingTimeMinutes} min</span>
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

        {/* Full Syllabus Roadmap */}
        <section id="syllabus" aria-label="Curriculum Syllabus" className="mb-16 space-y-6">
          <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Full Syllabus
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            {hldModules.map((mod) => {
              const liveInMod = hldLessons.filter((l) => l.moduleId === mod.id);
              const plannedInMod = plannedLessons.filter(
                (p) => p.moduleId === mod.id && !publishedSlugSet.has(p.slug)
              );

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
            here walks through baseline traffic, a concrete failure mode (cache flush, node crash,
            scraper spike), and the fix, paired with real numbers you can cite in an interview or
            design doc.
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
