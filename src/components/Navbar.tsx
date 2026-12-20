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
            ? 'border-[#111111]/12 bg-white/92 shadow-[0_10px_35px_rgba(17,17,17,0.08)] backdrop-blur-md'
            : 'border-[#E5E5E5] bg-white/85 shadow-[0_4px_20px_rgba(17,17,17,0.04)] backdrop-blur-md'
        }`}
      >
        {/* Left: AR Monogram + ARAVIND R. */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home', 'Home', true);
          }}
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D50000]"
        >
          <MonogramLogo className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-heading text-base font-bold tracking-[0.06em] text-[#111111] sm:text-lg">
            ARAVIND R<span className="text-[#D50000]">.</span>
          </span>
        </a>

        {/* Center: Navigation Links (Inter Medium) */}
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
                  className={`font-nav relative rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D50000] ${
                    isActive
                      ? 'text-[#D50000]'
                      : 'text-[#292929] hover:bg-[#F5F5F5] hover:text-[#D50000]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#F5F5F5] ring-1 ring-[#D50000]/20"
                    />
                  )}
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#D50000]"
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
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-transparent text-[#292929] transition-all duration-200 hover:border-[#D50000]/25 hover:bg-[#F5F5F5] hover:text-[#D50000] sm:inline-flex"
          >
            <Github className="h-[18px] w-[18px]" />
          </a>

          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-transparent text-[#292929] transition-all duration-200 hover:border-[#D50000]/25 hover:bg-[#F5F5F5] hover:text-[#D50000] sm:inline-flex"
          >
            <Linkedin className="h-[18px] w-[18px]" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="font-button inline-flex items-center gap-2 rounded-xl bg-[#D50000] px-4 py-2 text-xs font-semibold tracking-[0.07em] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF2020] hover:shadow-[0_6px_20px_rgba(213,0,0,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D50000] sm:px-4 sm:text-sm"
          >
            <FileText className="h-4 w-4" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] text-[#111111] transition-colors hover:border-[#D50000]/40 hover:text-[#D50000] lg:hidden"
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
            className="mt-2 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white/95 p-3 shadow-[0_16px_40px_rgba(17,17,17,0.12)] backdrop-blur-md lg:hidden"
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
                      className={`font-nav flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#F5F5F5] text-[#D50000]'
                          : 'text-[#292929] hover:bg-[#F5F5F5]/80 hover:text-[#D50000]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="rounded-full bg-[#D50000]/10 px-2 py-0.5 text-[11px] font-semibold text-[#D50000]">
                          Active
                        </span>
                      ) : item.targetId ? (
                        <span className="text-[11px] font-medium text-[#D50000]">
                          Section
                        </span>
                      ) : (
                        <span className="text-[11px] text-[#666666]">Page</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 flex items-center gap-2 border-t border-[#E5E5E5] pt-3">
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] py-2 text-xs font-medium text-[#111111] hover:text-[#D50000]"
              >
                <Github className="h-4 w-4 text-[#D50000]" />
                <span>GitHub</span>
              </a>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] py-2 text-xs font-medium text-[#111111] hover:text-[#D50000]"
              >
                <Linkedin className="h-4 w-4 text-[#D50000]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
