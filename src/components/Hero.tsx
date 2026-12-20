import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, MessageSquare } from 'lucide-react';
import { HERO_TITLES } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
  onOpenConnect: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenConnect }) => {
  const prefersReducedMotion = useReducedMotion();
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % HERO_TITLES.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const scrollToWork = () => {
    const target = document.getElementById('gallery');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle architectural dot backdrop & minimal red glow */}
      <div
        className="bg-grid-blueprint pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[400px] w-[400px] rounded-full bg-[#FF2020]/7 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#111111]/12 bg-[#F5F5F5] px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D50000] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D50000]" />
              </span>
              <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#D50000]">
                HELLO, I&apos;M
              </span>
            </div>

            {/* Main Heading (Bebas Neue Extra Large) */}
            <h1 className="font-hero mt-5 text-5xl uppercase tracking-[-0.015em] text-[#111111] sm:text-6xl lg:text-[5rem]">
              ARAVIND R
            </h1>

            {/* Animated Professional Titles */}
            <div className="mt-3 flex min-h-[2.4rem] items-center sm:min-h-[2.8rem]">
              <span className="mr-2.5 h-[2px] w-6 rounded-full bg-[#D50000]" aria-hidden="true" />
              <div className="relative overflow-hidden py-0.5">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={HERO_TITLES[titleIndex]}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="font-heading text-xl font-semibold tracking-wide text-[#D50000] uppercase sm:text-2xl"
                  >
                    {HERO_TITLES[titleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Main Description */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#292929] sm:text-lg">
              I build innovative digital experiences and real-world technology solutions by
              combining software engineering, hardware development, IoT, artificial
              intelligence, and creative storytelling.
            </p>

            {/* Supporting Text */}
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#666666] sm:text-base">
              Passionate about transforming ideas into practical products, intelligent systems,
              and meaningful digital experiences.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToWork}
                className="font-button group inline-flex items-center gap-2 rounded-xl bg-[#D50000] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(213,0,0,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF2020] hover:shadow-[0_14px_30px_rgba(255,32,32,0.32)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D50000] focus-visible:ring-offset-2"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="font-button inline-flex items-center gap-2 rounded-xl border border-[#111111]/15 bg-[#F5F5F5] px-5 py-3.5 text-sm font-semibold text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D50000]/45 hover:bg-white hover:text-[#D50000] hover:shadow-[0_8px_20px_rgba(17,17,17,0.06)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D50000] focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4 text-[#D50000]" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={onOpenConnect}
                className="font-button inline-flex items-center gap-2 rounded-xl border border-[#E5E5E5] bg-white px-5 py-3.5 text-sm font-semibold text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D50000]/35 hover:bg-[#F5F5F5] hover:text-[#D50000] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D50000] focus-visible:ring-offset-2"
              >
                <MessageSquare className="h-4 w-4 text-[#D50000]" />
                <span>Let&apos;s Connect</span>
              </button>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Original Portrait Photograph */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[410px]">
              {/* Subtle red & charcoal ambient glow */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-radial from-[#FF2020]/14 via-[#111111]/5 to-transparent blur-2xl"
                aria-hidden="true"
              />

              {/* Subtle architectural offset frame */}
              <div
                className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-3xl border border-[#D50000]/20 bg-[#F5F5F5]"
                aria-hidden="true"
              />

              {/* Clean rounded portrait frame preserving exact aspect & face */}
              <div className="relative overflow-hidden rounded-3xl border border-white bg-[#F5F5F5] shadow-[0_20px_50px_rgba(17,17,17,0.12)] ring-1 ring-[#111111]/10">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src="/images/aravind-profile.jpg"
                    alt="Aravind R — Full Stack Developer, UI/UX Designer, and Creative Technologist"
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
