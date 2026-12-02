import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Publications() {
  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="mb-16 md:mb-20"
    >
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
          07 //
        </span>
        <h2
          id="publications-heading"
          className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-white"
        >
          Publications &amp; Speaking
        </h2>
        <div className="h-px flex-1 bg-zinc-200/80 dark:bg-white/[0.07]" />
      </div>

      <div className="space-y-3.5">
        {portfolioData.publications.map((pub, idx) => (
          <motion.article
            key={pub.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            onClick={() => window.open(pub.url, '_blank', 'noopener,noreferrer')}
            className="group cursor-pointer overflow-hidden rounded-xl border border-zinc-200/80 bg-white/80 backdrop-blur-sm transition-colors hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-900/40 dark:hover:border-white/[0.16]"
          >
            <div className="flex flex-col sm:h-44 sm:flex-row">
              <div className="h-44 w-full shrink-0 overflow-hidden border-b border-zinc-200/70 bg-zinc-100 sm:h-full sm:w-48 sm:border-r sm:border-b-0 dark:border-white/[0.07] dark:bg-zinc-950">
                <img
                  src={pub.image}
                  alt={`${pub.title} — Kshitij Singh`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span className="rounded border border-zinc-200/80 bg-zinc-50 px-1.5 py-0.5 text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-300">
                      {pub.publisher}
                    </span>
                    <span>{pub.date}</span>
                    {pub.author && (
                      <>
                        <span className="text-zinc-300 dark:text-zinc-700">·</span>
                        <span>by {pub.author}</span>
                      </>
                    )}
                  </div>

                  <h3 className="mb-1.5 text-base font-semibold tracking-tight text-zinc-950 sm:text-lg dark:text-white">
                    {pub.title}
                  </h3>

                  {pub.description && (
                    <p className="line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {pub.description}
                    </p>
                  )}
                </div>

                <div className="mt-3">
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-700 transition-colors group-hover:text-emerald-600 dark:text-zinc-300 dark:group-hover:text-emerald-400"
                  >
                    <span>View Publication</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
