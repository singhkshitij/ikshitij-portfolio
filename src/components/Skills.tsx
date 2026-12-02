import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mb-16 md:mb-20">
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
          04 //
        </span>
        <h2
          id="skills-heading"
          className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-white"
        >
          Skills
        </h2>
        <div className="h-px flex-1 bg-zinc-200/80 dark:bg-white/[0.07]" />
      </div>

      <div className="rounded-xl border border-zinc-200/80 bg-white/75 p-5 backdrop-blur-sm sm:p-6 dark:border-white/[0.08] dark:bg-zinc-900/40">
        <div className="flex flex-wrap gap-2">
          {portfolioData.skills.map((skill, idx) => (
            <motion.span
              key={skill}
              tabIndex={0}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.2, delay: Math.min(idx * 0.02, 0.3) }}
              whileHover={{ y: -1 }}
              className="inline-flex cursor-default items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-zinc-50/90 px-3 py-1.5 font-mono text-xs text-zinc-700 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/[0.05] hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-emerald-400/35 dark:hover:bg-emerald-400/[0.06] dark:hover:text-white"
            >
              <span className="h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600" />
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
