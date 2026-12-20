import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Printer,
  Sparkles,
  X,
  Youtube,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#102A43]/70 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Aravind R Resume Overview"
        >
          <motion.div
            id="printable-resume"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#DCE8F5] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#DCE8F5] bg-[#F1F7FC] px-6 py-4">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#2563EB] uppercase">
                  Profile &amp; Resume Summary
                </p>
                <h3 className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#102A43]">
                  ARAVIND R
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE8F5] bg-white text-[#102A43] transition-colors hover:bg-[#102A43] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="max-h-[75vh] space-y-5 overflow-y-auto p-6 text-sm text-[#172B4D]">
              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                  Identity &amp; Education
                </h4>
                <p className="mt-1.5 leading-relaxed">
                  B.Tech Artificial Intelligence and Data Science student and{' '}
                  <strong className="font-semibold text-[#102A43]">AWS Student Builder</strong>,
                  focused on real-world technology solutions uniting software engineering,
                  hardware prototyping, IoT, AI, and creative digital media.
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                  Core Roles &amp; Capabilities
                </h4>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {[
                    'Full Stack Developer',
                    'UI/UX Designer',
                    'Hardware & Software Developer',
                    'IoT Developer',
                    'Creative Technologist',
                    'Product Development & Sales',
                    'Content Creator',
                    'Video Editor',
                  ].map((role) => (
                    <div
                      key={role}
                      className="flex items-center gap-2 rounded-xl border border-[#DCE8F5] bg-[#F1F7FC]/60 px-3 py-2 text-xs font-medium text-[#102A43]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                      <span>{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                  Technical Stack
                </h4>
                <p className="mt-1.5 leading-relaxed text-[#172B4D]/85">
                  Python • JavaScript • React • HTML • CSS • Flask • Linux • Git • GitHub •
                  ESP32 • Arduino • IoT • Artificial Intelligence • UI/UX Design • Figma
                </p>
              </div>

              <div className="rounded-2xl border border-[#2563EB]/20 bg-[#F1F7FC] p-4 text-xs text-[#102A43]/80">
                <span className="font-semibold text-[#2563EB]">Note:</span> Use{' '}
                <strong>Print / Save PDF</strong> above to export this verified profile summary
                anytime, or upload your PDF resume at{' '}
                <code className="font-mono text-[#2563EB]">public/resume.pdf</code>.
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface ConnectModalProps {
  open: boolean;
  onClose: () => void;
  onNotifyPlaceholder: (message: string) => void;
}

const SOCIAL_ICON_MAP = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  youtube: Youtube,
} as const;

export const ConnectModal: React.FC<ConnectModalProps> = ({
  open,
  onClose,
  onNotifyPlaceholder,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#102A43]/70 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Connect with Aravind R"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-3xl border border-[#DCE8F5] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#DCE8F5] bg-[#F1F7FC] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#102A43]">
                    Let&apos;s Connect
                  </h3>
                  <p className="text-xs text-[#172B4D]/70">ARAVIND R — Social Channels</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close connect modal"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#DCE8F5] bg-white text-[#102A43] transition-colors hover:bg-[#102A43] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 p-6">
              <p className="text-sm leading-relaxed text-[#172B4D]/80">
                Open to collaborating on full-stack software, IoT &amp; robotics prototypes,
                UI/UX design, and creative media projects.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = SOCIAL_ICON_MAP[item.id];
                  if ('url' in item) {
                    return (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-xl border border-[#DCE8F5] bg-[#F1F7FC]/60 px-3.5 py-2.5 text-sm font-medium text-[#102A43] transition-all hover:border-[#2563EB]/40 hover:bg-white hover:text-[#2563EB]"
                      >
                        <Icon className="h-4 w-4 text-[#2563EB]" />
                        <span>{item.label}</span>
                      </a>
                    );
                  }
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNotifyPlaceholder(item.placeholderNote)}
                      className="flex items-center gap-2.5 rounded-xl border border-[#DCE8F5] bg-[#F1F7FC]/60 px-3.5 py-2.5 text-sm font-medium text-[#102A43] transition-all hover:border-[#2563EB]/40 hover:bg-white hover:text-[#2563EB]"
                    >
                      <Icon className="h-4 w-4 text-[#2563EB]" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <p className="pt-2 text-xs text-[#172B4D]/60">
                Dedicated Contact page will be added in the next build stage. Social profile
                links are placeholders until actual URLs are provided.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
