import { motion } from 'framer-motion';
import { Award, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="mb-16"
    >
      <div className="space-y-6">
        <motion.h2
          id="certifications-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-black dark:text-white"
        >
          Certifications
        </motion.h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.certifications.map((cert, idx) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group relative overflow-hidden rounded-xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-6 transition-all duration-300 hover:shadow-lg dark:border-gray-800 dark:from-gray-900 dark:to-gray-800"
            >
              <div className="pr-16">
                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                  {cert.name}
                </h3>
                <p className="mb-3 text-sm font-medium text-blue-600 dark:text-blue-400">
                  {cert.issuer}
                </p>
                <div className="mb-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                    <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{cert.issueDate}</span>
                  </div>
                  {cert.expiryDate && (
                    <div className="flex items-center gap-2 text-xs text-amber-600 dark:text-amber-400">
                      <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{cert.expiryDate}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="absolute top-4 right-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30">
                  <Award
                    className="h-6 w-6 text-yellow-600 dark:text-yellow-400"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
