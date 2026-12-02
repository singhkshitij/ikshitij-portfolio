import { motion } from 'framer-motion';
import {
  Download,
  FileText,
  Github,
  Instagram,
  Languages,
  Linkedin,
  MapPin,
  Twitter,
} from 'lucide-react';
import { portfolioData, type SocialLink } from '../data/portfolio';

const socialIconMap: Record<SocialLink['platform'], typeof Twitter> = {
  Twitter,
  Github,
  Linkedin,
  Instagram,
};

interface HeroProps {
  onOpenResume?: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  return (
    <section id="hero" aria-label="Introduction to Kshitij Singh" className="mb-14 md:mb-16">
      <div className="flex flex-col items-center gap-6 sm:gap-8 md:flex-row md:items-start md:justify-between">
        {/* Left Column */}
        <div className="order-2 flex-1 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 text-center md:text-left"
          >
            <h1 className="text-[2.15rem] leading-tight font-bold tracking-tight text-black sm:text-4xl md:text-5xl dark:text-white">
              Hi, I&apos;m{' '}
              <span className="animate-gradient bg-gradient-to-r from-[#ffaa40] via-[#9c40ff] to-[#ffaa40] bg-[length:300%_100%] bg-clip-text font-bold text-transparent">
                {portfolioData.firstName}
                <span className="sr-only"> Singh</span>
              </span>{' '}
              <span role="img" aria-label="waving hand">
                👋
              </span>
            </h1>

            <div className="space-y-2.5">
              <p className="text-lg font-semibold text-gray-900 sm:text-xl dark:text-gray-100">
                {portfolioData.title}
              </p>

              <p className="text-base leading-relaxed text-gray-700 sm:text-lg dark:text-gray-300">
                {portfolioData.bio}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-gray-600 sm:text-base md:justify-start dark:text-gray-400">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {portfolioData.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {portfolioData.languages.join(', ')}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <a
                  href={portfolioData.resumeUrl}
                  onClick={(e) => {
                    if (onOpenResume) {
                      e.preventDefault();
                      onOpenResume();
                    }
                  }}
                  aria-label="View Kshitij Singh's Resume"
                  className="group relative flex cursor-pointer items-center overflow-hidden rounded-md bg-gray-100 px-6 py-3 font-medium transition-all dark:bg-gray-800"
                >
                  <span className="absolute top-0 right-0 inline-block h-4 w-4 rounded bg-gray-300 transition-all duration-500 ease-in-out group-hover:-mt-4 group-hover:-mr-4 dark:bg-gray-700">
                    <span className="absolute top-0 right-0 h-5 w-5 translate-x-1/2 -translate-y-1/2 rotate-45 bg-gray-50 dark:bg-gray-900" />
                  </span>
                  <span className="absolute bottom-0 left-0 inline-block h-4 w-4 rotate-180 rounded bg-gray-300 transition-all duration-500 ease-in-out group-hover:-mb-4 group-hover:-ml-4 dark:bg-gray-700">
                    <span className="absolute top-0 right-0 h-5 w-5 translate-x-1/2 -translate-y-1/2 rotate-45 bg-gray-50 dark:bg-gray-900" />
                  </span>
                  <span className="absolute bottom-0 left-0 h-full w-full -translate-x-full rounded-md bg-gray-200 transition-all delay-200 duration-500 ease-in-out group-hover:translate-x-0 dark:bg-gray-700" />
                  <span className="relative w-full text-left text-gray-900 transition-colors duration-200 ease-in-out group-hover:text-gray-900 dark:text-gray-100 dark:group-hover:text-gray-100">
                    <span className="flex items-center gap-2">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      View Resume
                    </span>
                  </span>
                </a>

                <a
                  href={portfolioData.staticResumeUrl}
                  download="Kshitij_Singh_Resume.pdf"
                  aria-label="Download Kshitij Singh's Resume PDF"
                  className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-5 py-3 font-medium text-gray-800 shadow-xs transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="order-1 flex flex-col items-center gap-4 md:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.4 }}
            className="relative cursor-pointer"
          >
            <span className="relative flex size-32 shrink-0 overflow-hidden rounded-full ring-2 ring-gray-100 md:size-40 dark:ring-gray-800/80">
              <img
                src={portfolioData.avatar}
                alt="Kshitij Singh — Engineering Manager"
                width={160}
                height={160}
                fetchPriority="high"
                decoding="async"
                className="aspect-square size-full object-cover"
              />
            </span>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3">
            {portfolioData.socialLinks.map((social, idx) => {
              const Icon = socialIconMap[social.platform];
              return (
                <motion.a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${social.platform} - @${social.username}`}
                  aria-label={`Kshitij Singh on ${social.platform}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + idx * 0.05 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.94 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-900 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
