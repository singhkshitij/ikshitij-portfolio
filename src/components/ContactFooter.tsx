import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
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
      color: 'rgba(16, 185, 129, 0.22)',
      multiline: true,
      iterations: 2,
      animationDuration: 550,
    });

    const a2 = annotate(underlineEl, {
      type: 'underline',
      color: '#10b981',
      strokeWidth: 1.5,
      iterations: 2,
      animationDuration: 550,
    });

    let shown = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !shown) {
          shown = true;
          a1.show();
          window.setTimeout(() => a2.show(), 220);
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
      {/* Overlapping Minimalist Contact CTA Banner */}
      <div className="relative z-10 py-6 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <motion.div
            ref={ctaRef}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4 }}
            className="flex translate-y-1/2 flex-col items-center justify-between gap-5 rounded-2xl border border-zinc-200/90 bg-white/95 p-6 text-center shadow-[0_20px_50px_rgb(0,0,0,0.08)] backdrop-blur-xl sm:p-8 md:flex-row md:gap-8 md:text-left dark:border-white/[0.1] dark:bg-zinc-950/95 dark:shadow-[0_20px_50px_rgb(0,0,0,0.6)]"
          >
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>08 // CONTACT</span>
              </div>
              <p className="text-base font-medium tracking-tight text-zinc-900 sm:text-lg md:text-xl dark:text-zinc-100">
                Ready to collaborate? Let&apos;s{' '}
                <span
                  ref={highlightRef}
                  className="inline-block px-1 text-zinc-950 dark:text-white"
                >
                  get in touch
                </span>{' '}
                at{' '}
                <button
                  ref={underlineRef}
                  type="button"
                  onClick={openEmailClient}
                  aria-label="Send email to Kshitij Singh"
                  className="inline-block cursor-pointer break-all font-mono text-[0.92em] font-medium text-zinc-950 transition-colors hover:text-emerald-600 sm:break-normal dark:text-white dark:hover:text-emerald-400"
                >
                  {portfolioData.emailDisplay}
                </button>
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col items-stretch gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-2.5">
              <button
                type="button"
                onClick={openEmailClient}
                className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </button>
              <a
                href={portfolioData.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-800 shadow-2xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/[0.07]"
              >
                <Globe className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                <span>Website</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-200/80 bg-zinc-50/70 pt-40 pb-24 sm:pt-32 sm:pb-12 md:pt-28 dark:border-white/[0.07] dark:bg-zinc-950/80">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {/* Column 1 */}
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                Follow Me
              </h3>
              <div className="space-y-2.5">
                {col1Socials.map((social) => {
                  const Icon = socialIconMap[social.platform];
                  return (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-2 rounded-lg border border-zinc-200/80 bg-white px-3 py-2.5 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:border-white/[0.16] dark:hover:text-white"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <div className="flex min-w-0 flex-col">
                          <span className="text-sm font-medium capitalize">
                            {social.platform}
                          </span>
                          <span className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                            @{social.username}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-90"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-3">
              <h3
                className="hidden font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase md:block dark:text-zinc-500"
                aria-hidden="true"
              >
                &nbsp;
              </h3>
              <div className="space-y-2.5">
                {col2Socials.map((social) => {
                  const Icon = socialIconMap[social.platform];
                  return (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-2 rounded-lg border border-zinc-200/80 bg-white px-3 py-2.5 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:border-white/[0.16] dark:hover:text-white"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <div className="flex min-w-0 flex-col">
                          <span className="text-sm font-medium capitalize">
                            {social.platform}
                          </span>
                          <span className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                            @{social.username}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-90"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Column 3 */}
            <div className="space-y-4">
              <div className="space-y-2.5">
                <h3 className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                  Resources
                </h3>
                <ul className="space-y-1.5 text-sm">
                  <li>
                    <a
                      href="/hld/"
                      className="group inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                    >
                      <span>Visual HLD Lessons</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-90"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href={portfolioData.resumeUrl}
                      className="group inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                    >
                      <span>Resume</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-90"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-1.5 border-t border-zinc-200/70 pt-3 text-sm text-zinc-500 dark:border-white/[0.07] dark:text-zinc-400">
                <p>
                  © {new Date().getFullYear()} {portfolioData.name}. All rights
                  reserved.
                </p>
                <p className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                  Press ⌘K anywhere to navigate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
