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
      className="relative bg-[#F5F5F5]/80 py-20 sm:py-24 lg:py-28"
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
          <span className="inline-flex items-center rounded-full border border-[#D50000]/25 bg-white px-3.5 py-1 font-mono text-xs font-semibold tracking-[0.18em] text-[#D50000] uppercase">
            What I Do
          </span>
          <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight text-[#111111] uppercase sm:text-4xl lg:text-[2.75rem]">
            Where Technology Meets Creativity.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#666666] sm:text-base">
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
                className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-[0_8px_28px_rgba(17,17,17,0.04)] transition-all duration-300 hover:border-[#D50000]/45 hover:shadow-[0_18px_42px_rgba(213,0,0,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D50000]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] text-[#D50000] transition-all duration-300 group-hover:scale-105 group-hover:border-[#D50000] group-hover:bg-[#D50000] group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#666666]/55 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D50000]" />
                  </div>

                  <h3 className="font-heading mt-6 text-xl font-semibold text-[#111111] transition-colors group-hover:text-[#D50000]">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#292929]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F5F5F5] pt-4">
                  <span className="font-mono text-[11px] font-medium text-[#666666] group-hover:text-[#D50000]">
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
