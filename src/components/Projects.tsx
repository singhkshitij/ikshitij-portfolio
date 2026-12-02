import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { GlowingEffect } from './GlowingEffect';

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [showAllTags, setShowAllTags] = useState(false);

  const visibleTags = showAllTags
    ? project.techStack
    : project.techStack.slice(0, 3);
  const hiddenCount = project.techStack.length - visibleTags.length;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="min-h-[20rem] w-full"
    >
      <div className="relative h-full rounded-2xl border border-gray-200 bg-white p-3 transition-all hover:border-gray-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900 dark:hover:border-gray-600">
        <GlowingEffect spread={24} proximity={64} borderWidth={1} />

        <div className="relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-xl p-3 sm:p-4">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="relative h-40 w-full overflow-hidden rounded-lg sm:h-36 md:h-32">
              <img
                src={project.image}
                alt={`${project.imageAlt} — project by Kshitij Singh`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex-1 space-y-3">
              <div>
                <h3 className="pt-0.5 font-sans text-xl/[1.375rem] font-semibold text-balance text-black md:text-2xl/[1.875rem] dark:text-white">
                  {project.title}
                </h3>
                <span className="text-xs text-gray-500 dark:text-neutral-500">
                  {project.dateRange}
                </span>
              </div>

              <p className="line-clamp-3 font-sans text-sm/[1.125rem] text-black md:text-base/[1.375rem] dark:text-neutral-400">
                {project.description}
              </p>

              {project.techStack.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {visibleTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex w-fit shrink-0 items-center justify-center rounded-md border border-transparent bg-gray-100 px-2 py-0.5 text-xs font-medium whitespace-nowrap text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {hiddenCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowAllTags(true)}
                      title={`Show ${hiddenCount} more technologies`}
                      className="inline-flex w-fit shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent bg-gray-100 px-2 py-0.5 text-xs font-medium whitespace-nowrap text-gray-700 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      +{hiddenCount}
                    </button>
                  )}
                </div>
              )}
            </div>

            {(project.liveUrl || project.codeUrl) && (
              <div className="mt-2 flex items-center gap-2 pt-1">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-md border border-gray-200 bg-white px-3 text-sm font-medium text-gray-900 shadow-xs transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live
                  </a>
                )}
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-md border border-gray-200 bg-white px-3 text-sm font-medium text-gray-900 shadow-xs transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    Code
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="mb-16">
      <div className="space-y-6">
        <motion.h2
          id="projects-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-black dark:text-white"
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {portfolioData.projects.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
