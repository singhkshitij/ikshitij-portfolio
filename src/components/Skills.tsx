import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mb-16">
      <div className="space-y-6">
        <motion.h2
          id="skills-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-black dark:text-white"
        >
          Skills
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4">
          {portfolioData.skills.map((skill, idx) => (
            <motion.div
              key={skill}
              tabIndex={0}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.025, 0.35) }}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="inline-flex w-fit shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent bg-gray-800 px-3 py-1 text-sm font-medium whitespace-nowrap text-white transition-[color,box-shadow] hover:bg-gray-700">
                {skill}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
