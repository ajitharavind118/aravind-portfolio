import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Cloud,
  Code2,
  Cpu,
  Handshake,
  Layers,
  MapPin,
  Sparkles,
  Terminal,
  Video,
} from 'lucide-react';
import {
  EXPERIENCE_HIGHLIGHTS,
  EXPERIENCE_TIMELINE,
} from '../data/portfolio';

interface ExperiencePageProps {
  onNavigateToSection: (sectionId: 'gallery' | 'contact') => void;
}

const HIGHLIGHT_ICONS = {
  code2: Code2,
  layers: Layers,
  terminal: Terminal,
  cloud: Cloud,
  cpu: Cpu,
  sparkles: Sparkles,
  video: Video,
  handshake: Handshake,
} as const;

export const ExperiencePage: React.FC<ExperiencePageProps> = ({
  onNavigateToSection,
}) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previousTitle = document.title;
    document.title =
      'Experience — ARAVIND R | Linux, Python, Product Development & AWS Student Builder';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <article className="bg-white text-[#292929]">
      {/* 1. EXPERIENCE HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div
          className="pointer-events-none absolute -top-20 right-0 h-[360px] w-[360px] rounded-full bg-[#FF2020]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#D50000] uppercase">
              02 / EXPERIENCE
            </p>

            <h1 className="font-hero mt-4 text-5xl uppercase tracking-[-0.015em] text-[#111111] sm:text-6xl lg:text-[4.5rem]">
              MY PROFESSIONAL JOURNEY
            </h1>

            <p className="font-heading mt-4 text-lg font-semibold tracking-wide text-[#D50000] uppercase sm:text-2xl">
              Learning, Building, Creating and Growing Through Technology.
            </p>

            <p className="mt-6 max-w-2xl text-sm leading-[1.85] text-[#292929]/85 sm:text-base">
              My professional journey combines software development, product engineering,
              business activities, and creative technology. Every experience helps me
              transform technical knowledge into practical solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. PROFESSIONAL EXPERIENCE TIMELINE */}
      <section
        aria-label="Professional Experience Timeline"
        className="border-t border-[#E5E5E5]/80 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12 lg:space-y-0">
            {EXPERIENCE_TIMELINE.map((item, index) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.06 }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Desktop Left Column: Stage, Organization & Location (No invented dates) */}
                <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:pr-10 lg:pb-14 lg:text-right">
                  <span className="inline-flex items-center rounded-full border border-[#D50000]/20 bg-[#F5F5F5] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#D50000] uppercase">
                    {item.statusBadge}
                  </span>
                  <p className="mt-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#111111]/60 uppercase">
                    {item.stageLabel}
                  </p>
                  <p className="font-heading mt-2 text-lg font-bold text-[#111111]">
                    {item.organization}
                  </p>
                  {item.location && (
                    <p className="mt-1.5 inline-flex items-center justify-end gap-1.5 text-xs text-[#292929]/70">
                      <MapPin className="h-3.5 w-3.5 text-[#D50000]" />
                      <span>{item.location}</span>
                    </p>
                  )}
                </div>

                {/* Vertical Connecting Line + Circular Timeline Marker + Content */}
                <div
                  className={`relative border-l border-[#E5E5E5] pl-7 sm:pl-9 lg:col-span-8 lg:pl-11 ${
                    index === EXPERIENCE_TIMELINE.length - 1 ? 'pb-0' : 'pb-12 lg:pb-14'
                  }`}
                >
                  {/* Circular Timeline Marker */}
                  <span
                    className="absolute top-1.5 -left-[7px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#D50000] bg-white ring-4 ring-white"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D50000]" />
                  </span>

                  {/* Experience Card */}
                  <div className="group rounded-2xl border border-[#E5E5E5]/90 bg-white p-6 transition-all duration-200 hover:border-[#D50000]/35 hover:shadow-[0_14px_34px_rgba(213,0,0,0.07)] sm:p-8">
                    {/* Mobile / Tablet Metadata Header */}
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 lg:hidden">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#D50000] uppercase">
                        {item.stageLabel}
                      </span>
                      <span className="rounded-full bg-[#F5F5F5] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#D50000]">
                        {item.statusBadge}
                      </span>
                    </div>

                    <h2 className="font-heading text-xl font-bold text-[#111111] transition-colors group-hover:text-[#D50000] sm:text-2xl">
                      {item.position}
                    </h2>

                    {/* Organization & Location (visible inline on mobile/tablet, subtle reinforcement on desktop) */}
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#292929]/80">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#111111]">
                        <Building2 className="h-4 w-4 text-[#D50000]" />
                        <span>
                          {item.organizationLabel}: {item.organization}
                        </span>
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#292929]/70 lg:hidden">
                          <MapPin className="h-3.5 w-3.5 text-[#D50000]" />
                          <span>{item.location}</span>
                        </span>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-[1.8] text-[#292929]/85 sm:text-base">
                      {item.description}
                    </p>

                    {/* Key Areas / Responsibilities / Focus Areas */}
                    <div className="mt-6 border-t border-[#F5F5F5] pt-5">
                      <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#D50000] uppercase">
                        {item.listTitle}
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                        {item.listItems.map((entry) => (
                          <li
                            key={entry}
                            className="flex items-start gap-2 text-sm text-[#292929]/85"
                          >
                            <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#D50000]" />
                            <span>{entry}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technology Tags */}
                    {item.technologies && item.technologies.length > 0 && (
                      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#F5F5F5] pt-4">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-[#E5E5E5] bg-[#F5F5F5]/75 px-3 py-1 font-mono text-xs font-medium text-[#111111]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EXPERIENCE HIGHLIGHTS */}
      <section className="border-t border-[#E5E5E5]/80 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#D50000] uppercase">
              03 / CORE FOCUS
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#111111] uppercase sm:text-4xl">
              Experience Highlights
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERIENCE_HIGHLIGHTS.map((highlight, idx) => {
              const Icon = HIGHLIGHT_ICONS[highlight.iconKey];
              return (
                <motion.div
                  key={highlight.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : idx * 0.04 }}
                  className="group flex items-center gap-3.5 border-t border-[#E5E5E5] pt-5 transition-colors duration-200 hover:border-[#D50000]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F5F5] text-[#D50000] transition-colors duration-200 group-hover:bg-[#D50000] group-hover:text-white">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="font-heading text-sm font-semibold text-[#111111] transition-colors group-hover:text-[#D50000] sm:text-base">
                    {highlight.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. MY WORK PHILOSOPHY */}
      <section className="border-y border-[#E5E5E5] bg-[#F5F5F5]/75 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#D50000] uppercase">
              04 / WORK PHILOSOPHY
            </p>

            <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight text-[#111111] uppercase sm:text-4xl lg:text-[2.65rem]">
              Every Experience Builds Something Greater.
            </h2>

            <div className="mx-auto mt-6 h-[2px] w-14 bg-[#D50000]/45" aria-hidden="true" />

            <div className="mx-auto mt-6 max-w-2xl space-y-4 text-sm leading-[1.85] text-[#292929]/85 sm:text-base">
              <p>
                I believe professional growth comes from continuous learning, practical
                experimentation, collaboration, and the courage to work on challenging ideas.
              </p>
              <p className="font-medium text-[#111111]">
                My goal is to combine technology and creativity to develop solutions that make
                a meaningful impact.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. COLLABORATION CTA */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#111111] uppercase sm:text-4xl">
              Let&apos;s Build Something Together.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#666666] sm:text-base">
              Interested in working together or discussing an innovative idea? Let&apos;s
              connect.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateToSection('gallery')}
                className="font-button group inline-flex items-center gap-2 rounded-xl bg-[#D50000] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(213,0,0,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF2020] hover:shadow-[0_14px_30px_rgba(255,32,32,0.32)]"
              >
                <span>VIEW MY PROJECTS</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateToSection('contact')}
                className="font-button group inline-flex items-center gap-2 rounded-xl border border-[#111111]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D50000] hover:bg-[#F5F5F5] hover:text-[#D50000]"
              >
                <span>CONTACT ME</span>
                <ArrowRight className="h-4 w-4 text-[#D50000] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </article>
  );
};
