import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FileText, Github, Linkedin, Menu, X } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS } from '../data/portfolio';
import { MonogramLogo } from './MonogramLogo';

interface NavbarProps {
  currentPage: 'home' | 'about' | 'experience' | 'skills' | 'projects';
  onNavigatePage: (
    page: 'home' | 'about' | 'experience' | 'skills' | 'projects',
    sectionId?: string
  ) => void;
  onOpenResume: () => void;
  onNotifyPlaceholder: (message: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigatePage,
  onOpenResume,
  onNotifyPlaceholder,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeNav = currentPage;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (
    id: string,
    label: string,
    isCurrentPage?: boolean,
    targetId?: string
  ) => {
    setMobileOpen(false);
    if (
      id === 'home' ||
      id === 'about' ||
      id === 'experience' ||
      id === 'skills' ||
      id === 'projects'
    ) {
      onNavigatePage(id);
      return;
    }
    if (targetId) {
      onNavigatePage('home', targetId);
      return;
    }
    if (isCurrentPage) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      return;
    }
    const pageLabel =
      currentPage === 'about'
        ? 'About'
        : currentPage === 'experience'
          ? 'Experience'
          : currentPage === 'skills'
            ? 'Skills'
            : currentPage === 'projects'
              ? 'Projects'
              : 'Home';
    onNotifyPlaceholder(
      `${label} page is planned for the next build stage — currently presenting the ${pageLabel} Page.`
    );
  };

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary Navigation"
        className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border-[#2563EB]/15 bg-white/90 shadow-[0_10px_35px_rgba(16,42,67,0.08)] backdrop-blur-md'
            : 'border-[#DCE8F5] bg-white/80 shadow-[0_4px_20px_rgba(16,42,67,0.04)] backdrop-blur-md'
        }`}
      >
        {/* Left: AR Monogram + ARAVIND R. */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home', 'Home', true);
          }}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xl"
        >
          <MonogramLogo className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-['Plus_Jakarta_Sans'] text-sm font-bold tracking-[0.06em] text-[#102A43] sm:text-base">
            ARAVIND R<span className="text-[#2563EB]">.</span>
          </span>
        </a>

        {/* Center: Navigation Links (6 balanced links) */}
        <ul className="hidden items-center gap-1.5 lg:flex xl:gap-2.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() =>
                    handleNavClick(item.id, item.label, item.isCurrentPage, item.targetId)
                  }
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isActive
                      ? 'text-[#2563EB]'
                      : 'text-[#172B4D]/75 hover:bg-[#F1F7FC] hover:text-[#102A43]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#F1F7FC] ring-1 ring-[#2563EB]/20"
                    />
                  )}
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#2563EB]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right: Social Icons + Resume Button + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-transparent text-[#102A43]/75 transition-all duration-200 hover:border-[#2563EB]/20 hover:bg-[#F1F7FC] hover:text-[#2563EB] sm:inline-flex"
          >
            <Github className="h-[18px] w-[18px]" />
          </a>

          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-transparent text-[#102A43]/75 transition-all duration-200 hover:border-[#2563EB]/20 hover:bg-[#F1F7FC] hover:text-[#2563EB] sm:inline-flex"
          >
            <Linkedin className="h-[18px] w-[18px]" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-xl bg-[#102A43] px-3.5 py-2 text-xs font-semibold tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:shadow-[0_6px_20px_rgba(37,99,235,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] sm:px-4 sm:text-sm"
          >
            <FileText className="h-4 w-4" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE8F5] bg-[#F1F7FC] text-[#102A43] transition-colors hover:border-[#2563EB]/30 hover:text-[#2563EB] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-2 overflow-hidden rounded-2xl border border-[#DCE8F5] bg-white/95 p-3 shadow-[0_16px_40px_rgba(16,42,67,0.1)] backdrop-blur-md lg:hidden"
          >
            <ul className="grid grid-cols-1 gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() =>
                        handleNavClick(item.id, item.label, item.isCurrentPage, item.targetId)
                      }
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#F1F7FC] text-[#2563EB]'
                          : 'text-[#172B4D] hover:bg-[#F1F7FC]/70'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="rounded-full bg-[#2563EB]/10 px-2 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                          Active
                        </span>
                      ) : item.targetId ? (
                        <span className="text-[11px] font-medium text-[#2563EB]">
                          Section
                        </span>
                      ) : (
                        <span className="text-[11px] text-[#102A43]/45">Next stage</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 flex items-center gap-2 border-t border-[#DCE8F5] pt-3">
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE8F5] bg-[#F1F7FC] py-2 text-xs font-medium text-[#102A43]"
              >
                <Github className="h-4 w-4 text-[#2563EB]" />
                <span>GitHub</span>
              </a>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE8F5] bg-[#F1F7FC] py-2 text-xs font-medium text-[#102A43]"
              >
                <Linkedin className="h-4 w-4 text-[#2563EB]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
