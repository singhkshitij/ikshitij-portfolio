import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45 }}
        className="space-y-4"
      >
        <h2
          id="about-heading"
          className="text-2xl font-bold text-black dark:text-white"
        >
          About {portfolioData.name}
        </h2>
        <div className="max-w-full leading-relaxed text-gray-700 dark:text-gray-300">
          <p>{portfolioData.summary}</p>
        </div>
      </motion.div>
    </section>
  );
}
