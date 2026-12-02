import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Download,
  Eye,
  EyeOff,
  Film,
  Moon,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  SkipBack,
  SkipForward,
  Sun,
  Video,
  X,
} from 'lucide-react';
import type { HldLesson } from '../types';
import { HldDiagramSvg } from './HldDiagramSvg';

interface ReelStudioModalProps {
  lesson: HldLesson;
  initialStepIndex?: number;
  initialClean?: boolean;
  initialAutoplay?: boolean;
  standalone?: boolean;
  onClose: () => void;
}

const ACCENT_MAP = {
  emerald: {
    bar: 'bg-emerald-500',
    pill: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    pillLight: 'bg-emerald-500/12 text-emerald-700 border-emerald-500/30',
  },
  blue: {
    bar: 'bg-blue-500',
    pill: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    pillLight: 'bg-blue-500/12 text-blue-700 border-blue-500/30',
  },
  amber: {
    bar: 'bg-amber-500',
    pill: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    pillLight: 'bg-amber-500/12 text-amber-700 border-amber-500/30',
  },
  rose: {
    bar: 'bg-rose-500',
    pill: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    pillLight: 'bg-rose-500/12 text-rose-700 border-rose-500/30',
  },
} as const;

export function ReelStudioModal({
  lesson,
  initialStepIndex = 0,
  initialClean = false,
  initialAutoplay = true,
  standalone = false,
  onClose,
}: ReelStudioModalProps) {
  const [stepIdx, setStepIdx] = useState(initialStepIndex);
  const [isPlaying, setIsPlaying] = useState(initialAutoplay);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [studioTheme, setStudioTheme] = useState<'dark' | 'light'>('dark');
  const [showSafeZone, setShowSafeZone] = useState(false);
  const [cleanMode, setCleanMode] = useState(initialClean);
  const [isRecording, setIsRecording] = useState(false);
  const [recordError, setRecordError] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);

  const step = lesson.steps[stepIdx] ?? lesson.steps[0];
  const stepDurationMs = ((step.reelDurationSec || 4.5) * 1000) / speed;
  const accent = ACCENT_MAP[lesson.reel.accent];
  const totalSec = Math.round(
    lesson.steps.reduce((acc, s) => acc + (s.reelDurationSec || 4.5), 0) / speed
  );

  // Smooth step auto-advance timer for Reel playback
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let startTime = performance.now() - (progress / 100) * stepDurationMs;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, (elapsed / stepDurationMs) * 100);
      setProgress(pct);

      if (elapsed >= stepDurationMs) {
        if (stepIdx < lesson.steps.length - 1) {
          setStepIdx((prev) => prev + 1);
          setProgress(0);
          return;
        } else {
          setIsPlaying(false);
          setProgress(100);
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, stepIdx, stepDurationMs, lesson.steps.length]);

  const restartReel = useCallback(() => {
    setStepIdx(0);
    setProgress(0);
    setIsPlaying(true);
  }, []);

  const goToStep = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(lesson.steps.length - 1, idx));
      setStepIdx(clamped);
      setProgress(0);
    },
    [lesson.steps.length]
  );

  // Keyboard shortcuts inside Reel Studio
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (cleanMode) {
          setCleanMode(false);
        } else if (!standalone) {
          onClose();
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToStep(stepIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToStep(stepIdx - 1);
      } else if (e.key.toLowerCase() === 'r') {
        restartReel();
      } else if (e.key.toLowerCase() === 'c') {
        setCleanMode((c) => !c);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cleanMode, goToStep, onClose, restartReel, standalone, stepIdx]);

  const downloadSvgFrame = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${lesson.slug}-step-${step.stepNumber}-reel.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const toggleTabRecording = async () => {
    setRecordError(null);
    if (isRecording && recorderRef.current) {
      recorderRef.current.stop();
      setIsRecording(false);
      return;
    }
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getDisplayMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setRecordError('Browser recording requires Chrome/Edge/Firefox desktop. Use Clean Mode + OBS.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: 30 },
        audio: false,
      });

      const chunks: BlobPart[] = [];
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      const recorder = new MediaRecorder(stream, { mimeType });
      recorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${lesson.slug}-reel-9x16.webm`;
        a.click();
        URL.revokeObjectURL(url);
        setIsRecording(false);
        setCleanMode(false);
      };

      setCleanMode(true);
      restartReel();
      recorder.start();
      setIsRecording(true);
    } catch {
      setRecordError('Recording cancelled. You can also press C for Clean Capture Mode.');
    }
  };

  const isDark = studioTheme === 'dark';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`9:16 Reel Studio for ${lesson.title}`}
      className="fixed inset-0 z-[7000] flex flex-col items-center justify-center bg-zinc-950/95 p-3 backdrop-blur-md sm:p-6"
    >
      {/* Top Studio Toolbar (hidden in Clean Capture Mode) */}
      {!cleanMode && (
        <div className="mb-3 flex w-full max-w-4xl flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-zinc-900/90 px-3.5 py-2 text-xs text-zinc-200">
          <div className="flex items-center gap-2">
            <Film className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span className="font-mono font-semibold text-white">
              REEL STUDIO · 9:16
            </span>
            <span className="hidden rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300 sm:inline">
              ~{totalSec}s · {lesson.steps.length} scenes
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setStudioTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 font-mono text-[11px] hover:bg-white/10"
              title="Toggle Studio Theme"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSafeZone((s) => !s)}
              className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border px-2 font-mono text-[11px] ${
                showSafeZone
                  ? 'border-rose-500/50 bg-rose-500/20 text-rose-200'
                  : 'border-white/10 bg-white/5 hover:bg-white/10'
              }`}
              title="Toggle Instagram Reels / YouTube Shorts Safe Zones"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Safe Zone</span>
            </button>

            <button
              type="button"
              onClick={downloadSvgFrame}
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 font-mono text-[11px] hover:bg-white/10"
              title="Download current diagram frame as SVG"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">SVG</span>
            </button>

            <button
              type="button"
              onClick={toggleTabRecording}
              className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border px-2 font-mono text-[11px] ${
                isRecording
                  ? 'border-rose-500 bg-rose-600 text-white'
                  : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
              }`}
              title="Record 9:16 Reel video (.webm)"
            >
              <Video className="h-3.5 w-3.5" />
              <span>{isRecording ? 'Stop Rec' : 'Record WebM'}</span>
            </button>

            <button
              type="button"
              onClick={() => setCleanMode(true)}
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 font-mono text-[11px] hover:bg-white/10"
              title="Hide controls for OBS / Screen Record (Shortcut: C)"
            >
              <EyeOff className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Clean (C)</span>
            </button>

            {!standalone && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Reel Studio"
                className="ml-1 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-white/10 bg-white/5 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {recordError && !cleanMode && (
        <div className="mb-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 font-mono text-[11px] text-amber-200">
          {recordError}
        </div>
      )}

      {/* 9:16 Vertical Reel Stage */}
      <div
        className={`relative flex aspect-[9/16] max-h-[82vh] w-auto flex-col justify-between overflow-hidden rounded-[26px] border shadow-[0_24px_80px_rgba(0,0,0,0.7)] ${
          isDark
            ? 'border-white/15 bg-[#09090d] text-white'
            : 'border-zinc-300 bg-[#f8fafc] text-zinc-950'
        }`}
        style={{ height: cleanMode ? '92vh' : '78vh' }}
      >
        {/* Top Stories/Reels Segmented Progress Bar */}
        <div className="z-20 px-4 pt-3.5">
          <div className="flex gap-1.5">
            {lesson.steps.map((s, idx) => {
              const fillPct =
                idx < stepIdx ? 100 : idx === stepIdx ? progress : 0;
              return (
                <div
                  key={s.id}
                  className={`h-1 flex-1 overflow-hidden rounded-full ${
                    isDark ? 'bg-white/15' : 'bg-zinc-900/15'
                  }`}
                >
                  <div
                    className={`h-full rounded-full transition-[width] duration-75 ${accent.bar}`}
                    style={{ width: `${fillPct}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* Hook Header */}
          <div className="mt-3 text-center">
            <span
              className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-bold tracking-wider uppercase ${
                isDark ? accent.pill : accent.pillLight
              }`}
            >
              {lesson.reel.tag} · STEP {step.stepNumber}/{lesson.steps.length}
            </span>
            <h2 className="mt-1.5 text-[17px] leading-tight font-bold tracking-tight sm:text-[19px]">
              {lesson.reel.hook}
            </h2>
          </div>
        </div>

        {/* Vertical 9:16 Animated Pictorial Diagram */}
        <div className="relative mx-2.5 my-1.5 flex-1 overflow-hidden">
          <HldDiagramSvg
            lesson={lesson}
            step={step}
            mode="reel"
            theme={studioTheme}
            isPlaying={isPlaying}
            speed={speed}
            svgRefExternal={svgRef}
          />
        </div>

        {/* Bottom Telemetry + Caption Card (Positioned above IG/YT bottom safe area) */}
        <div className="z-20 space-y-2 px-3.5 pb-4">
          {/* Compact 2-Metric Strip */}
          <div className="grid grid-cols-2 gap-1.5">
            {step.metrics.slice(0, 2).map((m) => (
              <div
                key={m.label}
                className={`rounded-lg border px-2.5 py-1.5 ${
                  isDark
                    ? 'border-white/10 bg-white/[0.04]'
                    : 'border-zinc-200 bg-white'
                }`}
              >
                <div
                  className={`font-mono text-[8.5px] tracking-wider uppercase ${
                    isDark ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  {m.label}
                </div>
                <div className="flex items-baseline justify-between gap-1">
                  <span className="font-mono text-xs font-bold">{m.value}</span>
                  {m.delta && (
                    <span
                      className={`font-mono text-[9px] font-semibold ${
                        m.trend === 'good'
                          ? 'text-emerald-500'
                          : m.trend === 'bad'
                            ? 'text-rose-500'
                            : m.trend === 'warn'
                              ? 'text-amber-500'
                              : 'text-zinc-400'
                      }`}
                    >
                      {m.delta}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Punchy Reel Narration Subtitle */}
          <div
            className={`rounded-xl border px-3 py-2.5 text-center ${
              isDark
                ? 'border-white/12 bg-zinc-900/95 text-zinc-100'
                : 'border-zinc-200 bg-white text-zinc-900 shadow-xs'
            }`}
          >
            <p className="text-[13px] leading-snug font-semibold">
              {step.reelCaption}
            </p>
            {stepIdx === lesson.steps.length - 1 && (
              <p className="mt-1 font-mono text-[10px] font-medium text-emerald-500">
                {lesson.reel.cta}
              </p>
            )}
          </div>

          {/* Subtle Watermark */}
          <div className="flex items-center justify-between px-1 font-mono text-[9.5px] opacity-55">
            <span>ikshitij.com/hld</span>
            <span>@codingkshitij</span>
          </div>
        </div>

        {/* Optional Instagram Reels / YouTube Shorts Safe-Zone Overlay */}
        {showSafeZone && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30"
          >
            {/* Right side Like/Comment/Share buttons zone */}
            <div className="absolute right-0 bottom-20 h-56 w-14 border-y border-l border-dashed border-rose-500/80 bg-rose-500/15">
              <span className="block rotate-90 pt-6 font-mono text-[8px] font-bold text-rose-300">
                IG/YT BUTTONS
              </span>
            </div>
            {/* Bottom caption safe zone */}
            <div className="absolute inset-x-0 bottom-0 flex h-20 items-center justify-center border-t border-dashed border-rose-500/80 bg-rose-500/15">
              <span className="font-mono text-[9px] font-bold text-rose-300">
                CAPTION / AUDIO SAFE MARGIN
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Playback Controls */}
      {!cleanMode ? (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-white/10 bg-zinc-900/90 px-4 py-2 text-zinc-200">
          <button
            type="button"
            onClick={restartReel}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg hover:bg-white/10"
            title="Restart Reel (R)"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => goToStep(stepIdx - 1)}
            disabled={stepIdx === 0}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg hover:bg-white/10 disabled:opacity-30"
            title="Previous Step (←)"
          >
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (!isPlaying && stepIdx === lesson.steps.length - 1 && progress >= 99) {
                restartReel();
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 font-mono text-xs font-bold text-zinc-950 hover:bg-emerald-400"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play Reel'}</span>
          </button>
          <button
            type="button"
            onClick={() => goToStep(stepIdx + 1)}
            disabled={stepIdx === lesson.steps.length - 1}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg hover:bg-white/10 disabled:opacity-30"
            title="Next Step (→)"
          >
            <SkipForward className="h-4 w-4" />
          </button>

          <div className="ml-2 flex items-center gap-1 border-l border-white/10 pl-3 font-mono text-[11px]">
            {[0.75, 1, 1.25].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={`cursor-pointer rounded px-1.5 py-0.5 ${
                  speed === s
                    ? 'bg-white text-zinc-950 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setCleanMode(false)}
          className="fixed right-4 bottom-4 z-50 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-zinc-900/75 px-3 py-1.5 font-mono text-[11px] text-zinc-300 opacity-35 transition-opacity hover:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Show Controls (C)</span>
        </button>
      )}
    </div>
  );
}
