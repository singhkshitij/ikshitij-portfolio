import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

export function Publications() {
  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="mb-16"
    >
      <div className="space-y-6">
        <motion.h2
          id="publications-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-black dark:text-white"
        >
          Publications &amp; Speaking
        </motion.h2>

        <div className="space-y-4">
          {portfolioData.publications.map((pub, idx) => (
            <motion.article
              key={pub.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              onClick={() =>
                window.open(pub.url, '_blank', 'noopener,noreferrer')
              }
              className="cursor-pointer overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex flex-col sm:h-48 sm:flex-row">
                <div className="h-44 w-full shrink-0 sm:h-full sm:w-48">
                  <img
                    src={pub.image}
                    alt={`${pub.title} — Kshitij Singh`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                      {pub.title}
                    </h3>
                    {pub.description && (
                      <p className="mb-2 line-clamp-3 text-sm text-gray-700 sm:text-base dark:text-gray-300">
                        {pub.description}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                      <span>{pub.publisher}</span>
                      <span>{pub.date}</span>
                      {pub.author && <span>by {pub.author}</span>}
                    </div>
                  </div>

                  <div className="mt-3">
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-sm text-blue-600 transition-colors hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      View Publication →
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
