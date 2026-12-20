import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Cloud, Cpu, Film, Layers } from 'lucide-react';
import { HIGHLIGHT_BADGES } from '../data/portfolio';

const ICON_MAP = {
  brain: BrainCircuit,
  cloud: Cloud,
  layers: Layers,
  cpu: Cpu,
  film: Film,
} as const;

export const HighlightBadges: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Professional Highlights"
      className="border-y border-[#DCE8F5] bg-[#F1F7FC] py-5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-3 lg:justify-between"
        >
          {HIGHLIGHT_BADGES.map((badge) => {
            const Icon = ICON_MAP[badge.iconKey];
            return (
              <div
                key={badge.label}
                className="flex items-center gap-2.5 rounded-full border border-[#2563EB]/15 bg-white px-4 py-2 shadow-[0_2px_10px_rgba(16,42,67,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-[0_6px_16px_rgba(37,99,235,0.08)]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F1F7FC] text-[#2563EB]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-semibold tracking-tight text-[#102A43] sm:text-sm">
                  {badge.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
