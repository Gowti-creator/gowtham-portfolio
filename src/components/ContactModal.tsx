import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';

type ContactModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const contactFields = [
  { label: 'Name', value: 'Gowtham Arivarasan' },
  { label: 'Email', value: 'gowtisofficial@gmail.com', href: 'mailto:gowtisofficial@gmail.com' },
  { label: 'Phone', value: '+91 9840985188', href: 'tel:+919840985188' },
  { label: 'LinkedIn', value: 'linkedin.com/in/gowthamarivarasan', href: 'https://www.linkedin.com/in/gowthamarivarasan/', external: true },
  { label: 'GitHub', value: 'github.com/Gowti-creator', href: 'https://github.com/Gowti-creator', external: true },
];

const footerActions = [
  { label: 'Email Me', href: 'mailto:gowtisofficial@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gowthamarivarasan/', external: true },
  { label: 'GitHub', href: 'https://github.com/Gowti-creator', external: true },
  { label: 'Download Resume', href: '#' },
];

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-6 sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            aria-label="Close contact modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="relative w-full max-w-2xl rounded-[28px] border border-white/15 bg-white/10 p-6 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/45" style={{ fontFamily: '"Space Mono", monospace' }}>
                  Contact
                </p>
                <h2 id="contact-modal-title" className="mt-2 text-2xl text-white sm:text-3xl" style={{ fontFamily: '"Space Mono", monospace' }}>
                  Let&apos;s Connect
                </h2>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/70 sm:text-[15px]" style={{ fontFamily: '"Space Mono", monospace' }}>
                  Open to AI Product Management opportunities
                </p>
              </div>

              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-lg text-white/80 transition hover:bg-white/20 hover:text-white"
                onClick={onClose}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <div className="mt-8 grid gap-3">
              {contactFields.map((item) => {
                const content = (
                  <>
                    <div className="flex flex-col">
                      <span className="text-[11px] uppercase tracking-[0.25em] text-white/35" style={{ fontFamily: '"Space Mono", monospace' }}>
                        {item.label}
                      </span>
                      <span className="mt-1 text-sm text-white/90 sm:text-[15px]" style={{ fontFamily: '"Space Mono", monospace' }}>
                        {item.value}
                      </span>
                    </div>
                    {item.href ? <span className="text-white/40">↗</span> : null}
                  </>
                );

                if (!item.href) {
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-4"
                    >
                      {content}
                    </div>
                  );
                }

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-4 transition duration-200 hover:border-white/25 hover:bg-white/10 hover:translate-y-[-1px]"
                  >
                    {content}
                  </a>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {footerActions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  target={action.external ? '_blank' : undefined}
                  rel={action.external ? 'noreferrer' : undefined}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white/90 transition duration-200 hover:border-white/25 hover:bg-white/20"
                  onClick={(event) => {
                    if (action.label === 'Download Resume') {
                      event.preventDefault();
                    }
                  }}
                  style={{ fontFamily: '"Space Mono", monospace' }}
                >
                  {action.label}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
