import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mb-16 md:mb-20">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
            01 //
          </span>
          <h2
            id="about-heading"
            className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-white"
          >
            About {portfolioData.name}
          </h2>
          <div className="h-px flex-1 bg-zinc-200/80 dark:bg-white/[0.07]" />
        </div>

        <div className="rounded-xl border border-zinc-200/80 bg-white/75 p-5 leading-relaxed text-zinc-600 backdrop-blur-sm sm:p-6 sm:text-[16px] dark:border-white/[0.08] dark:bg-zinc-900/40 dark:text-zinc-300">
          <p>{portfolioData.summary}</p>
        </div>
      </motion.div>
    </section>
  );
}
