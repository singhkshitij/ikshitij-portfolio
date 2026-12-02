import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  XCircle,
} from 'lucide-react';
import type { DiagramNode, HldLesson } from '../types';
import { getModuleById } from '../modules';
import { getAdjacentLessons, getRelatedLessons } from '../lessons';
import { applyClientSeo, buildHldLessonSeo } from '../seo';
import { HldNavbar } from './HldNavbar';
import { HldDiagramSvg } from './HldDiagramSvg';

const STORAGE_KEY = 'ikshitij_hld_completed_v1';

interface HldLessonPageProps {
  lesson: HldLesson;
  onNavigate: (path: string) => void;
}

function readCompletedSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function HldLessonPage({ lesson, onNavigate }: HldLessonPageProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedNode, setSelectedNode] = useState<DiagramNode | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const mod = getModuleById(lesson.moduleId);
  const { prev, next } = getAdjacentLessons(lesson.slug);
  const related = getRelatedLessons(lesson);
  const currentStep = lesson.steps[stepIdx] ?? lesson.steps[0];

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(true);
    setSelectedNode(null);
    setQuizAnswers({});
    setCompleted(readCompletedSlugs().includes(lesson.slug));
    applyClientSeo(buildHldLessonSeo(lesson));

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [lesson]);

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

  useEffect(() => {
    if (stepIdx === lesson.steps.length - 1 && typeof window !== 'undefined') {
      const current = readCompletedSlugs();
      if (!current.includes(lesson.slug)) {
        const updated = [...current, lesson.slug];
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        setCompleted(true);
      }
    }
  }, [stepIdx, lesson.slug, lesson.steps.length]);

  const goStep = useCallback(
    (idx: number) => {
      setStepIdx(Math.max(0, Math.min(lesson.steps.length - 1, idx)));
    },
    [lesson.steps.length]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goStep(stepIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goStep(stepIdx - 1);
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey) {
        setStepIdx(0);
        setIsPlaying(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goStep, stepIdx]);

  const toggleCompleted = () => {
    const current = readCompletedSlugs();
    const nextList = current.includes(lesson.slug)
      ? current.filter((s) => s !== lesson.slug)
      : [...current, lesson.slug];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // ignore
    }
    setCompleted(nextList.includes(lesson.slug));
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 antialiased dark:bg-[#09090b] dark:text-zinc-100">
      <HldNavbar onNavigate={onNavigate} currentPath={`/hld/${lesson.slug}`} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:py-12">
        {/* Minimal Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
            <li>
              <a
                href="/hld/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/hld/');
                }}
                className="hover:text-zinc-950 dark:hover:text-white"
              >
                HLD Lessons
              </a>
            </li>
            {mod && (
              <>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li>{mod.shortTitle}</li>
              </>
            )}
          </ol>
        </nav>

        <article>
          {/* Clean Editorial Header */}
          <header className="mb-9 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-sm text-zinc-500 dark:text-zinc-400">
              <span className="font-mono font-medium text-emerald-600 dark:text-emerald-400">
                Lesson {String(lesson.lessonNumber).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{lesson.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span>{lesson.seo.readingTimeMinutes} min read</span>
            </div>

            <h1 className="max-w-3xl text-3xl leading-[1.16] font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl dark:text-white">
              {lesson.title}
            </h1>

            <p className="max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
              {lesson.subtitle}
            </p>

            {/* Minimal Author & Progress Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-y border-zinc-200/80 py-3.5 text-sm dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/kshitij.png"
                  alt="Kshitij Singh"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full object-cover"
                />
                <div className="text-zinc-600 dark:text-zinc-400">
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/');
                    }}
                    className="font-medium text-zinc-950 hover:underline dark:text-zinc-100"
                  >
                    Kshitij Singh
                  </a>
                  <span className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
                  <span>Updated {lesson.seo.updatedAt}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={toggleCompleted}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                <CheckCircle2
                  className={`h-4 w-4 ${completed ? 'text-emerald-500' : 'text-zinc-400'}`}
                  aria-hidden="true"
                />
                <span>{completed ? 'Completed' : 'Mark complete'}</span>
              </button>
            </div>
          </header>

          {/* INTERACTIVE ANIMATED DIAGRAM */}
          <section
            id="interactive-diagram"
            aria-label="Interactive animated architecture diagram"
            className="mb-14 overflow-hidden rounded-xl border border-zinc-200/90 bg-white dark:border-zinc-800 dark:bg-[#101014]"
          >
            {/* Diagram Stage */}
            <figure className="relative aspect-[960/500] w-full p-2 sm:p-3">
              <HldDiagramSvg
                lesson={lesson}
                step={currentStep}
                mode="landscape"
                theme={theme}
                isPlaying={isPlaying}
                selectedNodeId={selectedNode?.id ?? null}
                onSelectNode={(node) =>
                  setSelectedNode((prevNode) =>
                    prevNode?.id === node.id ? null : node
                  )
                }
              />
              <figcaption className="sr-only">
                {lesson.diagram.ariaTitle} — {currentStep.title}
              </figcaption>
            </figure>

            {/* Minimal Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 px-4 py-3 dark:border-zinc-800">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setStepIdx(0);
                    setIsPlaying(true);
                  }}
                  title="Restart (R)"
                  aria-label="Restart animation"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goStep(stepIdx - 1)}
                  disabled={stepIdx === 0}
                  title="Previous step (←)"
                  aria-label="Previous step"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 disabled:opacity-30 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  title="Play or pause (Space)"
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => goStep(stepIdx + 1)}
                  disabled={stepIdx === lesson.steps.length - 1}
                  title="Next step (→)"
                  aria-label="Next step"
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 px-3 text-sm font-medium text-zinc-800 hover:bg-zinc-100 disabled:opacity-30 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  <span>Next</span>
                  <SkipForward className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Clean Step Selector */}
              <div className="flex items-center gap-1.5">
                {lesson.steps.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goStep(idx)}
                    aria-current={idx === stepIdx ? 'step' : undefined}
                    className={`h-7 min-w-7 cursor-pointer rounded-md px-2 font-mono text-xs transition-colors ${
                      idx === stepIdx
                        ? 'bg-emerald-500 font-semibold text-zinc-950'
                        : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
                    }`}
                  >
                    {s.stepNumber}
                  </button>
                ))}
              </div>
            </div>

            {/* Synchronized Step Explanation + Clean Metric Strip */}
            <div className="border-t border-zinc-200/80 p-5 sm:p-6 dark:border-zinc-800">
              <div className="max-w-3xl space-y-3">
                <h2 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {currentStep.title}
                </h2>
                <p className="text-base leading-7 text-zinc-700 dark:text-zinc-300">
                  {currentStep.explanation}
                </p>
                <p className="border-l-2 border-emerald-500 pl-3.5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  <strong className="font-medium text-zinc-900 dark:text-zinc-200">
                    Key insight:{' '}
                  </strong>
                  {currentStep.takeaway}
                </p>
              </div>

              {/* Minimal 4-Column Telemetry Strip */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-zinc-200/80 pt-5 sm:grid-cols-4 dark:border-zinc-800">
                {currentStep.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 font-mono text-base font-semibold text-zinc-950 dark:text-white">
                      {metric.value}
                    </div>
                    {metric.delta && (
                      <div
                        className={`text-xs font-medium ${
                          metric.trend === 'good'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : metric.trend === 'bad'
                              ? 'text-rose-600 dark:text-rose-400'
                              : metric.trend === 'warn'
                                ? 'text-amber-600 dark:text-amber-400'
                                : 'text-zinc-500 dark:text-zinc-400'
                        }`}
                      >
                        {metric.delta}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Minimal Node Inspector (Shown when user clicks a diagram node) */}
            {selectedNode && (
              <div className="border-t border-zinc-200/80 bg-zinc-50/70 px-5 py-4 sm:px-6 dark:border-zinc-800 dark:bg-zinc-900/50">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                      {selectedNode.label}
                      {selectedNode.sublabel && (
                        <span className="ml-2 font-mono text-xs font-normal text-zinc-500">
                          {selectedNode.sublabel}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {selectedNode.inspector.role}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedNode(null)}
                    className="cursor-pointer text-sm text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  >
                    Close
                  </button>
                </div>

                <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Common Tools
                    </dt>
                    <dd className="mt-1 text-zinc-900 dark:text-zinc-100">
                      {selectedNode.inspector.examples.join(', ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Primary Bottleneck
                    </dt>
                    <dd className="mt-1 text-zinc-700 dark:text-zinc-300">
                      {selectedNode.inspector.bottleneck}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Scaling Tip
                    </dt>
                    <dd className="mt-1 text-zinc-700 dark:text-zinc-300">
                      {selectedNode.inspector.scalingTip}
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </section>

          {/* LONG-FORM EDITORIAL GUIDE (High-Readability & Crawler-Complete) */}
          <div className="grid gap-12 lg:grid-cols-[1fr_220px]">
            <div className="min-w-0 space-y-14">
              {/* 1. Complete Step-by-Step Walkthrough */}
              <section id="step-walkthrough" className="space-y-5">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Step-by-Step Walkthrough
                </h2>
                <p className="text-base leading-7 text-zinc-600 dark:text-zinc-300">
                  {lesson.summary}
                </p>

                <ol className="divide-y divide-zinc-200/80 border-t border-zinc-200/80 dark:divide-zinc-800 dark:border-zinc-800">
                  {lesson.steps.map((s, idx) => (
                    <li key={s.id} id={s.id} className="py-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                          {s.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => {
                            goStep(idx);
                            document
                              .getElementById('interactive-diagram')
                              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className="cursor-pointer text-sm text-emerald-600 hover:underline dark:text-emerald-400"
                        >
                          Show in diagram ↑
                        </button>
                      </div>
                      <p className="mt-2 text-base leading-7 text-zinc-700 dark:text-zinc-300">
                        {s.explanation}
                      </p>
                      <p className="mt-2.5 text-[15px] text-zinc-600 dark:text-zinc-400">
                        <strong className="font-medium text-zinc-900 dark:text-zinc-200">
                          Takeaway:{' '}
                        </strong>
                        {s.takeaway}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 2. Deep Dive Technical Sections */}
              {lesson.deepDive.map((sec) => (
                <section key={sec.id} id={sec.id} className="space-y-4">
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="text-base leading-7 text-zinc-700 dark:text-zinc-300"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.bulletPoints && (
                    <ul className="space-y-4 pt-2">
                      {sec.bulletPoints.map((bp) => (
                        <li
                          key={bp.title}
                          className="border-l-2 border-zinc-200 pl-4 dark:border-zinc-800"
                        >
                          <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                            {bp.title}
                          </h3>
                          <p className="mt-1 text-[15px] leading-7 text-zinc-600 dark:text-zinc-300">
                            {bp.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.codeSnippet && (
                    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-zinc-800">
                      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5 text-xs text-zinc-400">
                        <span>{sec.codeSnippet.title}</span>
                        <span className="font-mono uppercase">{sec.codeSnippet.language}</span>
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-[13.5px] leading-6 text-zinc-200">
                        <code>{sec.codeSnippet.code}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}

              {/* 3. Capacity Estimation Math */}
              <section id="capacity-math" className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {lesson.capacityMath.heading}
                </h2>
                <p className="text-base leading-7 text-zinc-700 dark:text-zinc-300">
                  {lesson.capacityMath.scenario}
                </p>

                <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
                  {lesson.capacityMath.assumptions.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>

                <div className="divide-y divide-zinc-200/80 rounded-xl border border-zinc-200/80 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
                  {lesson.capacityMath.calculations.map((calc) => (
                    <div
                      key={calc.label}
                      className="grid gap-1.5 p-4 sm:grid-cols-[1.2fr_1.3fr_1fr] sm:items-center sm:gap-4"
                    >
                      <div className="text-[15px] font-medium text-zinc-950 dark:text-white">
                        {calc.label}
                      </div>
                      <div className="font-mono text-sm text-zinc-500 dark:text-zinc-400">
                        {calc.formula}
                      </div>
                      <div className="font-mono text-sm font-semibold text-emerald-700 sm:text-right dark:text-emerald-400">
                        {calc.result}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-base leading-7 text-zinc-700 dark:text-zinc-300">
                  {lesson.capacityMath.conclusion}
                </p>
              </section>

              {/* 4. Comparison Table */}
              <section id="comparison" className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {lesson.comparison.heading}
                </h2>
                <p className="text-base leading-7 text-zinc-600 dark:text-zinc-300">
                  {lesson.comparison.summary}
                </p>

                <div className="overflow-x-auto rounded-xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900/40">
                  <table className="w-full min-w-[640px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-zinc-200/80 dark:border-zinc-800">
                        {lesson.comparison.columns.map((col) => (
                          <th
                            key={col}
                            scope="col"
                            className="px-4 py-3 text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200/70 dark:divide-zinc-800/80">
                      {lesson.comparison.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3.5 text-[15px] leading-relaxed ${
                                cIdx === 0
                                  ? 'font-medium text-zinc-950 dark:text-white'
                                  : 'text-zinc-600 dark:text-zinc-300'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 5. Quick Intuition Check */}
              <section id="quiz" className="space-y-5">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Check Your Understanding
                </h2>

                <div className="space-y-5">
                  {lesson.quiz.map((q, qIdx) => {
                    const picked = quizAnswers[q.id];
                    const hasAnswered = picked !== undefined;
                    const isCorrect = picked === q.correctIndex;

                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-zinc-200/80 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/40"
                      >
                        <h3 className="text-base leading-relaxed font-semibold text-zinc-950 dark:text-white">
                          {qIdx + 1}. {q.prompt}
                        </h3>

                        <div className="mt-4 space-y-2.5">
                          {q.options.map((opt, optIdx) => {
                            const selected = picked === optIdx;
                            const showCorrect = hasAnswered && optIdx === q.correctIndex;
                            const showWrong = hasAnswered && selected && !isCorrect;

                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setQuizAnswers((prevAns) => ({
                                    ...prevAns,
                                    [q.id]: optIdx,
                                  }))
                                }
                                className={`flex w-full cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-left text-[15px] leading-relaxed transition-colors ${
                                  showCorrect
                                    ? 'border-emerald-500 bg-emerald-500/10 text-zinc-950 dark:text-white'
                                    : showWrong
                                      ? 'border-rose-500 bg-rose-500/10 text-zinc-950 dark:text-white'
                                      : 'border-zinc-200/80 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/50'
                                }`}
                              >
                                <span className="font-mono text-sm font-medium text-zinc-400">
                                  {String.fromCharCode(65 + optIdx)}.
                                </span>
                                <span className="flex-1">{opt}</span>
                                {showCorrect && (
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                                )}
                                {showWrong && (
                                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {hasAnswered && (
                          <p className="mt-4 border-l-2 border-zinc-300 pl-3.5 text-[15px] leading-relaxed text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                            <strong
                              className={
                                isCorrect
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-rose-600 dark:text-rose-400'
                              }
                            >
                              {isCorrect ? 'Correct. ' : 'Not quite. '}
                            </strong>
                            {q.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 6. Interview Cheat Sheet */}
              <section id="cheat-sheet" className="space-y-6">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Interview Cheat Sheet
                </h2>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                      When to Use
                    </h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
                      {lesson.cheatSheet.whenToUse.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold tracking-wide text-rose-700 uppercase dark:text-rose-400">
                      When to Avoid
                    </h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
                      {lesson.cheatSheet.whenToAvoid.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Key Numbers */}
                <div className="grid grid-cols-2 gap-4 border-y border-zinc-200/80 py-5 sm:grid-cols-3 dark:border-zinc-800">
                  {lesson.cheatSheet.keyNumbers.map((kn) => (
                    <div key={kn.label}>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        {kn.label}
                      </div>
                      <div className="mt-1 font-mono text-base font-semibold text-zinc-950 dark:text-white">
                        {kn.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-sm font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
                    Common Interview Mistakes
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
                    {lesson.cheatSheet.commonMistakes.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 7. Frequently Asked Questions */}
              <section id="faq" className="space-y-5">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Frequently Asked Questions
                </h2>
                <dl className="divide-y divide-zinc-200/80 border-t border-zinc-200/80 dark:divide-zinc-800 dark:border-zinc-800">
                  {lesson.faqs.map((faq) => (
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

              {/* Previous / Next Navigation */}
              <nav
                aria-label="Lesson sequence navigation"
                className="grid gap-4 border-t border-zinc-200/80 pt-8 sm:grid-cols-2 dark:border-zinc-800"
              >
                {prev ? (
                  <a
                    href={`/hld/${prev.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/hld/${prev.slug}`);
                    }}
                    className="group flex flex-col rounded-xl border border-zinc-200/80 p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
                  >
                    <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Previous Lesson
                    </span>
                    <span className="mt-1 text-base font-semibold text-zinc-950 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                      {prev.title}
                    </span>
                  </a>
                ) : (
                  <div />
                )}

                {next && (
                  <a
                    href={`/hld/${next.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/hld/${next.slug}`);
                    }}
                    className="group flex flex-col items-end rounded-xl border border-zinc-200/80 p-4 text-right transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
                  >
                    <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                      Next Lesson
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="mt-1 text-base font-semibold text-zinc-950 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                      {next.title}
                    </span>
                  </a>
                )}
              </nav>
            </div>

            {/* Minimal Right Sticky TOC */}
            <aside className="hidden lg:block">
              <div className="sticky top-20 space-y-8 text-sm">
                <div>
                  <div className="text-xs font-semibold tracking-wide text-zinc-400 uppercase">
                    On this page
                  </div>
                  <ul className="mt-3 space-y-2.5 text-zinc-600 dark:text-zinc-400">
                    <li>
                      <a href="#interactive-diagram" className="hover:text-zinc-950 dark:hover:text-white">
                        Interactive Diagram
                      </a>
                    </li>
                    <li>
                      <a href="#step-walkthrough" className="hover:text-zinc-950 dark:hover:text-white">
                        Step-by-Step Walkthrough
                      </a>
                    </li>
                    {lesson.deepDive.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="line-clamp-2 hover:text-zinc-950 dark:hover:text-white"
                        >
                          {sec.heading}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a href="#capacity-math" className="hover:text-zinc-950 dark:hover:text-white">
                        Capacity Math
                      </a>
                    </li>
                    <li>
                      <a href="#comparison" className="hover:text-zinc-950 dark:hover:text-white">
                        Comparison Table
                      </a>
                    </li>
                    <li>
                      <a href="#quiz" className="hover:text-zinc-950 dark:hover:text-white">
                        Quick Check
                      </a>
                    </li>
                    <li>
                      <a href="#cheat-sheet" className="hover:text-zinc-950 dark:hover:text-white">
                        Cheat Sheet
                      </a>
                    </li>
                    <li>
                      <a href="#faq" className="hover:text-zinc-950 dark:hover:text-white">
                        FAQ
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="border-t border-zinc-200/80 pt-6 dark:border-zinc-800">
                  <div className="text-xs font-semibold tracking-wide text-zinc-400 uppercase">
                    Related Lessons
                  </div>
                  <ul className="mt-3 space-y-3">
                    {related.map((rel) => (
                      <li key={rel.slug}>
                        <a
                          href={`/hld/${rel.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/hld/${rel.slug}`);
                          }}
                          className="block text-sm font-medium text-zinc-700 hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-400"
                        >
                          {rel.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </article>
      </main>

      <footer className="mt-16 border-t border-zinc-200/80 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <div className="mx-auto max-w-5xl px-4">
          High-Level Design by{' '}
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
          ·{' '}
          <a
            href="/hld/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/hld/');
            }}
            className="underline hover:text-zinc-950 dark:hover:text-white"
          >
            All Lessons
          </a>
        </div>
      </footer>
    </div>
  );
}
