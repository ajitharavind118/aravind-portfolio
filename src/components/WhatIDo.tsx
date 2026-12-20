import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clapperboard, Code2, Compass, Cpu } from 'lucide-react';
import { WHAT_I_DO_CARDS } from '../data/portfolio';

const CARD_ICONS = {
  code2: Code2,
  cpu: Cpu,
  compass: Compass,
  clapperboard: Clapperboard,
} as const;

interface WhatIDoProps {
  onSelectFocus?: (focusId: string) => void;
}

export const WhatIDo: React.FC<WhatIDoProps> = ({ onSelectFocus }) => {
  const prefersReducedMotion = useReducedMotion();

  const handleCardClick = (id: string) => {
    if (onSelectFocus) {
      onSelectFocus(id);
    }
    const galleryEl = document.getElementById('gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="what-i-do"
      className="relative bg-[#F1F7FC]/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 font-mono text-xs font-semibold tracking-[0.18em] text-[#2563EB] uppercase">
            What I Do
          </span>
          <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl lg:text-[2.65rem]">
            Where Technology Meets Creativity.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#172B4D]/75 sm:text-base">
            Bridging software architecture, embedded hardware, human-centered interfaces, and
            visual storytelling into cohesive products.
          </p>
        </motion.div>

        {/* Four Interactive Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHAT_I_DO_CARDS.map((card, index) => {
            const Icon = CARD_ICONS[card.iconKey];
            return (
              <motion.article
                key={card.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.08 }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                onClick={() => handleCardClick(card.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(card.id);
                  }
                }}
                className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-[#DCE8F5] bg-white p-6 shadow-[0_8px_28px_rgba(37,99,235,0.06)] transition-all duration-300 hover:border-[#2563EB]/40 hover:shadow-[0_18px_42px_rgba(37,99,235,0.13)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/15 bg-[#F1F7FC] text-[#2563EB] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#102A43]/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]" />
                  </div>

                  <h3 className="mt-6 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#102A43] transition-colors group-hover:text-[#2563EB]">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#172B4D]/80">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F1F7FC] pt-4">
                  <span className="font-mono text-[11px] font-medium text-[#2563EB]/85">
                    {card.focus}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
