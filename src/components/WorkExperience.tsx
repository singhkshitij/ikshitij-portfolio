import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { portfolioData, type ExperienceItem } from '../data/portfolio';

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="relative pl-6 sm:pl-8"
    >
      {/* Timeline Node */}
      <span
        aria-hidden="true"
        className={`absolute top-6 -left-[5px] flex h-2.5 w-2.5 items-center justify-center rounded-full ring-4 ring-[#fafafa] dark:ring-[#09090b] ${
          item.isCurrent
            ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.75)]'
            : 'bg-zinc-300 dark:bg-zinc-600'
        }`}
      />

      <div className="group rounded-xl border border-zinc-200/80 bg-white/80 p-4.5 backdrop-blur-sm transition-colors hover:border-zinc-300 sm:p-5.5 dark:border-white/[0.08] dark:bg-zinc-900/40 dark:hover:border-white/[0.16]">
        {/* Header Row */}
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-base font-semibold tracking-tight text-zinc-950 sm:text-lg dark:text-white">
              {item.title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
              <span className="font-medium text-zinc-800 dark:text-zinc-200">
                {item.company}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <span className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {item.location}
              </span>
              <span className="rounded border border-zinc-200/80 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 uppercase dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400">
                {item.type}
              </span>
            </div>
          </div>

          <time className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400">
            {item.isCurrent && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            )}
            <span>
              {item.startMonth} {item.startYear} —{' '}
              {item.isCurrent ? 'Present' : item.endLabel.replace(/^to\s+/i, '')}
            </span>
          </time>
        </div>

        {/* Description */}
        <p
          className={`text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 ${
            expanded ? '' : 'line-clamp-3'
          }`}
        >
          {item.description}
        </p>

        {/* Expandable Achievements & Tech */}
        <AnimatePresence initial={false}>
          {expanded && (item.highlights.length > 0 || item.skills.length > 0) && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              {item.highlights.length > 0 && (
                <div className="mt-4 border-t border-zinc-200/70 pt-3.5 dark:border-white/[0.07]">
                  <h4 className="mb-2 font-mono text-[10px] font-medium tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                    Key Achievements
                  </h4>
                  <ul className="space-y-1.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {item.skills.length > 0 && (
                <div className="mt-4 border-t border-zinc-200/70 pt-3.5 dark:border-white/[0.07]">
                  <h4 className="mb-2 font-mono text-[10px] font-medium tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                    Technologies &amp; Skills
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-3 inline-flex cursor-pointer items-center gap-1 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
        >
          <span>{expanded ? 'Show Less' : 'Show More'}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              expanded ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  );
}

export function WorkExperience() {
  return (
    <section id="work" aria-labelledby="work-heading" className="mb-16 md:mb-20">
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
          02 //
        </span>
        <h2
          id="work-heading"
          className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-white"
        >
          Work Experience
        </h2>
        <div className="h-px flex-1 bg-zinc-200/80 dark:bg-white/[0.07]" />
      </div>

      <div className="relative ml-2 border-l border-zinc-200/90 space-y-5 dark:border-white/[0.08]">
        {portfolioData.experience.map((item, idx) => (
          <ExperienceCard
            key={`${item.company}-${item.title}-${item.startYear}`}
            item={item}
            index={idx}
          />
        ))}
      </div>
    </section>
  );
}
