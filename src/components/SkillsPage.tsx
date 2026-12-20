import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Bot,
  Braces,
  BrainCircuit,
  Camera,
  CheckCircle2,
  CircuitBoard,
  Clapperboard,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Eye,
  FileCode2,
  Film,
  GitBranch,
  Github,
  Globe,
  Layers,
  Layout,
  Mic,
  Palette,
  PenTool,
  Radio,
  Rocket,
  Search,
  Send,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Video,
  Wifi,
  Workflow,
  Wrench,
  X,
} from 'lucide-react';
import {
  DEVELOPMENT_APPROACH_STEPS,
  SKILL_DOMAINS,
  type SkillCategoryId,
} from '../data/portfolio';

interface SkillsPageProps {
  onNavigateToSection: (sectionId: 'gallery' | 'contact') => void;
}

const DOMAIN_ICONS = {
  code2: Code2,
  compass: Compass,
  cpu: Cpu,
  radio: Radio,
  brain: BrainCircuit,
  cloud: Cloud,
  clapperboard: Clapperboard,
} as const;

const APPROACH_ICONS = {
  search: Search,
  penTool: PenTool,
  wrench: Wrench,
  rocket: Rocket,
} as const;

function getSkillIcon(skill: string) {
  const s = skill.toLowerCase();
  if (s.includes('python') || s.includes('backend') || s.includes('rest api')) return Server;
  if (s.includes('javascript') || s.includes('frontend')) return Braces;
  if (s.includes('react')) return Atom;
  if (s.includes('html')) return FileCode2;
  if (s.includes('css')) return Palette;
  if (s.includes('flask') || s.includes('postman')) return Workflow;
  if (s.includes('sql') || s.includes('database')) return Database;
  if (s.includes('figma') || s.includes('wirefram') || s.includes('prototyp')) return PenTool;
  if (s.includes('design system')) return Layers;
  if (s.includes('ui') || s.includes('ux') || s.includes('interface')) return Layout;
  if (s.includes('responsive')) return Smartphone;
  if (s.includes('esp32-cam') || s.includes('opencv') || s.includes('vision')) return Eye;
  if (s.includes('esp32') || s.includes('nodemcu') || s.includes('wireless')) return Wifi;
  if (s.includes('arduino') || s.includes('circuit') || s.includes('embedded')) return CircuitBoard;
  if (s.includes('robot')) return Bot;
  if (s.includes('sensor') || s.includes('motor') || s.includes('monitoring')) return Activity;
  if (s.includes('iot') || s.includes('blynk') || s.includes('device')) return Radio;
  if (s.includes('telegram')) return Send;
  if (s.includes('voice')) return Mic;
  if (s.includes('ai') || s.includes('machine learning')) return Sparkles;
  if (s.includes('aws')) return Cloud;
  if (s.includes('linux') || s.includes('ubuntu')) return Terminal;
  if (s.includes('github')) return Github;
  if (s.includes('git')) return GitBranch;
  if (s.includes('video') || s.includes('reels')) return Video;
  if (s.includes('thumbnail')) return Camera;
  if (s.includes('storytelling') || s.includes('content') || s.includes('social')) return Film;
  if (s.includes('automation')) return Globe;
  return Code2;
}

