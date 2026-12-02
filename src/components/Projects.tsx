import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="w-full"
    >
      <div className="group relative h-full rounded-xl border border-zinc-200/80 bg-white/80 p-1.5 backdrop-blur-sm transition-colors hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-900/40 dark:hover:border-white/[0.16]">
        <GlowingEffect spread={28} proximity={64} borderWidth={1} />

        <div className="relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-[10px] p-3 sm:p-3.5">
          <div className="flex flex-1 flex-col gap-3.5">
            {/* Thumbnail with subtle hairline frame */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-zinc-200/80 bg-zinc-100 dark:border-white/[0.08] dark:bg-zinc-950">
              <img
                src={project.image}
                alt={`${project.imageAlt} — project by Kshitij Singh`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {project.title}
                </h3>
                <span className="shrink-0 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                  {project.dateRange}
                </span>
              </div>

              <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>

              {project.techStack.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {visibleTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {hiddenCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowAllTags(true)}
                      title={`Show ${hiddenCount} more technologies`}
                      className="inline-flex cursor-pointer items-center rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 transition-colors hover:bg-zinc-100 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.08]"
                    >
                      +{hiddenCount}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {(project.liveUrl || project.codeUrl) && (
            <div className="flex items-center gap-2 border-t border-zinc-200/70 pt-3 dark:border-white/[0.07]">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8.5 flex-1 items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/[0.07]"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              )}
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8.5 flex-1 items-center justify-center gap-1.5 rounded-lg border border-zinc-200/90 bg-white px-3 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/[0.07]"
                >
                  <Github className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  <span>Code</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mb-16 md:mb-20"
    >
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
          03 //
        </span>
        <h2
          id="projects-heading"
          className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-white"
        >
          Projects
        </h2>
        <div className="h-px flex-1 bg-zinc-200/80 dark:bg-white/[0.07]" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {portfolioData.projects.map((project, idx) => (
          <ProjectCard key={project.title} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}
