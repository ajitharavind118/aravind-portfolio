import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CircuitBoard,
  Clapperboard,
  Code2,
  Compass,
  Cpu,
  Film,
  GraduationCap,
  MapPin,
  PenTool,
  Radio,
  Terminal,
} from 'lucide-react';
import {
  ABOUT_EDUCATION,
  ABOUT_EXPERIENCE,
  ABOUT_SPECIALIZATIONS,
  ABOUT_TECHNICAL_INTERESTS,
} from '../data/portfolio';

interface AboutPageProps {
  onNavigateToSection: (sectionId: 'gallery' | 'contact') => void;
}

const SPECIALIZATION_ICONS = {
  code2: Code2,
  compass: Compass,
  cpu: Cpu,
  brain: BrainCircuit,
  clapperboard: Clapperboard,
} as const;

const INTEREST_ICONS = {
  terminal: Terminal,
  penTool: PenTool,
  circuitBoard: CircuitBoard,
  radio: Radio,
  film: Film,
} as const;

const IDENTITY_TAGS = [
  'Full Stack Developer',
  'UI/UX Designer',
  'Hardware & Software Developer',
  'IoT Developer',
  'AI Enthusiast',
  'AWS Student Builder',
  'Content Creator & Video Editor',
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigateToSection }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'About ARAVIND R — Full Stack Developer, UI/UX Designer & Creative Technologist';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <article className="bg-white text-[#172B4D]">
      {/* 1. ABOUT HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#60A5FA]/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Intro Copy */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#2563EB] uppercase">
                01 / ABOUT ME
              </p>

              <h1 className="mt-4 font-['Plus_Jakarta_Sans'] text-4xl font-extrabold tracking-[-0.03em] text-[#102A43] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                GET TO KNOW ME.
              </h1>

              <p className="mt-6 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#102A43] sm:text-2xl">
                Hello, I&apos;m Aravind R.
              </p>

              <p className="mt-2 font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#2563EB] sm:text-lg">
                Engineer by Passion. Developer by Mind. Creator by Vision.
              </p>

              <div className="mt-6 max-w-2xl space-y-4 text-sm leading-[1.8] text-[#172B4D]/85 sm:text-base">
                <p>
                  I&apos;m an Artificial Intelligence and Data Science student passionate about
                  building innovative solutions through technology.
                </p>
                <p>
                  My interests span across software development, UI/UX design, hardware
                  engineering, IoT, artificial intelligence, and creative digital media.
                </p>
                <p>
                  I enjoy transforming ideas into practical applications, developing intelligent
                  systems, experimenting with emerging technologies, and creating meaningful
                  digital experiences.
                </p>
              </div>

              {/* Clean typographic identity tags (borderless editorial strip) */}
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#DCE8F5] pt-6">
                {IDENTITY_TAGS.map((tag, idx) => (
                  <React.Fragment key={tag}>
                    <span className="font-mono text-[11px] font-medium text-[#102A43]/80">
                      {tag}
                    </span>
                    {idx < IDENTITY_TAGS.length - 1 && (
                      <span className="text-[#2563EB]/45" aria-hidden="true">
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>

            {/* Portrait Photograph */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center lg:col-span-5 lg:justify-end"
            >
              <div className="relative w-full max-w-[380px] sm:max-w-[400px]">
                {/* Subtle blue lighting */}
                <div
                  className="pointer-events-none absolute -inset-5 rounded-[2.25rem] bg-radial from-[#60A5FA]/28 via-[#2563EB]/10 to-transparent blur-2xl"
                  aria-hidden="true"
                />

                <div className="relative overflow-hidden rounded-3xl bg-[#F1F7FC] shadow-[0_24px_60px_rgba(16,42,67,0.12)] ring-1 ring-[#2563EB]/15">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src="/images/aravind-profile.jpg"
                      alt="Aravind R — Portrait in formal black suit and white shirt"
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

      {/* 2. MY JOURNEY */}
      <section className="border-t border-[#DCE8F5]/80 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#2563EB] uppercase">
                02 / STORY
              </p>
              <h2 className="mt-3 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
                My Journey
              </h2>
              <div className="mt-5 h-[2px] w-12 bg-[#2563EB]" aria-hidden="true" />
            </div>

            <div className="space-y-5 text-base leading-[1.85] text-[#172B4D]/85 lg:col-span-8 lg:text-[17px]">
              <p>
                My journey in technology is driven by curiosity, experimentation, and the
                desire to build things that solve real-world problems.
              </p>
              <p>
                From developing software applications and experimenting with AI to building
                hardware prototypes, robotics systems, and IoT solutions, I continuously
                explore different areas of engineering.
              </p>
              <p>
                Alongside technical development, I also work on product development, sales,
                content creation, and video editing.
              </p>
              <p className="font-medium text-[#102A43]">
                I believe that combining engineering knowledge with creativity and practical
                experience creates better solutions.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. WHAT I DO (5 Specializations — Clean Editorial List) */}
      <section className="border-t border-[#DCE8F5]/80 bg-[#F1F7FC]/35 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#2563EB] uppercase">
              03 / DISCIPLINES
            </p>
            <h2 className="mt-3 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
              What I Do
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#DCE8F5] border-y border-[#DCE8F5]">
            {ABOUT_SPECIALIZATIONS.map((spec, index) => {
              const Icon = SPECIALIZATION_ICONS[spec.iconKey];
              return (
                <motion.div
                  key={spec.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : index * 0.05 }}
                  className="group grid grid-cols-1 items-start gap-4 py-7 transition-colors duration-200 hover:bg-white/75 md:grid-cols-12 md:items-center md:gap-8 md:px-4"
                >
                  <div className="flex items-center gap-4 md:col-span-5">
                    <span className="font-mono text-xs font-semibold text-[#2563EB]">
                      {spec.number}.
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-xs ring-1 ring-[#DCE8F5] transition-colors duration-200 group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold tracking-[0.06em] text-[#102A43] transition-colors group-hover:text-[#2563EB] sm:text-base">
                      {spec.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#172B4D]/80 md:col-span-7 sm:text-base">
                    {spec.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PROFESSIONAL EXPERIENCE */}
      <section className="border-t border-[#DCE8F5]/80 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#2563EB] uppercase">
              04 / EXPERIENCE
            </p>
            <h2 className="mt-3 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
              Where I&apos;ve Been &amp; What I Do
            </h2>
          </motion.div>

          <div className="mt-12 divide-y divide-[#DCE8F5] border-t border-[#DCE8F5]">
            {ABOUT_EXPERIENCE.map((exp, index) => (
              <motion.div
                key={exp.index}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.06 }}
                className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                    {exp.index}
                  </p>
                  <p className="mt-2 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#102A43]">
                    {exp.organization}
                  </p>
                  {'location' in exp && exp.location && (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#172B4D]/70">
                      <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span>{exp.location}</span>
                    </p>
                  )}
                </div>

                <div className="lg:col-span-8">
                  <h3 className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#102A43]">
                    {exp.position}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.8] text-[#172B4D]/80 sm:text-base">
                    {exp.description}
                  </p>
                  {exp.technologies.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      {exp.technologies.map((tech, idx) => (
                        <React.Fragment key={tech}>
                          <span className="font-mono text-xs font-medium text-[#2563EB]">
                            {tech}
                          </span>
                          {idx < exp.technologies.length - 1 && (
                            <span className="text-[#DCE8F5]" aria-hidden="true">
                              |
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EDUCATION */}
      <section className="border-t border-[#DCE8F5]/80 bg-[#F1F7FC]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#2563EB] uppercase">
                05 / ACADEMICS
              </p>
              <h2 className="mt-3 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
                Education
              </h2>
            </div>

            <div className="border-l-2 border-[#2563EB] pl-6 lg:col-span-8 lg:pl-8">
              <div className="flex items-center gap-3 text-[#2563EB]">
                <GraduationCap className="h-5 w-5" />
                <span className="font-mono text-xs font-semibold tracking-[0.16em] uppercase">
                  Expected Graduation: {ABOUT_EDUCATION.expectedGraduation}
                </span>
              </div>

              <h3 className="mt-3 font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#102A43]">
                {ABOUT_EDUCATION.institution}
              </h3>

              <p className="mt-2 text-base font-semibold text-[#2563EB]">
                {ABOUT_EDUCATION.degree} — {ABOUT_EDUCATION.department}
              </p>

              <p className="mt-3 inline-flex items-center gap-2 text-sm text-[#172B4D]/75">
                <MapPin className="h-4 w-4 text-[#2563EB]" />
                <span>{ABOUT_EDUCATION.location}</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. MY TECHNICAL INTERESTS */}
      <section className="border-t border-[#DCE8F5]/80 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#2563EB] uppercase">
              06 / CAPABILITIES
            </p>
            <h2 className="mt-3 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
              My Technical Interests
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {ABOUT_TECHNICAL_INTERESTS.map((group, idx) => {
              const Icon = INTEREST_ICONS[group.iconKey];
              return (
                <motion.div
                  key={group.category}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : idx * 0.05 }}
                  className="border-t-2 border-[#102A43] pt-5 transition-colors duration-200 hover:border-[#2563EB]"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[#2563EB]" />
                    <h3 className="font-mono text-xs font-bold tracking-[0.2em] text-[#102A43] uppercase">
                      {group.category}
                    </h3>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm font-medium text-[#172B4D]/85 transition-colors hover:text-[#2563EB]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. MY PERSONAL PHILOSOPHY */}
      <section className="border-y border-[#DCE8F5] bg-[#F1F7FC]/75 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#2563EB] uppercase">
              07 / PERSONAL PHILOSOPHY
            </p>

            <blockquote className="mt-5 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold tracking-[-0.03em] text-[#102A43] sm:text-4xl lg:text-5xl">
              &ldquo;Don&apos;t just imagine the future.{' '}
              <span className="text-[#2563EB]">Build it.</span>&rdquo;
            </blockquote>

            <div className="mx-auto mt-6 h-[2px] w-16 bg-[#2563EB]/40" aria-hidden="true" />

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#172B4D]/80 sm:text-lg">
              I believe innovation starts with curiosity, grows through experimentation, and
              becomes meaningful when it solves real-world problems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 8. CALL TO ACTION */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
              Have an Idea? Let&apos;s Create Something Amazing.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#172B4D]/75 sm:text-base">
              I&apos;m always interested in exploring new technologies, collaborating on
              innovative projects, and connecting with people who share a passion for building
              meaningful solutions.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateToSection('gallery')}
                className="group inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_10px_25px_rgba(37,99,235,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_14px_30px_rgba(37,99,235,0.32)]"
              >
                <span>EXPLORE MY PROJECTS</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateToSection('contact')}
                className="group inline-flex items-center gap-2 rounded-xl border border-[#102A43]/20 bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#102A43] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:bg-[#F1F7FC] hover:text-[#2563EB]"
              >
                <span>GET IN TOUCH</span>
                <ArrowRight className="h-4 w-4 text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </article>
  );
};