export const SkillsPage: React.FC<SkillsPageProps> = ({
  onNavigateToSection,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [focusedSkill, setFocusedSkill] = useState<{
    name: string;
    domain: string;
  } | null>(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title =
      'Skills & Technologies — ARAVIND R | Full Stack, UI/UX, Hardware, IoT & AI';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const filteredDomains = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return SKILL_DOMAINS.filter(
      (domain) => selectedCategory === 'all' || domain.id === selectedCategory
    )
      .map((domain) => {
        if (!query) return domain;
        const headingMatch = domain.heading.toLowerCase().includes(query);
        const matchingSkills = headingMatch
          ? domain.skills
          : domain.skills.filter((skill) => skill.toLowerCase().includes(query));
        return { ...domain, skills: matchingSkills };
      })
      .filter((domain) => domain.skills.length > 0);
  }, [selectedCategory, searchQuery]);

  const totalVisibleSkills = useMemo(
    () => filteredDomains.reduce((sum, domain) => sum + domain.skills.length, 0),
    [filteredDomains]
  );

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setFocusedSkill(null);
  };

  return (
    <article className="bg-white text-[#292929]">
      {/* 1. SKILLS HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[#FF2020]/12 blur-3xl"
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
              03 / MY EXPERTISE
            </p>

            <h1 className="font-hero mt-4 text-5xl uppercase tracking-[-0.015em] text-[#111111] sm:text-6xl lg:text-[4.5rem]">
              SKILLS &amp; TECHNOLOGIES
            </h1>

            <p className="font-heading mt-4 text-lg font-semibold tracking-wide text-[#D50000] uppercase sm:text-2xl">
              Turning Technical Knowledge Into Real-World Solutions.
            </p>

            <p className="mt-6 max-w-2xl text-sm leading-[1.85] text-[#292929]/85 sm:text-base">
              My skill set combines software engineering, interface design, hardware
              development, IoT, artificial intelligence, and creative digital production.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. INTERACTIVE SKILLS VISUALIZATION & EXPLORER */}
      <section
        aria-label="Interactive Skills Explorer"
        className="border-t border-[#E5E5E5]/80 bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter + Search Bar */}
          <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
            {/* Typographic Category Tabs */}
            <nav
              aria-label="Filter skills by domain"
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 border-b border-[#E5E5E5] pb-2.5"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                aria-pressed={selectedCategory === 'all'}
                className={`font-nav relative pb-1 text-xs font-medium tracking-[0.12em] uppercase transition-colors focus:outline-none ${
                  selectedCategory === 'all'
                    ? 'text-[#D50000]'
                    : 'text-[#111111]/50 hover:text-[#111111]'
                }`}
              >
                ALL
                {selectedCategory === 'all' && (
                  <motion.span
                    layoutId="skills-tab-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-0 -bottom-[11px] left-0 h-[2px] bg-[#D50000]"
                  />
                )}
              </button>

              {SKILL_DOMAINS.map((domain) => {
                const selected = selectedCategory === domain.id;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setSelectedCategory(domain.id)}
                    aria-pressed={selected}
                    className={`font-nav relative pb-1 text-xs font-medium tracking-[0.12em] uppercase transition-colors focus:outline-none ${
                      selected
                        ? 'text-[#D50000]'
                        : 'text-[#111111]/50 hover:text-[#111111]'
                    }`}
                  >
                    {domain.filterLabel}
                    {selected && (
                      <motion.span
                        layoutId="skills-tab-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute right-0 -bottom-[11px] left-0 h-[2px] bg-[#D50000]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D50000]/75"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills or tools..."
                aria-label="Search skills or tools"
                className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] py-2.5 pr-9 pl-10 text-sm text-[#111111] placeholder:text-[#292929]/45 transition-colors focus:border-[#D50000] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D50000]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear skill search"
                  className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[#111111]/50 hover:bg-[#E5E5E5]/60 hover:text-[#111111]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Status / Selected Skill Context Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#292929]/70">
            <p className="font-mono text-[11px]">
              Showing <span className="font-semibold text-[#111111]">{totalVisibleSkills}</span>{' '}
              capabilities across{' '}
              <span className="font-semibold text-[#111111]">{filteredDomains.length}</span>{' '}
              {filteredDomains.length === 1 ? 'domain' : 'domains'}
            </p>

            {focusedSkill && (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D50000]/20 bg-[#F5F5F5] px-3 py-1 font-mono text-[11px] text-[#111111]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#D50000]" />
                <span>
                  <strong className="text-[#D50000]">{focusedSkill.name}</strong> —{' '}
                  {focusedSkill.domain}
                </span>
                <button
                  type="button"
                  onClick={() => setFocusedSkill(null)}
                  aria-label="Clear selected skill"
                  className="ml-1 text-[#111111]/50 hover:text-[#111111]"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>

          {/* Skill Domains Editorial List */}
          {filteredDomains.length === 0 ? (
            <div className="border-t border-[#E5E5E5] py-16 text-center">
              <p className="font-heading text-lg font-semibold text-[#111111]">
                No matching skills found for &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="font-button mt-4 inline-flex items-center gap-2 rounded-xl border border-[#D50000]/25 bg-[#F5F5F5] px-4 py-2 text-xs font-semibold text-[#D50000] transition-colors hover:bg-[#D50000] hover:text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
              <AnimatePresence mode="popLayout">
                {filteredDomains.map((domain) => {
                  const DomainIcon = DOMAIN_ICONS[domain.iconKey];
                  const isCreative = domain.id === 'creative';

                  return (
                    <motion.section
                      key={domain.id}
                      layout={!prefersReducedMotion}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35 }}
                      className={`grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10 ${
                        isCreative ? 'bg-[#F5F5F5]/55 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8' : ''
                      }`}
                    >
                      {/* Left Column: Domain Title & Icon */}
                      <div className="lg:col-span-4">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-semibold text-[#D50000]">
                            {domain.number}
                          </span>
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F5F5] text-[#D50000] ring-1 ring-[#D50000]/15">
                            <DomainIcon className="h-[18px] w-[18px]" />
                          </span>
                        </div>

                        <h2 className="font-heading mt-3 text-xl font-bold text-[#111111] uppercase sm:text-2xl">
                          {domain.heading}
                        </h2>

                        {domain.highlightBadge && (
                          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#D50000]/25 bg-[#F5F5F5] px-3 py-1 font-mono text-[11px] font-semibold text-[#D50000]">
                            <Cloud className="h-3.5 w-3.5" />
                            <span>{domain.highlightBadge}</span>
                          </div>
                        )}
                      </div>

                      {/* Right Column: Interactive Skill Items */}
                      <div className="flex flex-wrap content-start gap-2.5 lg:col-span-8">
                        {domain.skills.map((skill, idx) => {
                          const SkillIcon = getSkillIcon(skill);
                          const isSelected =
                            focusedSkill?.name === skill &&
                            focusedSkill?.domain === domain.heading;

                          return (
                            <motion.button
                              key={skill}
                              type="button"
                              onClick={() =>
                                setFocusedSkill(
                                  isSelected
                                    ? null
                                    : { name: skill, domain: domain.heading }
                                )
                              }
                              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                              transition={{
                                duration: 0.18,
                                delay: prefersReducedMotion ? 0 : idx * 0.01,
                              }}
                              className={`group inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D50000] ${
                                isSelected
                                  ? 'border-[#D50000] bg-[#D50000] text-white shadow-[0_8px_20px_rgba(213,0,0,0.22)]'
                                  : 'border-[#E5E5E5] bg-white text-[#111111] hover:border-[#D50000]/45 hover:bg-[#F5F5F5] hover:text-[#D50000]'
                              }`}
                            >
                              <SkillIcon
                                className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                                  isSelected ? 'text-white' : 'text-[#D50000]'
                                }`}
                              />
                              <span>{skill}</span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.section>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* 3. MY DEVELOPMENT APPROACH */}
      <section className="bg-[#F5F5F5] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#D50000] uppercase">
              04 / PROCESS
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#111111] uppercase sm:text-4xl">
              How I Bring Ideas to Life
            </h2>
          </motion.div>

          {/* Horizontal 4-step process on desktop, clean vertical rail on mobile */}
          <div className="relative mt-14">
            {/* Desktop Horizontal Connecting Line */}
            <div
              className="pointer-events-none absolute top-6 right-[12%] left-[12%] hidden h-[1px] bg-[#E5E5E5] md:block"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
              {DEVELOPMENT_APPROACH_STEPS.map((item, idx) => {
                const Icon = APPROACH_ICONS[item.iconKey];
                return (
                  <motion.div
                    key={item.step}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : idx * 0.08,
                    }}
                    className="relative flex items-start gap-4 border-l border-[#E5E5E5] pl-6 md:flex-col md:items-center md:border-l-0 md:pl-0 md:text-center"
                  >
                    {/* Step Icon Circle */}
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D50000]/25 bg-white text-[#D50000] shadow-[0_6px_18px_rgba(213,0,0,0.08)]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#D50000]">
                        {item.step}. {item.title}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#292929]/80">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION */}
      <section className="border-t border-[#E5E5E5]/80 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#111111] uppercase sm:text-4xl">
              Have a Project in Mind?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#666666] sm:text-base">
              Let&apos;s combine technology, creativity, and innovation to build something
              meaningful.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateToSection('gallery')}
                className="font-button group inline-flex items-center gap-2 rounded-xl bg-[#D50000] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(213,0,0,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF2020] hover:shadow-[0_14px_30px_rgba(255,32,32,0.32)]"
              >
                <span>EXPLORE MY PROJECTS</span>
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
