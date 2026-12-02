import { motion } from 'framer-motion';
import { Award, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="mb-16 md:mb-20"
    >
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
          06 //
        </span>
        <h2
          id="certifications-heading"
          className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-white"
        >
          Certifications
        </h2>
        <div className="h-px flex-1 bg-zinc-200/80 dark:bg-white/[0.07]" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {portfolioData.certifications.map((cert, idx) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/80 bg-white/80 p-5 backdrop-blur-sm transition-colors hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-900/40 dark:hover:border-white/[0.16]"
          >
            <div>
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {cert.name}
                </h3>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/[0.08] text-emerald-600 dark:text-emerald-400">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <p className="mb-4 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                {cert.issuer}
              </p>
            </div>

            <div className="space-y-1 border-t border-zinc-200/70 pt-3 font-mono text-[11px] dark:border-white/[0.07]">
              <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{cert.issueDate}</span>
              </div>
              {cert.expiryDate && (
                <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                  <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{cert.expiryDate}</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
