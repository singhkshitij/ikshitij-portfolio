import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  XCircle,
} from 'lucide-react';
import type { DiagramNode, HldLesson, PacketTone, WorkflowFlowStepItem } from '../types';
import { getModuleById, getSystemDesignCategoryById } from '../modules';
import { getAdjacentLessons } from '../lessons';
import { applyClientSeo, buildHldLessonSeo } from '../seo';
import { HldNavbar } from './HldNavbar';
import { HldDiagramSvg } from './HldDiagramSvg';

const STORAGE_KEY = 'ikshitij_hld_completed_v1';

const FLOW_TONE_DOT: Record<PacketTone, string> = {
  blue: 'bg-blue-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  zinc: 'bg-zinc-500',
};

const FLOW_TONE_TEXT: Record<PacketTone, string> = {
  blue: 'text-blue-600 dark:text-blue-400',
  emerald: 'text-emerald-600 dark:text-emerald-400',
  amber: 'text-amber-600 dark:text-amber-400',
  rose: 'text-rose-600 dark:text-rose-400',
  zinc: 'text-zinc-600 dark:text-zinc-400',
};

interface HldLessonPageProps {
  lesson: HldLesson;
  onNavigate: (path: string) => void;
}

function markSlugCompleted(slug: string): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(parsed) ? parsed : [];
    if (!list.includes(slug)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...list, slug]));
    }
  } catch {
    // ignore storage errors
  }
}

