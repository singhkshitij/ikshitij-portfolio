import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Linkedin, Mail, Share2, Twitter, X } from 'lucide-react';
import { toast } from 'sonner';
import { portfolioData } from '../data/portfolio';

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function ShareWidget() {
  const [open, setOpen] = useState(false);

  const getUrl = () => window.location.href;
  const shareText = `Check out ${portfolioData.name}'s portfolio - ${portfolioData.title}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      toast.success('Portfolio link copied!', {
        description: 'Ready to share with friends and colleagues',
      });
    } catch {
      toast.error('Could not copy link');
    }
    setOpen(false);
  };

  const shareActions = [
    {
      label: 'Copy Link',
      onClick: handleCopyLink,
      icon: Copy,
    },
    {
      label: 'Share on Twitter',
      onClick: () => {
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(getUrl())}`,
          '_blank',
          'noopener,noreferrer'
        );
        setOpen(false);
      },
      icon: Twitter,
    },
    {
      label: 'Share on LinkedIn',
      onClick: () => {
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getUrl())}`,
          '_blank',
          'noopener,noreferrer'
        );
        setOpen(false);
      },
      icon: Linkedin,
    },
    {
      label: 'Share on Facebook',
      onClick: () => {
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getUrl())}`,
          '_blank',
          'noopener,noreferrer'
        );
        setOpen(false);
      },
      icon: FacebookIcon,
    },
    {
      label: 'Share on WhatsApp',
      onClick: () => {
        window.open(
          `https://wa.me/?text=${encodeURIComponent(`${shareText} ${getUrl()}`)}`,
          '_blank',
          'noopener,noreferrer'
        );
        setOpen(false);
      },
      icon: WhatsAppIcon,
    },
    {
      label: 'Share via Email',
      onClick: () => {
        window.location.href = `mailto:?subject=${encodeURIComponent(`${portfolioData.name} - Portfolio`)}&body=${encodeURIComponent(`${shareText}\n\n${getUrl()}`)}`;
        setOpen(false);
      },
      icon: Mail,
    },
  ];

  return (
    <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
      <AnimatePresence>
        {open && (
          <div className="absolute bottom-13 left-0.5 flex flex-col gap-2">
            {shareActions.map((action, idx) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.label}
                  type="button"
                  title={action.label}
                  aria-label={action.label}
                  onClick={action.onClick}
                  initial={{ opacity: 0, y: 10, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.85 }}
                  transition={{
                    duration: 0.16,
                    delay: (shareActions.length - 1 - idx) * 0.025,
                  }}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-200/90 bg-white/95 text-zinc-700 shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.12] dark:bg-zinc-900/95 dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </motion.button>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close share menu' : 'Share portfolio'}
        aria-expanded={open}
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-200/90 bg-white/90 text-zinc-700 shadow-md backdrop-blur-md transition-all hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.12] dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Share2 className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
