import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  FileText,
  Github,
  Instagram,
  Languages,
  Linkedin,
  MapPin,
  Twitter,
} from 'lucide-react';
import { portfolioData, type SocialLink } from '../data/portfolio';

const socialIconMap: Record<SocialLink['platform'], typeof Twitter> = {
  Twitter,
  Github,
  Linkedin,
  Instagram,
};

const heroMetrics = [
  { value: '8+ yrs', label: 'Software Engineering' },
  { value: '100K+ rpm', label: 'Backend Scale' },
  { value: '300+', label: 'Interviews & Notes' },
  { value: '9–25', label: 'Engineers Led' },
] as const;

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction to Kshitij Singh"
      className="mb-16 md:mb-20"
    >
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between md:gap-10">
        {/* Left Column */}
        <div className="order-2 flex-1 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 text-center md:text-left"
          >
            {/* Status Telemetry Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/80 px-3 py-1 font-mono text-[11px] tracking-wide text-zinc-600 shadow-2xs backdrop-blur-sm dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>ZEPTO · ENGINEERING MANAGER · AGENTIC SYSTEMS</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="text-[2.25rem] leading-[1.08] font-bold tracking-[-0.035em] text-zinc-950 sm:text-5xl dark:text-white">
                Hi, I&apos;m{' '}
                <span className="animate-gradient bg-gradient-to-r from-zinc-900 via-emerald-600 to-zinc-900 bg-[length:300%_100%] bg-clip-text text-transparent dark:from-white dark:via-emerald-300 dark:to-white">
                  {portfolioData.firstName}
                  <span className="sr-only"> Singh</span>
                </span>{' '}
                <span role="img" aria-label="waving hand" className="inline-block">
                  👋
                </span>
              </h1>

              <p className="font-mono text-sm font-medium text-zinc-500 sm:text-[15px] dark:text-zinc-400">
                {portfolioData.title}
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px] dark:text-zinc-300">
              {portfolioData.bio}
            </p>

            {/* Location & Languages Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-zinc-500 md:justify-start dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200/80 bg-zinc-100/70 px-2.5 py-1 dark:border-white/[0.07] dark:bg-white/[0.03]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                {portfolioData.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200/80 bg-zinc-100/70 px-2.5 py-1 dark:border-white/[0.07] dark:bg-white/[0.03]">
                <Languages className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                {portfolioData.languages.join(', ')}
              </span>
            </div>

            {/* Resume & Visual HLD CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 md:justify-start">
              <a
                href={portfolioData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Kshitij Singh's Resume in a new tab"
                className="group inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-medium text-white shadow-sm transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="/hld/"
                aria-label="Explore Visual High-Level System Design Animated Lessons"
                className="group inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-zinc-200/90 bg-white/85 px-4 text-sm font-medium text-zinc-900 shadow-2xs transition-all hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-zinc-100 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
              >
                <span>Visual HLD Lessons</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Avatar + Socials */}
        <div className="order-1 flex flex-col items-center gap-4 md:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <div
              className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-emerald-500/20 via-transparent to-zinc-400/20 opacity-70 blur-xl dark:from-emerald-400/15 dark:to-white/10"
              aria-hidden="true"
            />
            <span className="relative flex size-32 shrink-0 overflow-hidden rounded-full border border-zinc-200/90 bg-zinc-100 p-1 shadow-lg md:size-40 dark:border-white/[0.12] dark:bg-zinc-900">
              <img
                src={portfolioData.avatar}
                alt="Kshitij Singh — Engineering Manager"
                width={160}
                height={160}
                fetchPriority="high"
                decoding="async"
                className="aspect-square size-full rounded-full object-cover"
              />
            </span>
          </motion.div>

          <div className="flex items-center gap-2">
            {portfolioData.socialLinks.map((social, idx) => {
              const Icon = socialIconMap[social.platform];
              return (
                <motion.a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${social.platform} - @${social.username}`}
                  aria-label={`Kshitij Singh on ${social.platform}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.08 + idx * 0.04 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200/80 bg-white/80 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Precision Telemetry / Impact Bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15 }}
        className="mt-10 grid grid-cols-2 divide-x divide-y divide-zinc-200/80 overflow-hidden rounded-xl border border-zinc-200/80 bg-white/70 backdrop-blur-sm sm:grid-cols-4 sm:divide-y-0 dark:divide-white/[0.07] dark:border-white/[0.08] dark:bg-zinc-900/40"
      >
        {heroMetrics.map((metric) => (
          <div key={metric.label} className="px-4 py-3.5 text-center sm:text-left">
            <div className="font-mono text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl dark:text-white">
              {metric.value}
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {metric.label}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