export function HldLessonPage({ lesson, onNavigate }: HldLessonPageProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedNode, setSelectedNode] = useState<DiagramNode | null>(null);
  const [activeFlowId, setActiveFlowId] = useState<string | null>(null);
  const [hoveredFlowItem, setHoveredFlowItem] = useState<WorkflowFlowStepItem | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const isWorkflow = lesson.track === 'system-design-workflow';
  const isWorkflowCanvas = lesson.diagram.layout === 'workflow';
  const mod = getModuleById(lesson.moduleId);
  const sdCategory = getSystemDesignCategoryById(lesson.systemDesignCategory);
  const { prev, next } = getAdjacentLessons(lesson.slug);
  const currentStep = lesson.steps[stepIdx] ?? lesson.steps[0];

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(true);
    setSelectedNode(null);
    setActiveFlowId(null);
    setHoveredFlowItem(null);
    setQuizAnswers({});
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

  // Silently record completion when reaching the final step
  useEffect(() => {
    if (stepIdx === lesson.steps.length - 1) {
      markSlugCompleted(lesson.slug);
    }
  }, [stepIdx, lesson.slug, lesson.steps.length]);

  const goStep = useCallback(
    (idx: number) => {
      setActiveFlowId(null);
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
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goStep, stepIdx]);

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 antialiased dark:bg-[#09090b] dark:text-zinc-100">
      <HldNavbar onNavigate={onNavigate} currentPath={`/hld/${lesson.slug}`} />

      <main className={`mx-auto px-4 py-8 sm:px-6 md:py-12 ${isWorkflowCanvas ? 'max-w-5xl' : 'max-w-4xl'}`}>
        <article>
          {/* Minimal Editorial Header */}
          <header className="mx-auto mb-8 max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <a
                href="/hld/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/hld/');
                }}
                className="hover:text-zinc-950 dark:hover:text-white"
              >
                HLD
              </a>
              {isWorkflow ? (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="font-medium text-blue-600 dark:text-blue-400">
                    System Design Workflows
                  </span>
                  {sdCategory && (
                    <>
                      <span aria-hidden="true">/</span>
                      <span>{sdCategory.shortTitle}</span>
                    </>
                  )}
                </>
              ) : (
                mod && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span>{mod.shortTitle}</span>
                  </>
                )
              )}
              <span aria-hidden="true">·</span>
              <span>{lesson.seo.readingTimeMinutes} min read</span>
            </div>

            <h1 className="text-3xl leading-[1.16] font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl dark:text-white">
              {lesson.title}
            </h1>

            <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
              {lesson.subtitle}
            </p>

            <div className="flex items-center gap-2.5 pt-1 text-sm text-zinc-500 dark:text-zinc-400">
              <img
                src="/assets/kshitij.png"
                alt="Kshitij Singh"
                width={24}
                height={24}
                className="h-6 w-6 rounded-full object-cover"
              />
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="font-medium text-zinc-800 hover:underline dark:text-zinc-200"
              >
                Kshitij Singh
              </a>
              <span aria-hidden="true">·</span>
              <span>Updated {lesson.seo.updatedAt}</span>
            </div>
          </header>

          {/* INTERACTIVE DIAGRAM */}
          <section
            id="interactive-diagram"
            aria-label="Interactive architecture diagram"
            className="mb-12 overflow-hidden rounded-xl border border-zinc-200/90 bg-white dark:border-zinc-800 dark:bg-[#101014]"
          >
            {/* Interactive Flow Path Selector Bar (for Multi-Tier System Design Workflows) */}
            {lesson.workflowFlows && lesson.workflowFlows.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 bg-zinc-50/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/50">
                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Highlight architecture flow">
                  <button
                    type="button"
                    onClick={() => setActiveFlowId(null)}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      activeFlowId === null
                        ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                        : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
                    }`}
                  >
                    Step-by-Step
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveFlowId(activeFlowId === 'all' ? null : 'all')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      activeFlowId === 'all'
                        ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                        : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
                    }`}
                  >
                    All Flows
                  </button>

                  {lesson.workflowFlows.map((flow) => {
                    const isSelected = activeFlowId === flow.id;
                    return (
                      <button
                        key={flow.id}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setActiveFlowId(null);
                          } else {
                            setActiveFlowId(flow.id);
                            if (flow.stepNumbers[0]) {
                              setStepIdx(Math.max(0, flow.stepNumbers[0] - 1));
                            }
                          }
                        }}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                          isSelected
                            ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                            : 'border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-block h-2 w-2 rounded-full ${FLOW_TONE_DOT[flow.tone]}`}
                        />
                        <span>{flow.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Click any node to inspect notes
                </span>
              </div>
            )}

            <figure
              className={`relative w-full p-2 sm:p-3 ${
                isWorkflowCanvas ? 'aspect-[1120/760]' : 'aspect-[960/500]'
              }`}
            >
              <HldDiagramSvg
                lesson={lesson}
                step={currentStep}
                mode="landscape"
                theme={theme}
                isPlaying={isPlaying}
                selectedNodeId={selectedNode?.id ?? null}
                activeFlowId={activeFlowId}
                spotlightNodes={hoveredFlowItem?.highlightNodes}
                spotlightEdges={hoveredFlowItem?.highlightEdges}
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

            {/* Minimal Transport Bar */}
            <div className="flex items-center justify-between gap-4 border-t border-zinc-200/80 px-4 py-2.5 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => goStep(stepIdx - 1)}
                disabled={stepIdx === 0}
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-md px-2.5 text-sm text-zinc-700 hover:bg-zinc-100 disabled:opacity-30 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Prev</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="ml-0.5 h-3.5 w-3.5" />
                  )}
                </button>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {currentStep.stepNumber} / {lesson.steps.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => goStep(stepIdx + 1)}
                disabled={stepIdx === lesson.steps.length - 1}
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-md px-2.5 text-sm font-medium text-zinc-950 hover:bg-zinc-100 disabled:opacity-30 dark:text-white dark:hover:bg-zinc-800"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Active Step Text + Clean Telemetry */}
            <div className="border-t border-zinc-200/80 p-5 sm:p-6 dark:border-zinc-800">
              <div className="max-w-3xl space-y-2.5">
                <h2 className="text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl dark:text-white">
                  {currentStep.title}
                </h2>
                <p className="text-base leading-7 text-zinc-700 dark:text-zinc-300">
                  {currentStep.explanation}
                </p>
                <p className="border-l-2 border-emerald-500 pl-3.5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {currentStep.takeaway}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-zinc-200/80 pt-4 sm:grid-cols-4 dark:border-zinc-800">
                {currentStep.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 font-mono text-[15px] font-semibold text-zinc-950 dark:text-white">
                      {metric.value}
                    </div>
                    {metric.delta && (
                      <div
                        className={`text-xs ${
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

            {/* Node Inspector (appears when user clicks any component in the diagram) */}
            {selectedNode && (
              <div className="border-t border-zinc-200/80 bg-zinc-50/80 px-5 py-4 sm:px-6 dark:border-zinc-800 dark:bg-zinc-900/50">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                      {selectedNode.label}
                      {selectedNode.sublabel && (
                        <span className="ml-2 font-mono text-xs font-normal text-zinc-500 dark:text-zinc-400">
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

                {selectedNode.note && (
                  <p className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-sm leading-relaxed text-amber-950 dark:text-amber-200">
                    <strong className="font-semibold">Architecture note: </strong>
                    {selectedNode.note}
                  </p>
                )}

                <dl className="mt-3 grid gap-4 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">Used in prod</dt>
                    <dd className="mt-0.5 text-zinc-900 dark:text-zinc-100">
                      {selectedNode.inspector.examples.join(', ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">What breaks first</dt>
                    <dd className="mt-0.5 text-zinc-700 dark:text-zinc-300">
                      {selectedNode.inspector.bottleneck}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">How to scale</dt>
                    <dd className="mt-0.5 text-zinc-700 dark:text-zinc-300">
                      {selectedNode.inspector.scalingTip}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            {/* Interactive Numbered Flow Breakdown (hover to spotlight on canvas, click to jump to step) */}
            {lesson.workflowFlows && lesson.workflowFlows.length > 0 && (
              <div className="border-t border-zinc-200/80 bg-zinc-50/40 p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/30">
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-white">
                    Numbered Request Flows
                  </h3>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    Hover any hop to spotlight · Click to animate that step
                  </span>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {lesson.workflowFlows.map((flow) => (
                    <div key={flow.id} className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-zinc-700 uppercase dark:text-zinc-300">
                        <span
                          aria-hidden="true"
                          className={`inline-block h-2 w-2 rounded-full ${FLOW_TONE_DOT[flow.tone]}`}
                        />
                        <span>{flow.label}</span>
                      </div>

                      <ul className="space-y-1">
                        {flow.items.map((item) => {
                          const isCurrent =
                            currentStep.stepNumber === item.stepNumber && activeFlowId === null;
                          return (
                            <li key={`${flow.id}-${item.code}`}>
                              <button
                                type="button"
                                onMouseEnter={() => setHoveredFlowItem(item)}
                                onMouseLeave={() => setHoveredFlowItem(null)}
                                onFocus={() => setHoveredFlowItem(item)}
                                onBlur={() => setHoveredFlowItem(null)}
                                onClick={() => {
                                  setHoveredFlowItem(null);
                                  goStep(item.stepNumber - 1);
                                }}
                                className={`flex w-full cursor-pointer items-baseline gap-2.5 rounded-md px-2 py-1 text-left text-[13.5px] leading-snug transition-colors ${
                                  isCurrent
                                    ? 'bg-zinc-200/70 text-zinc-950 dark:bg-zinc-800/80 dark:text-white'
                                    : 'text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/50 dark:hover:text-white'
                                }`}
                              >
                                <span
                                  className={`w-12 shrink-0 font-mono text-xs font-bold ${FLOW_TONE_TEXT[flow.tone]}`}
                                >
                                  {item.code}
                                </span>
                                <span>{item.summary}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* SINGLE-COLUMN READING FLOW (Clean, zero sidebar clutter) */}
          <div className="mx-auto max-w-3xl space-y-12">
            {/* Compact Collapsible All-Steps Transcript (Indexed by Googlebot, tidy for humans) */}
            <details className="group rounded-xl border border-zinc-200/80 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900/40">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[15px] font-medium text-zinc-900 dark:text-zinc-100">
                <span>Read all {lesson.steps.length} diagram steps as text</span>
                <ChevronDown
                  className="h-4 w-4 text-zinc-400 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <ol className="mt-4 divide-y divide-zinc-200/70 border-t border-zinc-200/70 dark:divide-zinc-800 dark:border-zinc-800">
                {lesson.steps.map((s, idx) => (
                  <li key={s.id} id={s.id} className="py-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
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
                        className="shrink-0 cursor-pointer text-xs text-emerald-600 hover:underline dark:text-emerald-400"
                      >
                        Jump to step ↑
                      </button>
                    </div>
                    <p className="mt-1.5 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
                      {s.explanation}
                    </p>
                  </li>
                ))}
              </ol>
            </details>

            {/* Architecture Flow Infographic (WebP / PNG — Google Images & quick visual reference) */}
            {lesson.infographic && (
              <section id="flow-infographic" className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Architecture Flow Summary
                  </h2>
                  <a
                    href={lesson.infographic.src}
                    download={`${lesson.slug}-infographic.${lesson.infographic.src.endsWith('.png') ? 'png' : 'webp'}`}
                    className="shrink-0 text-sm text-zinc-500 hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-white"
                  >
                    Save image
                  </a>
                </div>
                <figure className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white dark:border-zinc-800">
                  <img
                    src={lesson.infographic.src}
                    alt={lesson.infographic.alt}
                    width={lesson.infographic.width}
                    height={lesson.infographic.height}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                  <figcaption className="border-t border-zinc-200/80 bg-zinc-50/70 px-4 py-3 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
                    {lesson.infographic.caption}
                  </figcaption>
                </figure>
              </section>
            )}

            {/* Deep Dive Sections */}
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
                  <ul className="space-y-3.5 pt-1">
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
                    <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2 text-xs text-zinc-400">
                      <span>{sec.codeSnippet.title}</span>
                      <span className="font-mono uppercase">{sec.codeSnippet.language}</span>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-[13.5px] leading-6 text-zinc-200">
                      <code>{sec.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}

                {sec.infographic && (
                  <figure className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white dark:border-zinc-800">
                    <img
                      src={sec.infographic.src}
                      alt={sec.infographic.alt}
                      width={sec.infographic.width}
                      height={sec.infographic.height}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                    <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-t border-zinc-200/80 bg-zinc-50/70 px-4 py-3 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
                      <span>{sec.infographic.caption}</span>
                      <a
                        href={sec.infographic.src}
                        download={sec.infographic.src.split('/').pop() || `${lesson.slug}-detail.png`}
                        className="shrink-0 text-xs font-medium text-zinc-500 hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-white"
                      >
                        Save image
                      </a>
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}

            {/* Capacity Math */}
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
                    className="grid gap-1 p-4 sm:grid-cols-[1.2fr_1.3fr_1fr] sm:items-center sm:gap-4"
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

            {/* Comparison Table */}
            <section id="comparison" className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {lesson.comparison.heading}
              </h2>
              <p className="text-base leading-7 text-zinc-600 dark:text-zinc-300">
                {lesson.comparison.summary}
              </p>

              <div className="overflow-x-auto rounded-xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900/40">
                <table className="w-full min-w-[600px] border-collapse text-left">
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

            {/* Quick Intuition Check */}
            <section id="quiz" className="space-y-5">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Quick Check
              </h2>

              <div className="space-y-5">
                {lesson.quiz.map((q, qIdx) => {
                  const picked = quizAnswers[q.id];
                  const hasAnswered = picked !== undefined;
                  const isCorrect = picked === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40"
                    >
                      <h3 className="text-base leading-relaxed font-semibold text-zinc-950 dark:text-white">
                        {qIdx + 1}. {q.prompt}
                      </h3>

                      <div className="mt-3.5 space-y-2">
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
                              className={`flex w-full cursor-pointer items-start gap-3 rounded-lg border px-4 py-2.5 text-left text-[15px] leading-relaxed transition-colors ${
                                showCorrect
                                  ? 'border-emerald-500 bg-emerald-500/10 text-zinc-950 dark:text-white'
                                  : showWrong
                                    ? 'border-rose-500 bg-rose-500/10 text-zinc-950 dark:text-white'
                                    : 'border-zinc-200/80 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/50'
                              }`}
                            >
                              <span className="font-mono text-sm text-zinc-400">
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
                        <p className="mt-3.5 border-l-2 border-zinc-300 pl-3.5 text-[15px] leading-relaxed text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                          <strong
                            className={
                              isCorrect
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }
                          >
                            {isCorrect ? 'Right. ' : 'Not quite. '}
                          </strong>
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Failure Handling & Resilience Matrix (for System Design Workflows) */}
            {lesson.failureModes && lesson.failureModes.length > 0 && (
              <section id="failure-handling" className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Failure Handling &amp; Resilience
                </h2>
                <div className="divide-y divide-zinc-200/80 rounded-xl border border-zinc-200/80 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
                  {lesson.failureModes.map((fm) => (
                    <div
                      key={fm.component}
                      className="grid gap-1.5 p-4 sm:grid-cols-[190px_1fr] sm:items-baseline sm:gap-4"
                    >
                      <div className="text-sm font-semibold text-rose-700 dark:text-rose-400">
                        {fm.component}
                      </div>
                      <div className="text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {fm.mitigation}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Cheat Sheet */}
            <section id="cheat-sheet" className="space-y-6">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Cheat Sheet
              </h2>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    When to use it
                  </h3>
                  <ul className="mt-2.5 list-disc space-y-2 pl-5 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
                    {lesson.cheatSheet.whenToUse.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-rose-700 dark:text-rose-400">
                    When to skip it
                  </h3>
                  <ul className="mt-2.5 list-disc space-y-2 pl-5 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
                    {lesson.cheatSheet.whenToAvoid.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-y border-zinc-200/80 py-5 sm:grid-cols-3 dark:border-zinc-800">
                {lesson.cheatSheet.keyNumbers.map((kn) => (
                  <div key={kn.label}>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      {kn.label}
                    </div>
                    <div className="mt-1 font-mono text-[15px] font-semibold text-zinc-950 dark:text-white">
                      {kn.value}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                  Common mistakes
                </h3>
                <ul className="mt-2.5 list-disc space-y-2 pl-5 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
                  {lesson.cheatSheet.commonMistakes.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                FAQ
              </h2>
              <dl className="divide-y divide-zinc-200/80 border-t border-zinc-200/80 dark:divide-zinc-800 dark:border-zinc-800">
                {lesson.faqs.map((faq) => (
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

            {/* Previous / Next Navigation */}
            <nav
              aria-label="Lesson navigation"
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
                    Previous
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
                    Next
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1 text-base font-semibold text-zinc-950 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                    {next.title}
                  </span>
                </a>
              )}
            </nav>
          </div>
        </article>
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
    </div>
  );
}
