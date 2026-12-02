import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
} from 'lucide-react';
import { annotate } from 'rough-notation';
import { portfolioData, type SocialLink } from '../data/portfolio';

const socialIconMap: Record<SocialLink['platform'], typeof Twitter> = {
  Twitter,
  Github,
  Linkedin,
  Instagram,
};

export function ContactFooter() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const underlineRef = useRef<HTMLButtonElement>(null);

  const openEmailClient = () => {
    const address = `${portfolioData.emailUser}@${portfolioData.emailDomain}`;
    window.location.href = `mailto:${address}`;
  };

  useEffect(() => {
    const container = ctaRef.current;
    const highlightEl = highlightRef.current;
    const underlineEl = underlineRef.current;
    if (!container || !highlightEl || !underlineEl) return;

    const a1 = annotate(highlightEl, {
      type: 'highlight',
      color: '#c4c4c4',
      multiline: true,
      iterations: 2,
      animationDuration: 600,
    });

    const a2 = annotate(underlineEl, {
      type: 'underline',
      color: '#3B82F6',
      strokeWidth: 1.5,
      iterations: 2,
      animationDuration: 600,
    });

    let shown = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !shown) {
          shown = true;
          a1.show();
          window.setTimeout(() => a2.show(), 250);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      a1.remove();
      a2.remove();
    };
  }, []);

  const col1Socials = portfolioData.socialLinks.slice(0, 2);
  const col2Socials = portfolioData.socialLinks.slice(2, 4);

  return (
    <div className="relative">
      {/* Overlapping Contact CTA Banner */}
      <div className="relative z-10 py-8 sm:py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <motion.div
            ref={ctaRef}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="flex translate-y-1/2 flex-col items-center justify-center gap-5 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-xl sm:gap-6 sm:p-8 md:flex-row md:gap-8 md:p-10 dark:border-gray-800 dark:bg-gray-900"
          >
            <p className="text-base font-medium text-gray-800 sm:text-lg md:text-xl dark:text-gray-200">
              Ready to collaborate? Let&apos;s{' '}
              <span
                ref={highlightRef}
                className="inline-block px-1 text-gray-900 dark:text-gray-100"
              >
                get in touch
              </span>{' '}
              at{' '}
              <button
                ref={underlineRef}
                type="button"
                onClick={openEmailClient}
                aria-label="Send email to Kshitij Singh"
                className="inline-block cursor-pointer break-all font-medium text-gray-900 transition-colors hover:text-blue-600 sm:break-normal dark:text-gray-100 dark:hover:text-blue-400"
              >
                {portfolioData.emailDisplay}
              </button>
            </p>

            <div className="flex w-full shrink-0 flex-col items-stretch gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={openEmailClient}
                className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-blue-600 px-4 text-sm font-medium text-white shadow-xs transition-colors hover:bg-blue-700"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </button>
              <a
                href={portfolioData.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-gray-200 bg-white px-4 text-sm font-medium text-gray-900 shadow-xs transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                Website
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50/50 pt-36 pb-24 sm:pt-32 sm:pb-12 md:pt-24 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {/* Column 1 */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Follow Me
              </h3>
              <div className="space-y-3">
                {col1Socials.map((social) => {
                  const Icon = socialIconMap[social.platform];
                  return (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 text-gray-600 shadow-sm transition-all hover:bg-gray-100 hover:text-gray-900 hover:shadow-md dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <div className="flex min-w-0 flex-col">
                          <span className="text-sm font-medium capitalize">
                            {social.platform}
                          </span>
                          <span className="truncate text-xs text-gray-500 dark:text-gray-400">
                            @{social.username}
                          </span>
                        </div>
                      </div>
                      <ExternalLink
                        className="h-3 w-3 shrink-0 opacity-50"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-4">
              <h3
                className="hidden text-lg font-semibold text-gray-900 md:block dark:text-white"
                aria-hidden="true"
              >
                &nbsp;
              </h3>
              <div className="space-y-3">
                {col2Socials.map((social) => {
                  const Icon = socialIconMap[social.platform];
                  return (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 text-gray-600 shadow-sm transition-all hover:bg-gray-100 hover:text-gray-900 hover:shadow-md dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <div className="flex min-w-0 flex-col">
                          <span className="text-sm font-medium capitalize">
                            {social.platform}
                          </span>
                          <span className="truncate text-xs text-gray-500 dark:text-gray-400">
                            @{social.username}
                          </span>
                        </div>
                      </div>
                      <ExternalLink
                        className="h-3 w-3 shrink-0 opacity-50"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Column 3 */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Copyright
              </h3>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <p>© {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
