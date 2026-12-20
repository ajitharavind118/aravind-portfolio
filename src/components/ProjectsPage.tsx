import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Car,
  Check,
  Cog,
  Expand,
  ExternalLink,
  Flame,
  Github,
  Hand,
  Mic,
  Play,
  Radio,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  FEATURED_PROJECT,
  PORTFOLIO_PROJECTS,
  PROJECT_FILTER_OPTIONS,
  PROJECT_GALLERY_ITEMS,
  type PortfolioProject,
  type ProjectFilterCategory,
  type ProjectMediaAsset,
} from '../data/portfolio';

interface ProjectsPageProps {
  onNavigateToSection: (sectionId: 'contact') => void;
  onNotify: (message: string) => void;
}

const PROJECT_ICONS = {
  mic: Mic,
  briefcase: Briefcase,
  sparkles: Sparkles,
  hand: Hand,
  cog: Cog,
  car: Car,
  flame: Flame,
  radio: Radio,
  shield: Shield,
} as const;

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigateToSection,
  onNotify,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('ALL PROJECTS');
  const [featuredMediaIndex, setFeaturedMediaIndex] = useState(0);
  const [detailProject, setDetailProject] = useState<PortfolioProject | null>(null);
  const [lightboxMedia, setLightboxMedia] = useState<{
    items: readonly ProjectMediaAsset[];
    index: number;
    title: string;
  } | null>(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title =
      'Projects — ARAVIND R | AI, Software, Hardware, IoT & Robotics Works';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxMedia) {
        if (e.key === 'Escape') {
          setLightboxMedia(null);
        } else if (e.key === 'ArrowRight') {
          setLightboxMedia((prev) =>
            prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxMedia((prev) =>
            prev
              ? {
                  ...prev,
                  index: (prev.index - 1 + prev.items.length) % prev.items.length,
                }
              : null
          );
        }
        return;
      }
      if (detailProject && e.key === 'Escape') {
        setDetailProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailProject, lightboxMedia]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'ALL PROJECTS') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) =>
      project.filterCategories.includes(activeFilter)
    );
  }, [activeFilter]);

  const showFeaturedInFilter =
    activeFilter === 'ALL PROJECTS' ||
    FEATURED_PROJECT.filterCategories.includes(activeFilter);

  // Dynamically computed from actual project dataset
  const stats = useMemo(() => {
    const allProjects = [FEATURED_PROJECT, ...PORTFOLIO_PROJECTS];
    return [
      {
        label: 'AI & Software Projects',
        count: allProjects.filter((p) => p.filterCategories.includes('AI & SOFTWARE')).length,
      },
      {
        label: 'Hardware Projects',
        count: allProjects.filter((p) => p.filterCategories.includes('HARDWARE')).length,
      },
      {
        label: 'IoT Projects',
        count: allProjects.filter((p) => p.filterCategories.includes('IoT & AUTOMATION')).length,
      },
      {
        label: 'Robotics Projects',
        count: allProjects.filter((p) => p.filterCategories.includes('ROBOTICS')).length,
      },
    ];
  }, []);

  const activeFeaturedAsset =
    FEATURED_PROJECT.gallery[featuredMediaIndex % FEATURED_PROJECT.gallery.length];

  return (
    <article className="bg-white text-[#172B4D]">
      {/* 1. PROJECT HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[#60A5FA]/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#2563EB] uppercase">
              04 / SELECTED WORKS
            </p>

            <h1 className="mt-4 font-['Plus_Jakarta_Sans'] text-4xl font-extrabold tracking-[-0.03em] text-[#102A43] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              PROJECTS THAT TURN IDEAS INTO REALITY.
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-[1.85] text-[#172B4D]/85 sm:text-base">
              Exploring the intersection of software, hardware, artificial intelligence, and
              connected technologies through practical projects and innovative experiments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. PROJECT FILTERS */}
      <section className="border-t border-[#DCE8F5]/80 bg-white pt-10 pb-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#DCE8F5] pb-3"
          >
            {PROJECT_FILTER_OPTIONS.map((filter) => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={selected}
                  className={`relative pb-1 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors focus:outline-none ${
                    selected
                      ? 'text-[#2563EB]'
                      : 'text-[#102A43]/50 hover:text-[#102A43]'
                  }`}
                >
                  {filter}
                  {selected && (
                    <motion.span
                      layoutId="projects-filter-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute right-0 -bottom-[13px] left-0 h-[2px] bg-[#2563EB]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* 3. FEATURED PROJECT – KALM-RA-02 */}
      {showFeaturedInFilter && (
        <section
          aria-label="Featured Project: KALM-RA-02"
          className="bg-[#F5F9FF]/65 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Cinematic Visual Showcase */}
              <div className="lg:col-span-7">
                <div className="group relative overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_rgba(16,42,67,0.1)]">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#102A43]">
                    <img
                      src={activeFeaturedAsset.src}
                      alt={activeFeaturedAsset.caption}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxMedia({
                        items: FEATURED_PROJECT.gallery,
                        index: featuredMediaIndex,
                        title: FEATURED_PROJECT.name,
                      })
                    }
                    aria-label="Open KALM-RA-02 full-screen preview"
                    className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#102A43] shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#2563EB] hover:text-white"
                  >
                    <Expand className="h-4 w-4" />
                  </button>
                </div>

                {/* Thumbnail Strip */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#172B4D]/75">{activeFeaturedAsset.caption}</p>
                  <div className="flex items-center gap-2">
                    {FEATURED_PROJECT.gallery.map((media, idx) => (
                      <button
                        key={media.src}
                        type="button"
                        onClick={() => setFeaturedMediaIndex(idx)}
                        aria-label={`View KALM-RA-02 photo ${idx + 1}`}
                        className={`h-11 w-14 overflow-hidden rounded-lg border-2 transition-all ${
                          idx === featuredMediaIndex
                            ? 'border-[#2563EB] shadow-sm'
                            : 'border-transparent opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={media.src}
                          alt={media.caption}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Editorial Summary */}
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-white px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#2563EB] uppercase">
                  FEATURED PROJECT
                </span>

                <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
                  {FEATURED_PROJECT.name}
                </h2>

                <p className="mt-2 font-mono text-xs font-medium text-[#2563EB]">
                  {FEATURED_PROJECT.category}
                </p>

                <p className="mt-4 text-sm leading-[1.8] text-[#172B4D]/85 sm:text-base">
                  {FEATURED_PROJECT.shortDescription}
                </p>

                <div className="mt-5 border-t border-[#DCE8F5] pt-5">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#102A43]/60 uppercase">
                    Key Features
                  </p>
                  <ul className="mt-3 space-y-2">
                    {FEATURED_PROJECT.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#172B4D]/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setDetailProject(FEATURED_PROJECT)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_10px_25px_rgba(37,99,235,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxMedia({
                        items: FEATURED_PROJECT.gallery,
                        index: featuredMediaIndex,
                        title: FEATURED_PROJECT.name,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-[#DCE8F5] bg-white px-4 py-3 text-xs font-semibold tracking-[0.12em] text-[#102A43] uppercase transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <Expand className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span>Inspect Photos</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. PROJECT SHOWCASE */}
      <section aria-label="Project Showcase" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE8F5] pb-4">
            <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#102A43] sm:text-3xl">
              {activeFilter === 'ALL PROJECTS' ? 'All Selected Projects' : activeFilter}
            </h2>
            <p className="font-mono text-xs text-[#102A43]/60">
              Showing {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const Icon = PROJECT_ICONS[project.iconKey];
                return (
                  <motion.article
                    key={project.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{
                      duration: 0.35,
                      delay: prefersReducedMotion ? 0 : idx * 0.04,
                    }}
                    className="group flex flex-col justify-between border-b border-[#DCE8F5] pb-10"
                  >
                    <div>
                      {/* Clean Visual Preview (Real photo for hardware/IoT/robotics, clean typographic preview for software/AI without fake images) */}
                      <div
                        onClick={() => setDetailProject(project)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setDetailProject(project);
                          }
                        }}
                        className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#DCE8F5]/80 bg-[#F5F9FF] transition-all duration-300 group-hover:border-[#2563EB]/35 group-hover:shadow-[0_18px_40px_rgba(37,99,235,0.09)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        {project.coverImage ? (
                          <>
                            <img
                              src={project.coverImage}
                              alt={project.name}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#102A43]/45 to-transparent" />
                          </>
                        ) : (
                          <div className="flex h-full w-full flex-col justify-between p-6 sm:p-8">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#2563EB]">
                                {project.code}
                              </span>
                              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-xs ring-1 ring-[#DCE8F5]">
                                <Icon className="h-5 w-5" />
                              </span>
                            </div>
                            <div>
                              <p className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#102A43] sm:text-2xl">
                                {project.name}
                              </p>
                              <p className="mt-1 font-mono text-[11px] text-[#102A43]/55">
                                Software Architecture • Visual preview ready for screenshot
                              </p>
                            </div>
                          </div>
                        )}

                        <span className="absolute top-3.5 left-3.5 rounded-full bg-white/92 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#102A43] uppercase shadow-xs backdrop-blur-sm">
                          {project.code}
                        </span>
                      </div>

                      {/* Metadata & Content */}
                      <div className="mt-6">
                        <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2563EB] uppercase">
                          {project.category}
                        </p>

                        <h3 className="mt-2 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#102A43] transition-colors group-hover:text-[#2563EB] sm:text-2xl">
                          {project.name}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#172B4D]/80 sm:text-base">
                          {project.shortDescription}
                        </p>

                        {/* Technology Tags */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[#DCE8F5] bg-[#F5F9FF] px-2.5 py-1 font-mono text-[11px] font-medium text-[#102A43]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setDetailProject(project)}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#102A43] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#2563EB]"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE8F5] px-3.5 py-2.5 text-xs font-semibold text-[#102A43] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNotify(project.githubPlaceholder)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE8F5] px-3.5 py-2.5 text-xs font-medium text-[#102A43]/65 transition-colors hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub (Pending)</span>
                        </button>
                      )}

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#2563EB]/25 bg-[#F5F9FF] px-3.5 py-2.5 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. PROJECT IMAGE GALLERY (Photos + Lab Videos) */}
      <section
        aria-label="Project Media Gallery"
        className="border-t border-[#DCE8F5]/80 bg-[#F5F9FF]/50 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#2563EB] uppercase">
              05 / HARDWARE &amp; LAB ARCHIVE
            </p>
            <h2 className="mt-3 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
              Project Image &amp; Video Gallery
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#172B4D]/75 sm:text-base">
              Real photographs and lab testing videos from robotics builds, IoT sensor
              systems, and embedded prototyping sessions.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECT_GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setLightboxMedia({
                    items: PROJECT_GALLERY_ITEMS,
                    index: idx,
                    title: 'Project Media Gallery',
                  })
                }
                className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-2xl"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#102A43] shadow-sm">
                  <img
                    src={item.type === 'video' && item.poster ? item.poster : item.src}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.type === 'video' ? (
                    <span className="absolute inset-0 flex items-center justify-center bg-[#102A43]/30">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#2563EB] shadow-md transition-transform duration-200 group-hover:scale-110">
                        <Play className="h-4 w-4 fill-current" />
                      </span>
                    </span>
                  ) : (
                    <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#102A43] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
                <p className="mt-3 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#2563EB] uppercase">
                  {item.projectName} • {item.category}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#172B4D]/80">
                  {item.caption}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DEVELOPMENT STATISTICS (Dynamically Calculated) */}
      <section
        aria-label="Development Statistics"
        className="border-t border-[#DCE8F5] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-t-2 border-[#102A43] pt-5">
                <p className="font-['Plus_Jakarta_Sans'] text-3xl font-extrabold text-[#2563EB] sm:text-4xl">
                  {String(stat.count).padStart(2, '0')}
                </p>
                <p className="mt-2 font-mono text-xs font-semibold tracking-[0.12em] text-[#102A43] uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION */}
      <section className="border-t border-[#DCE8F5]/80 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
              HAVE AN IDEA? LET&apos;S BUILD IT.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#172B4D]/75 sm:text-base">
              I&apos;m always excited to explore new technologies, collaborate on innovative
              ideas, and develop meaningful real-world solutions.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateToSection('contact')}
                className="group inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_10px_25px_rgba(37,99,235,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_14px_30px_rgba(37,99,235,0.32)]"
              >
                <span>CONTACT ME</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-[#102A43]/20 bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#102A43] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:bg-[#F5F9FF] hover:text-[#2563EB]"
              >
                <Github className="h-4 w-4 text-[#2563EB]" />
                <span>VIEW MY GITHUB</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#102A43]/50 group-hover:text-[#2563EB]" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECT DETAIL MODAL (All 8 Required Sections) */}
      <AnimatePresence>
        {detailProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailProject(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#102A43]/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={detailProject.name}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#DCE8F5] bg-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#DCE8F5] bg-[#F5F9FF] px-6 py-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#2563EB] uppercase">
                    {detailProject.code} • {detailProject.category}
                  </p>
                  <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#102A43] sm:text-2xl">
                    {detailProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailProject(null)}
                  aria-label="Close project details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DCE8F5] bg-white text-[#102A43] transition-colors hover:bg-[#102A43] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="space-y-7 overflow-y-auto p-6 text-sm text-[#172B4D]">
                {/* 1. Problem Statement & 2. Proposed Solution */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="border-l-2 border-[#2563EB] pl-4">
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2563EB] uppercase">
                      1. Problem Statement
                    </h4>
                    <p className="mt-2 leading-relaxed text-[#172B4D]/85">
                      {detailProject.problemStatement}
                    </p>
                  </div>
                  <div className="border-l-2 border-[#102A43] pl-4">
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#102A43] uppercase">
                      2. Proposed Solution
                    </h4>
                    <p className="mt-2 leading-relaxed text-[#172B4D]/85">
                      {detailProject.proposedSolution}
                    </p>
                  </div>
                </div>

                {/* 3. Working Principle */}
                <div>
                  <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2563EB] uppercase">
                    3. Working Principle
                  </h4>
                  <p className="mt-2 leading-relaxed text-[#172B4D]/85">
                    {detailProject.workingPrinciple}
                  </p>
                </div>

                {/* 4. Technologies Used & 5. Key Features */}
                <div className="grid grid-cols-1 gap-6 border-t border-[#F1F7FC] pt-6 md:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2563EB] uppercase">
                      4. Technologies Used
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {detailProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#DCE8F5] bg-[#F5F9FF] px-3 py-1 font-mono text-xs font-medium text-[#102A43]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {detailProject.technologiesNote && (
                      <p className="mt-2.5 text-xs text-[#172B4D]/55">
                        {detailProject.technologiesNote}
                      </p>
                    )}
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2563EB] uppercase">
                      5. {detailProject.featuresTitle}
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {detailProject.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 6. Project Gallery */}
                <div className="border-t border-[#F1F7FC] pt-6">
                  <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2563EB] uppercase">
                    6. Project Gallery
                  </h4>
                  {detailProject.gallery.length > 0 ? (
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {detailProject.gallery.map((asset, idx) => (
                        <button
                          key={asset.src}
                          type="button"
                          onClick={() =>
                            setLightboxMedia({
                              items: detailProject.gallery,
                              index: idx,
                              title: detailProject.name,
                            })
                          }
                          className="group relative overflow-hidden rounded-xl border border-[#DCE8F5] bg-[#102A43] text-left"
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden">
                            <img
                              src={
                                asset.type === 'video' && asset.poster
                                  ? asset.poster
                                  : asset.src
                              }
                              alt={asset.caption}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {asset.type === 'video' && (
                              <span className="absolute inset-0 flex items-center justify-center bg-[#102A43]/35">
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2563EB]">
                                  <Play className="h-4 w-4 fill-current" />
                                </span>
                              </span>
                            )}
                          </div>
                          <div className="bg-white px-3 py-2 text-xs text-[#172B4D]/80">
                            {asset.caption}
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-3 rounded-xl border border-dashed border-[#DCE8F5] bg-[#F5F9FF]/60 p-4 text-xs text-[#172B4D]/65">
                      Editable placeholder — add screenshots or demo media for{' '}
                      <strong>{detailProject.name}</strong> inside{' '}
                      <code className="font-mono text-[#2563EB]">src/data/portfolio.ts</code>.
                    </div>
                  )}
                </div>

                {/* 7. GitHub Repository & 8. Live Demonstration */}
                <div className="grid grid-cols-1 gap-4 border-t border-[#F1F7FC] pt-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#DCE8F5] bg-[#F5F9FF]/55 p-4">
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#102A43] uppercase">
                      7. GitHub Repository
                    </h4>
                    {detailProject.githubUrl ? (
                      <a
                        href={detailProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB] hover:underline"
                      >
                        <Github className="h-4 w-4" />
                        <span>Open Repository</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <p className="mt-2 text-xs leading-relaxed text-[#172B4D]/70">
                        {detailProject.githubPlaceholder}
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-[#DCE8F5] bg-[#F5F9FF]/55 p-4">
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#102A43] uppercase">
                      8. Live Demonstration
                    </h4>
                    {detailProject.liveDemoUrl ? (
                      <a
                        href={detailProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB] hover:underline"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Open Live Demo</span>
                      </a>
                    ) : (
                      <p className="mt-2 text-xs leading-relaxed text-[#172B4D]/70">
                        {detailProject.liveDemoPlaceholder}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL-SCREEN IMAGE & VIDEO PREVIEW LIGHTBOX */}
      <AnimatePresence>
        {lightboxMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxMedia(null)}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-white/96 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxMedia.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl items-center justify-between"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                  {String(lightboxMedia.index + 1).padStart(2, '0')} /{' '}
                  {String(lightboxMedia.items.length).padStart(2, '0')}
                </p>
                <h3 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#102A43]">
                  {lightboxMedia.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {lightboxMedia.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxMedia((prev) =>
                          prev
                            ? {
                                ...prev,
                                index:
                                  (prev.index - 1 + prev.items.length) %
                                  prev.items.length,
                              }
                            : null
                        )
                      }
                      aria-label="Previous media"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE8F5] bg-white text-[#102A43] hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxMedia((prev) =>
                          prev
                            ? { ...prev, index: (prev.index + 1) % prev.items.length }
                            : null
                        )
                      }
                      aria-label="Next media"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE8F5] bg-white text-[#102A43] hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxMedia(null)}
                  aria-label="Close preview"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#102A43] text-white hover:bg-[#2563EB]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {(() => {
              const current = lightboxMedia.items[lightboxMedia.index];
              if (!current) return null;
              return (
                <>
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="mx-auto my-4 flex max-h-[72vh] w-full max-w-5xl items-center justify-center"
                  >
                    {current.type === 'video' ? (
                      <video
                        key={current.src}
                        src={current.src}
                        poster={current.poster}
                        controls
                        autoPlay
                        playsInline
                        className="max-h-[70vh] w-auto rounded-2xl shadow-[0_24px_60px_rgba(16,42,67,0.14)]"
                      />
                    ) : (
                      <img
                        src={current.src}
                        alt={current.caption}
                        className="max-h-[70vh] w-auto rounded-2xl object-contain shadow-[0_24px_60px_rgba(16,42,67,0.14)]"
                      />
                    )}
                  </div>
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="mx-auto max-w-3xl text-center text-sm text-[#172B4D]/80"
                  >
                    {current.caption}
                  </div>
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};
