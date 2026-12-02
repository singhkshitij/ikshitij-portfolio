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
      className:
        'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800/90 dark:text-gray-300 dark:hover:bg-gray-700',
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
      className:
        'bg-blue-50 text-blue-500 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-400 dark:hover:bg-blue-900/70',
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
      className:
        'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-400 dark:hover:bg-indigo-900/70',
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
      className:
        'bg-violet-50 text-violet-600 hover:bg-violet-100 dark:bg-violet-950/60 dark:text-violet-400 dark:hover:bg-violet-900/70',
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
      className:
        'bg-green-50 text-green-600 hover:bg-green-100 dark:bg-green-950/60 dark:text-green-400 dark:hover:bg-green-900/70',
    },
    {
      label: 'Share via Email',
      onClick: () => {
        window.location.href = `mailto:?subject=${encodeURIComponent(`${portfolioData.name} - Portfolio`)}&body=${encodeURIComponent(`${shareText}\n\n${getUrl()}`)}`;
        setOpen(false);
      },
      icon: Mail,
      className:
        'bg-pink-50 text-pink-600 hover:bg-pink-100 dark:bg-pink-950/60 dark:text-pink-400 dark:hover:bg-pink-900/70',
    },
  ];

  return (
    <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
      <AnimatePresence>
        {open && (
          <div className="absolute bottom-14 left-1 flex flex-col gap-2">
            {shareActions.map((action, idx) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.label}
                  type="button"
                  title={action.label}
                  aria-label={action.label}
                  onClick={action.onClick}
                  initial={{ opacity: 0, y: 12, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.8 }}
                  transition={{
                    duration: 0.18,
                    delay: (shareActions.length - 1 - idx) * 0.03,
                  }}
                  className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:shadow-lg ${action.className}`}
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
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-orange-50 to-rose-50 shadow-md backdrop-blur-sm transition-all duration-200 hover:from-orange-100 hover:to-rose-100 hover:shadow-lg dark:from-orange-950/30 dark:to-rose-950/30 dark:hover:from-orange-900/40 dark:hover:to-rose-900/40"
      >
        {open ? (
          <X className="h-5 w-5 text-[#e94f37]" aria-hidden="true" />
        ) : (
          <Share2 className="h-5 w-5 text-[#e94f37]" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
