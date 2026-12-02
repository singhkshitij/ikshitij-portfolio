import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { portfolioData, type ExperienceItem } from '../data/portfolio';

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="relative flex items-start gap-3 sm:gap-4"
    >
      {/* Date Pill Column */}
      <div className="flex w-[4.5rem] shrink-0 flex-col items-center justify-start pt-1.5 sm:w-20 sm:pt-2 md:w-28">
        <time className="flex flex-col items-center rounded-xl bg-gray-50/80 px-2.5 py-2 text-center shadow-sm sm:px-4 sm:py-3 dark:bg-gray-900/80">
          <span className="text-[11px] font-semibold tracking-wide text-blue-600 uppercase sm:text-xs dark:text-blue-400">
            {item.startMonth}
          </span>
          <span className="text-2xl leading-tight font-bold text-gray-900 sm:text-3xl dark:text-white">
            {item.startDay}
          </span>
          <span className="text-[11px] text-gray-500 sm:text-xs dark:text-gray-400">
            {item.startYear}
          </span>
        </time>

        <div className="mt-2 text-center">
          {item.isCurrent ? (
            <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
              {item.endLabel}
            </span>
          ) : (
            <span className="text-[10px] text-gray-500 sm:text-[11px] dark:text-gray-400">
              {item.endLabel}
            </span>
          )}
        </div>
      </div>

      {/* Role Detail Card */}
      <div className="w-full min-w-0 flex-1">
        <div className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-lg sm:p-5 dark:border-gray-800 dark:bg-gray-900/80">
          <div className="relative mb-3">
            <h3 className="text-base font-bold text-gray-900 md:text-lg dark:text-white">
              {item.title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                {item.company}
              </span>
              <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {item.location}
              </span>
            </div>
            <span className="mt-2 inline-flex w-fit items-center justify-center rounded-md border border-transparent bg-gray-100 px-2 py-0.5 text-xs font-normal text-gray-600 dark:bg-gray-800 dark:text-gray-300">
              {item.type}
            </span>
          </div>

          <p
            className={`relative text-sm leading-relaxed text-gray-600 dark:text-gray-300 ${
              expanded ? '' : 'line-clamp-3'
            }`}
          >
            {item.description}
          </p>

          <AnimatePresence initial={false}>
            {expanded && (item.highlights.length > 0 || item.skills.length > 0) && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                {item.highlights.length > 0 && (
                  <div className="mt-4 border-t border-gray-100 pt-4 dark:border-gray-800">
                    <h4 className="mb-2 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.skills.length > 0 && (
                  <div className="mt-4 border-t border-gray-100 pt-4 dark:border-gray-800">
                    <h4 className="mb-2 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                      Technologies &amp; Skills
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex w-fit items-center justify-center rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 text-xs font-normal text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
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
            className="mt-3 inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            {expanded ? 'Show Less' : 'Show More'}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                expanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function WorkExperience() {
  return (
    <section id="work" aria-labelledby="work-heading" className="mb-16">
      <div className="space-y-6">
        <motion.h2
          id="work-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-black dark:text-white"
        >
          Work Experience
        </motion.h2>

        <div className="w-full">
          <div className="relative w-full pt-4">
            <div className="relative space-y-8 md:space-y-12">
              {portfolioData.experience.map((item, idx) => (
                <ExperienceCard
                  key={`${item.company}-${item.title}-${item.startYear}`}
                  item={item}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
