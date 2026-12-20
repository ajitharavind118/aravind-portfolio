import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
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
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#111111]/70 p-4 backdrop-blur-sm"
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
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E5E5E5] bg-white shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5E5] bg-[#F5F5F5] px-6 py-4">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#D50000] uppercase">
                  Profile &amp; Resume Summary
                </p>
                <h3 className="font-heading text-xl font-bold text-[#111111]">
                  ARAVIND R
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/resume.pdf"
                  download="ARAVIND_R_Resume.pdf"
                  className="font-button inline-flex items-center gap-1.5 rounded-xl bg-[#D50000] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FF2020]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="font-button inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-white px-3.5 py-2 text-xs font-semibold text-[#111111] transition-colors hover:border-[#D50000] hover:text-[#D50000]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E5E5] bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="max-h-[75vh] space-y-5 overflow-y-auto p-6 text-sm text-[#292929]">
              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#D50000] uppercase">
                  Identity &amp; Education
                </h4>
                <p className="mt-1.5 leading-relaxed">
                  B.Tech Artificial Intelligence and Data Science student and{' '}
                  <strong className="font-semibold text-[#111111]">AWS Student Builder</strong>,
                  focused on real-world technology solutions uniting software engineering,
                  hardware prototyping, IoT, AI, and creative digital media.
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#D50000] uppercase">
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
                      className="flex items-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-3 py-2 text-xs font-medium text-[#111111]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D50000]" />
                      <span>{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#D50000] uppercase">
                  Technical Stack
                </h4>
                <p className="mt-1.5 leading-relaxed text-[#666666]">
                  Python • JavaScript • React • HTML • CSS • Flask • Linux • Git • GitHub •
                  ESP32 • Arduino • IoT • Artificial Intelligence • UI/UX Design • Figma
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5E5E5] bg-[#F5F5F5] p-4 text-xs text-[#666666]">
                <span className="font-semibold text-[#D50000]">Tip:</span> Click{' '}
                <strong>Download PDF</strong> above for the two-page ATS-formatted resume PDF.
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
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#111111]/70 p-4 backdrop-blur-sm"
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
            className="w-full max-w-md overflow-hidden rounded-3xl border border-[#E5E5E5] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E5E5E5] bg-[#F5F5F5] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D50000] text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-[#111111]">
                    Let&apos;s Connect
                  </h3>
                  <p className="text-xs text-[#666666]">ARAVIND R — Social Channels</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close connect modal"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E5E5E5] bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 p-6">
              <p className="text-sm leading-relaxed text-[#292929]">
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
                        className="flex items-center gap-2.5 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-3.5 py-2.5 text-sm font-medium text-[#111111] transition-all hover:border-[#D50000]/45 hover:bg-white hover:text-[#D50000]"
                      >
                        <Icon className="h-4 w-4 text-[#D50000]" />
                        <span>{item.label}</span>
                      </a>
                    );
                  }
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNotifyPlaceholder(item.placeholderNote)}
                      className="flex items-center gap-2.5 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-3.5 py-2.5 text-sm font-medium text-[#111111] transition-all hover:border-[#D50000]/45 hover:bg-white hover:text-[#D50000]"
                    >
                      <Icon className="h-4 w-4 text-[#D50000]" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
