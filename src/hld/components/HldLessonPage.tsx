import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cpu,
  Film,
  HelpCircle,
  Info,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { DiagramNode, HldLesson } from '../types';
import { getModuleById } from '../modules';
import { getAdjacentLessons, getRelatedLessons } from '../lessons';
import { applyClientSeo, buildHldLessonSeo } from '../seo';
import { HldNavbar } from './HldNavbar';
import { HldDiagramSvg } from './HldDiagramSvg';
import { ReelStudioModal } from './ReelStudioModal';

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
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [selectedNode, setSelectedNode] = useState<DiagramNode | null>(null);
  const [reelOpen, setReelOpen] = useState(false);
  const [reelStandaloneConfig, setReelStandaloneConfig] = useState<{
    clean: boolean;
    autoplay: boolean;
    standalone: boolean;
  }>({ clean: false, autoplay: true, standalone: false });
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const mod = getModuleById(lesson.moduleId);
  const { prev, next } = getAdjacentLessons(lesson.slug);
  const related = getRelatedLessons(lesson);
  const currentStep = lesson.steps[stepIdx] ?? lesson.steps[0];

  // Reset state when switching lessons
  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(true);
    setAutoAdvance(false);
    setSelectedNode(null);
    setQuizAnswers({});
    setCompleted(readCompletedSlugs().includes(lesson.slug));
    applyClientSeo(buildHldLessonSeo(lesson));

    // Check URL query params for ?mode=reel&clean=1&autoplay=1
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'reel' || params.get('reel') === '1') {
        setReelStandaloneConfig({
          clean: params.get('clean') === '1',
          autoplay: params.get('autoplay') !== '0',
          standalone: params.get('clean') === '1',
        });
        setReelOpen(true);
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [lesson]);

  // Observe document dark class so SVG canvas follows theme toggle live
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

  // Optional auto-advance in normal lesson player
  useEffect(() => {
    if (!autoAdvance || !isPlaying || reelOpen) return;
    const ms = ((currentStep.reelDurationSec || 5) * 1000) / speed;
    const timer = window.setTimeout(() => {
      if (stepIdx < lesson.steps.length - 1) {
        setStepIdx((i) => i + 1);
      } else {
        setAutoAdvance(false);
      }
    }, ms);
    return () => window.clearTimeout(timer);
  }, [autoAdvance, isPlaying, reelOpen, stepIdx, lesson.steps.length, currentStep.reelDurationSec, speed]);

  // Mark lesson complete automatically when user reaches the final step
  useEffect(() => {
    if (stepIdx === lesson.steps.length - 1 && typeof window !== 'undefined') {
      const current = readCompletedSlugs();
      if (!current.includes(lesson.slug)) {
        const updated = [...current, lesson.slug];
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore storage quota errors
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

  // Keyboard shortcuts for desktop lesson navigation
  useEffect(() => {
    if (reelOpen) return;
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
  }, [goStep, reelOpen, stepIdx]);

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
    <div className="min-h-screen bg-[#fafafa] text-zinc-950 antialiased dark:bg-[#09090b] dark:text-zinc-50">
      <HldNavbar onNavigate={onNavigate} currentPath={`/hld/${lesson.slug}`} />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10">
        {/* Semantic Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="hover:text-zinc-950 dark:hover:text-white"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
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
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li className="text-zinc-600 dark:text-zinc-300">{mod.shortTitle}</li>
              </>
            )}
          </ol>
        </nav>

        <article>
          {/* Lesson Hero Header */}
          <header className="mb-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
                LESSON {String(lesson.lessonNumber).padStart(2, '0')}
              </span>
              <span className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                {lesson.difficulty}
              </span>
              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {lesson.seo.readingTimeMinutes} min read · {lesson.steps.length} animated steps
              </span>
              {completed && (
                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Completed
                </span>
              )}
            </div>

            <h1 className="max-w-4xl text-3xl leading-[1.12] font-bold tracking-[-0.03em] text-zinc-950 sm:text-4xl md:text-[2.6rem] dark:text-white">
              {lesson.title}
            </h1>

            <p className="max-w-3xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              {lesson.subtitle}
            </p>

            {/* E-E-A-T Author & Reel Launch Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-y border-zinc-200/80 py-3.5 dark:border-white/[0.08]">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/kshitij.png"
                  alt="Kshitij Singh"
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full border border-zinc-200 object-cover dark:border-white/15"
                />
                <div className="text-xs">
                  <div className="font-medium text-zinc-950 dark:text-white">
                    By{' '}
                    <a
                      href="/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/');
                      }}
                      className="underline decoration-zinc-300 underline-offset-2 hover:text-emerald-600 dark:decoration-zinc-700 dark:hover:text-emerald-400"
                    >
                      Kshitij Singh
                    </a>
                  </div>
                  <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    Engineering Manager @ Zepto · Updated {lesson.seo.updatedAt}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setReelStandaloneConfig({
                      clean: false,
                      autoplay: true,
                      standalone: false,
                    });
                    setReelOpen(true);
                  }}
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-zinc-950 px-3.5 font-mono text-xs font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reel Studio (9:16)</span>
                </button>
                <button
                  type="button"
                  onClick={toggleCompleted}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 font-mono text-xs text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.08]"
                >
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${completed ? 'text-emerald-500' : 'text-zinc-400'}`}
                    aria-hidden="true"
                  />
                  <span>{completed ? 'Completed' : 'Mark Complete'}</span>
                </button>
              </div>
            </div>
          </header>

          {/* INTERACTIVE ANIMATED ARCHITECTURE STUDIO */}
          <section
            id="interactive-diagram"
            aria-label="Interactive animated architecture diagram"
            className="mb-12 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-sm dark:border-white/[0.1] dark:bg-[#111115]"
          >
            {/* Step Progress Rail */}
            <div className="flex items-center justify-between gap-3 border-b border-zinc-200/80 px-4 py-3 dark:border-white/[0.08]">
              <div className="flex flex-wrap items-center gap-1.5">
                {lesson.steps.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goStep(idx)}
                    aria-current={idx === stepIdx ? 'step' : undefined}
                    className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                      idx === stepIdx
                        ? 'bg-emerald-500 font-bold text-zinc-950'
                        : idx < stepIdx
                          ? 'bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300'
                          : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-white/[0.05] dark:text-zinc-400 dark:hover:bg-white/[0.1]'
                    }`}
                  >
                    {String(s.stepNumber).padStart(2, '0')}
                  </button>
                ))}
              </div>

              <div className="hidden items-center gap-2 font-mono text-[11px] text-zinc-500 sm:flex dark:text-zinc-400">
                <span>Click any node to inspect</span>
                <span>·</span>
                <span>← → keys</span>
              </div>
            </div>

            {/* Main Interactive Diagram + Live Side Panel */}
            <div className="grid lg:grid-cols-[1.65fr_1fr]">
              {/* Left: Pictorial Animated SVG Canvas */}
              <div className="flex flex-col border-b border-zinc-200/80 lg:border-r lg:border-b-0 dark:border-white/[0.08]">
                <figure className="relative aspect-[960/500] w-full p-2 sm:p-3">
                  <HldDiagramSvg
                    lesson={lesson}
                    step={currentStep}
                    mode="landscape"
                    theme={theme}
                    isPlaying={isPlaying}
                    speed={speed}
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

                {/* Playback Transport Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 bg-zinc-50/70 px-4 py-2.5 dark:border-white/[0.08] dark:bg-zinc-950/60">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setStepIdx(0);
                        setIsPlaying(true);
                      }}
                      title="Restart (R)"
                      aria-label="Restart animation"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/10"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goStep(stepIdx - 1)}
                      disabled={stepIdx === 0}
                      title="Previous step (←)"
                      aria-label="Previous step"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 disabled:opacity-35 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/10"
                    >
                      <SkipBack className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      title="Play or pause packets (Space)"
                      className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-500 px-3 font-mono text-xs font-bold text-zinc-950 hover:bg-emerald-400"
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
                      className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 font-mono text-xs font-medium text-zinc-800 hover:bg-zinc-100 disabled:opacity-35 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:bg-white/10"
                    >
                      <span>Next</span>
                      <SkipForward className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(true);
                        setAutoAdvance((a) => !a);
                      }}
                      className={`cursor-pointer rounded-md border px-2 py-1 font-mono text-[11px] transition-colors ${
                        autoAdvance
                          ? 'border-emerald-500/40 bg-emerald-500/15 font-semibold text-emerald-700 dark:text-emerald-300'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:text-white'
                      }`}
                    >
                      Auto-Step: {autoAdvance ? 'ON' : 'OFF'}
                    </button>

                    <div className="flex items-center rounded-md border border-zinc-200 bg-white p-0.5 font-mono text-[11px] dark:border-white/10 dark:bg-white/[0.04]">
                      {[0.75, 1, 1.5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSpeed(s)}
                          className={`cursor-pointer rounded px-1.5 py-0.5 ${
                            speed === s
                              ? 'bg-zinc-900 font-semibold text-white dark:bg-white dark:text-zinc-950'
                              : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                          }`}
                        >
                          {s}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Synchronized Step Narrative + Live Metrics HUD */}
              <div className="flex flex-col justify-between p-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span>
                      SCENE {currentStep.stepNumber} OF {lesson.steps.length}
                    </span>
                    <span className="text-emerald-600 dark:text-emerald-400">
                      LIVE TELEMETRY
                    </span>
                  </div>

                  <h2 className="text-lg leading-snug font-bold tracking-tight text-zinc-950 dark:text-white">
                    {currentStep.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {currentStep.explanation}
                  </p>

                  {/* Key Engineering Takeaway */}
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3.5 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
                    <span className="mb-1 block font-mono text-[10px] font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                      Key Engineering Insight
                    </span>
                    {currentStep.takeaway}
                  </div>
                </div>

                {/* Live Changing Metrics Grid */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-zinc-200/80 pt-4 dark:border-white/[0.08]">
                  {currentStep.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-lg border border-zinc-200/80 bg-zinc-50/70 p-2.5 dark:border-white/[0.08] dark:bg-white/[0.03]"
                    >
                      <div className="font-mono text-[10px] tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
                        {metric.label}
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-bold text-zinc-950 dark:text-white">
                        {metric.value}
                      </div>
                      {metric.delta && (
                        <div
                          className={`mt-0.5 font-mono text-[10.5px] font-medium ${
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
            </div>

            {/* Interactive Node Inspector Bar (Appears when user clicks a component) */}
            {selectedNode && (
              <div className="border-t border-emerald-500/30 bg-emerald-500/[0.05] px-5 py-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Cpu className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                      <h3 className="font-mono text-sm font-bold text-zinc-950 dark:text-white">
                        Component Inspector: {selectedNode.label}
                      </h3>
                      {selectedNode.sublabel && (
                        <span className="rounded bg-zinc-200/70 px-1.5 py-0.5 font-mono text-[10px] text-zinc-700 dark:bg-white/10 dark:text-zinc-300">
                          {selectedNode.sublabel}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">
                      {selectedNode.inspector.role}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedNode(null)}
                    className="cursor-pointer rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-600 hover:text-zinc-950 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                  >
                    Close
                  </button>
                </div>

                <div className="mt-3 grid gap-3 text-xs sm:grid-cols-3">
                  <div className="rounded-lg border border-zinc-200/80 bg-white/80 p-3 dark:border-white/[0.08] dark:bg-zinc-900/60">
                    <div className="font-mono text-[10px] font-bold text-zinc-400 uppercase">
                      Production Tech
                    </div>
                    <div className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
                      {selectedNode.inspector.examples.join(' · ')}
                    </div>
                  </div>
                  <div className="rounded-lg border border-zinc-200/80 bg-white/80 p-3 dark:border-white/[0.08] dark:bg-zinc-900/60">
                    <div className="font-mono text-[10px] font-bold text-rose-500 uppercase">
                      Primary Bottleneck
                    </div>
                    <div className="mt-1 text-zinc-700 dark:text-zinc-300">
                      {selectedNode.inspector.bottleneck}
                    </div>
                  </div>
                  <div className="rounded-lg border border-zinc-200/80 bg-white/80 p-3 dark:border-white/[0.08] dark:bg-zinc-900/60">
                    <div className="font-mono text-[10px] font-bold text-emerald-600 uppercase dark:text-emerald-400">
                      How to Scale
                    </div>
                    <div className="mt-1 text-zinc-700 dark:text-zinc-300">
                      {selectedNode.inspector.scalingTip}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* FULL VISIBLE LONG-FORM TECHNICAL GUIDE (High-E-E-A-T, Crawler-Friendly) */}
          <div className="grid gap-10 lg:grid-cols-[1fr_270px]">
            <div className="min-w-0 space-y-12">
              {/* 1. Complete Step-by-Step Breakdown (Every step always in DOM for readers & Googlebot) */}
              <section id="step-walkthrough" className="space-y-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Complete Visual Walkthrough Transcript</span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Step-by-Step Architecture Breakdown
                </h2>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {lesson.summary}
                </p>

                <ol className="space-y-4">
                  {lesson.steps.map((s, idx) => (
                    <li
                      key={s.id}
                      id={s.id}
                      className={`rounded-xl border p-5 transition-colors ${
                        idx === stepIdx
                          ? 'border-emerald-500/40 bg-emerald-500/[0.04]'
                          : 'border-zinc-200/80 bg-white dark:border-white/[0.08] dark:bg-zinc-900/40'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-zinc-950 dark:text-white">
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
                          className="cursor-pointer rounded-md border border-zinc-200 px-2.5 py-1 font-mono text-[11px] text-zinc-600 hover:border-emerald-500 hover:text-emerald-600 dark:border-white/10 dark:text-zinc-400 dark:hover:text-emerald-400"
                        >
                          Animate Step {s.stepNumber} ↑
                        </button>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {s.explanation}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-200/70 pt-3 font-mono text-[11px] dark:border-white/[0.06]">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          Takeaway:
                        </span>
                        <span className="text-zinc-600 dark:text-zinc-300">
                          {s.takeaway}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 2. Production Engineering Deep Dive */}
              {lesson.deepDive.map((sec) => (
                <section key={sec.id} id={sec.id} className="space-y-4">
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="text-[15.5px] leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.bulletPoints && (
                    <ul className="space-y-3 pt-1">
                      {sec.bulletPoints.map((bp) => (
                        <li
                          key={bp.title}
                          className="rounded-xl border border-zinc-200/80 bg-white p-4 dark:border-white/[0.08] dark:bg-zinc-900/40"
                        >
                          <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
                            {bp.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                            {bp.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.codeSnippet && (
                    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-zinc-100 dark:border-white/[0.1]">
                      <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900 px-4 py-2 font-mono text-[11px] text-zinc-400">
                        <span>{sec.codeSnippet.title}</span>
                        <span className="uppercase">{sec.codeSnippet.language}</span>
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
                        <code>{sec.codeSnippet.code}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}

              {/* 3. Back-of-the-Envelope Capacity Math */}
              <section
                id="capacity-math"
                className="space-y-4 rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-white/[0.09] dark:bg-zinc-900/40"
              >
                <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  <span>Back-of-the-Envelope Capacity Estimation</span>
                </div>
                <h2 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
                  {lesson.capacityMath.heading}
                </h2>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {lesson.capacityMath.scenario}
                </p>

                <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-white/[0.07] dark:bg-zinc-950/60">
                  <h3 className="font-mono text-[11px] font-bold tracking-wider text-zinc-500 uppercase">
                    Baseline Assumptions
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
                    {lesson.capacityMath.assumptions.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>

                <div className="divide-y divide-zinc-200/80 overflow-hidden rounded-xl border border-zinc-200/80 dark:divide-white/[0.07] dark:border-white/[0.08]">
                  {lesson.capacityMath.calculations.map((calc) => (
                    <div
                      key={calc.label}
                      className="grid gap-1 bg-white p-3.5 sm:grid-cols-[1.2fr_1.3fr_1fr] sm:items-center sm:gap-4 dark:bg-zinc-900/50"
                    >
                      <div className="text-xs font-semibold text-zinc-950 dark:text-white">
                        {calc.label}
                      </div>
                      <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {calc.formula}
                      </div>
                      <div className="font-mono text-xs font-bold text-emerald-700 sm:text-right dark:text-emerald-400">
                        {calc.result}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-sm leading-relaxed font-medium text-zinc-800 dark:text-zinc-200">
                  {lesson.capacityMath.conclusion}
                </p>
              </section>

              {/* 4. Trade-offs & Comparison Table (Featured Snippet Optimized) */}
              <section id="comparison" className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {lesson.comparison.heading}
                </h2>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {lesson.comparison.summary}
                </p>

                <div className="overflow-x-auto rounded-xl border border-zinc-200/90 bg-white dark:border-white/[0.09] dark:bg-zinc-900/40">
                  <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-zinc-200 bg-zinc-50/90 dark:border-white/[0.08] dark:bg-white/[0.03]">
                        {lesson.comparison.columns.map((col) => (
                          <th
                            key={col}
                            scope="col"
                            className="px-4 py-3 font-mono text-[11px] font-bold tracking-wider text-zinc-600 uppercase dark:text-zinc-300"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200/70 dark:divide-white/[0.06]">
                      {lesson.comparison.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="hover:bg-zinc-50/60 dark:hover:bg-white/[0.02]"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 text-xs leading-relaxed ${
                                cIdx === 0
                                  ? 'font-semibold text-zinc-950 dark:text-white'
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

              {/* 5. Interactive Interview Trade-Off Check */}
              <section id="quiz" className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Interactive Trade-Off Check</span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Test Your System Design Intuition
                </h2>

                <div className="space-y-4">
                  {lesson.quiz.map((q, qIdx) => {
                    const picked = quizAnswers[q.id];
                    const hasAnswered = picked !== undefined;
                    const isCorrect = picked === q.correctIndex;

                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-zinc-200/90 bg-white p-5 dark:border-white/[0.09] dark:bg-zinc-900/40"
                      >
                        <h3 className="text-sm leading-relaxed font-semibold text-zinc-950 dark:text-white">
                          Q{qIdx + 1}. {q.prompt}
                        </h3>

                        <div className="mt-3 space-y-2">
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
                                className={`flex w-full cursor-pointer items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${
                                  showCorrect
                                    ? 'border-emerald-500 bg-emerald-500/10 font-medium text-emerald-900 dark:text-emerald-200'
                                    : showWrong
                                      ? 'border-rose-500 bg-rose-500/10 text-rose-900 dark:text-rose-200'
                                      : 'border-zinc-200/80 bg-zinc-50/50 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100/80 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-300 dark:hover:border-white/20'
                                }`}
                              >
                                <span className="mt-0.5 font-mono text-[11px] font-bold opacity-60">
                                  {String.fromCharCode(65 + optIdx)}.
                                </span>
                                <span className="flex-1">{opt}</span>
                                {showCorrect && (
                                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                                )}
                                {showWrong && (
                                  <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {hasAnswered && (
                          <div className="mt-3 rounded-lg border border-zinc-200/80 bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-700 dark:border-white/[0.08] dark:bg-zinc-950/70 dark:text-zinc-300">
                            <span
                              className={`font-mono font-bold ${
                                isCorrect
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              {isCorrect ? 'Correct! ' : 'Not quite — '}
                            </span>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 6. Interview Cheat Sheet */}
              <section id="cheat-sheet" className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  System Design Interview Cheat Sheet
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.04] p-5">
                    <h3 className="flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      When to Use
                    </h3>
                    <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {lesson.cheatSheet.whenToUse.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.04] p-5">
                    <h3 className="flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-rose-700 uppercase dark:text-rose-400">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                      When to Avoid / Watch Out
                    </h3>
                    <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {lesson.cheatSheet.whenToAvoid.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Key Numbers */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {lesson.cheatSheet.keyNumbers.map((kn) => (
                    <div
                      key={kn.label}
                      className="rounded-xl border border-zinc-200/80 bg-white p-3.5 dark:border-white/[0.08] dark:bg-zinc-900/40"
                    >
                      <div className="font-mono text-[10px] text-zinc-500 uppercase dark:text-zinc-400">
                        {kn.label}
                      </div>
                      <div className="mt-1 font-mono text-sm font-bold text-zinc-950 dark:text-white">
                        {kn.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Common Interview Mistakes */}
                <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-white/[0.08] dark:bg-zinc-900/40">
                  <h3 className="flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-amber-600 uppercase dark:text-amber-400">
                    <Info className="h-4 w-4" aria-hidden="true" />
                    Common Interview Mistakes
                  </h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {lesson.cheatSheet.commonMistakes.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 7. Frequently Asked Questions (1:1 with FAQPage JSON-LD) */}
              <section id="faq" className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Frequently Asked Questions</span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Common Questions About {lesson.title}
                </h2>
                <dl className="space-y-3">
                  {lesson.faqs.map((faq) => (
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

              {/* Previous / Next Lesson Navigation */}
              <nav
                aria-label="Lesson sequence navigation"
                className="grid gap-3 border-t border-zinc-200/80 pt-8 sm:grid-cols-2 dark:border-white/[0.08]"
              >
                {prev ? (
                  <a
                    href={`/hld/${prev.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/hld/${prev.slug}`);
                    }}
                    className="group flex flex-col rounded-xl border border-zinc-200/80 bg-white p-4 transition-colors hover:border-emerald-500/50 dark:border-white/[0.08] dark:bg-zinc-900/40"
                  >
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Previous Lesson
                    </span>
                    <span className="mt-1 text-sm font-bold text-zinc-950 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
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
                    className="group flex flex-col items-end rounded-xl border border-zinc-200/80 bg-white p-4 text-right transition-colors hover:border-emerald-500/50 dark:border-white/[0.08] dark:bg-zinc-900/40"
                  >
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                      Next Lesson
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="mt-1 text-sm font-bold text-zinc-950 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                      {next.title}
                    </span>
                  </a>
                )}
              </nav>
            </div>

            {/* Right Sticky Sidebar: On-This-Page TOC + Related Lessons */}
            <aside className="hidden lg:block">
              <div className="sticky top-20 space-y-6">
                <div className="rounded-xl border border-zinc-200/80 bg-white p-4 dark:border-white/[0.08] dark:bg-zinc-900/40">
                  <div className="font-mono text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                    On This Page
                  </div>
                  <ul className="mt-3 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <li>
                      <a href="#interactive-diagram" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                        Interactive Diagram
                      </a>
                    </li>
                    <li>
                      <a href="#step-walkthrough" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                        Step-by-Step Walkthrough
                      </a>
                    </li>
                    {lesson.deepDive.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="line-clamp-1 hover:text-emerald-600 dark:hover:text-emerald-400"
                        >
                          {sec.heading}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a href="#capacity-math" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                        Capacity Estimation Math
                      </a>
                    </li>
                    <li>
                      <a href="#comparison" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                        Trade-Off Comparison
                      </a>
                    </li>
                    <li>
                      <a href="#quiz" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                        Interview Quiz
                      </a>
                    </li>
                    <li>
                      <a href="#cheat-sheet" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                        Interview Cheat Sheet
                      </a>
                    </li>
                    <li>
                      <a href="#faq" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                        FAQ
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Related Visual Lessons */}
                <div className="rounded-xl border border-zinc-200/80 bg-white p-4 dark:border-white/[0.08] dark:bg-zinc-900/40">
                  <div className="font-mono text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                    Related HLD Lessons
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {related.map((rel) => (
                      <a
                        key={rel.slug}
                        href={`/hld/${rel.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/hld/${rel.slug}`);
                        }}
                        className="block rounded-lg border border-zinc-200/70 p-2.5 transition-colors hover:border-emerald-500/50 dark:border-white/[0.07]"
                      >
                        <div className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                          LESSON {String(rel.lessonNumber).padStart(2, '0')} · {rel.difficulty}
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          {rel.title}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-zinc-200/80 py-8 text-center font-mono text-xs text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400">
        <div className="mx-auto max-w-6xl px-4">
          Visual High-Level Design by{' '}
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
            All HLD Lessons
          </a>
        </div>
      </footer>

      {/* 9:16 Reel Studio Modal */}
      {reelOpen && (
        <ReelStudioModal
          lesson={lesson}
          initialStepIndex={stepIdx}
          initialClean={reelStandaloneConfig.clean}
          initialAutoplay={reelStandaloneConfig.autoplay}
          standalone={reelStandaloneConfig.standalone}
          onClose={() => setReelOpen(false)}
        />
      )}
    </div>
  );
}
