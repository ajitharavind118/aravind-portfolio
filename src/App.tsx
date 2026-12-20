import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { ContactSection } from './components/ContactSection';
import { CreativeGallerySection } from './components/CreativeGallerySection';
import { ExperiencePage } from './components/ExperiencePage';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HighlightBadges } from './components/HighlightBadges';
import { ConnectModal, ResumeModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectsPage } from './components/ProjectsPage';
import { SkillsPage } from './components/SkillsPage';
import { TechMarquee } from './components/TechMarquee';
import { WhatIDo } from './components/WhatIDo';

type PageRoute = 'home' | 'about' | 'experience' | 'skills' | 'projects';

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path === '/about' || hash === '#about') return 'about';
  if (path === '/experience' || hash === '#experience') return 'experience';
  if (path === '/skills' || hash === '#skills') return 'skills';
  if (path === '/projects' || hash === '#projects') return 'projects';
  return 'home';
}

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [pendingScrollTarget, setPendingScrollTarget] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);
  const [galleryFilterHint, setGalleryFilterHint] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (currentPage === 'home' && pendingScrollTarget) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(pendingScrollTarget);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setPendingScrollTarget(null);
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [currentPage, pendingScrollTarget]);

  const handleNavigatePage = useCallback(
    (page: PageRoute, sectionId?: string) => {
      const targetUrl =
        page === 'about'
          ? '/about'
          : page === 'experience'
            ? '/experience'
            : page === 'skills'
              ? '/skills'
              : page === 'projects'
                ? '/projects'
                : '/';
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }

      if (page === 'home' && sectionId) {
        if (currentPage === 'home') {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else {
          setCurrentPage('home');
          setPendingScrollTarget(sectionId);
        }
        return;
      }

      setPendingScrollTarget(null);
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPage]
  );

  const handleNotifyPlaceholder = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3400);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#172B4D]">
        {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

        <Navbar
          currentPage={currentPage}
          onNavigatePage={handleNavigatePage}
          onOpenResume={() => setResumeOpen(true)}
          onNotifyPlaceholder={handleNotifyPlaceholder}
        />

        <main id="main-content">
          {currentPage === 'about' ? (
            <AboutPage
              onNavigateToSection={(sectionId) => handleNavigatePage('home', sectionId)}
            />
          ) : currentPage === 'experience' ? (
            <ExperiencePage
              onNavigateToSection={(sectionId) => handleNavigatePage('home', sectionId)}
            />
          ) : currentPage === 'skills' ? (
            <SkillsPage
              onNavigateToSection={(sectionId) => handleNavigatePage('home', sectionId)}
            />
          ) : currentPage === 'projects' ? (
            <ProjectsPage
              onNavigateToSection={(sectionId) => handleNavigatePage('home', sectionId)}
              onNotify={handleNotifyPlaceholder}
            />
          ) : (
            <>
              <Hero
                onOpenResume={() => setResumeOpen(true)}
                onOpenConnect={() => handleNavigatePage('home', 'contact')}
              />

              <HighlightBadges />

              <TechMarquee />

              <WhatIDo onSelectFocus={(focusId) => setGalleryFilterHint(focusId)} />

              <CreativeGallerySection externalFilterHint={galleryFilterHint} />

              <ContactSection
                onOpenResume={() => setResumeOpen(true)}
                onNotify={handleNotifyPlaceholder}
              />
            </>
          )}
        </main>

        <Footer onNotifyPlaceholder={handleNotifyPlaceholder} />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        <ConnectModal
          open={connectOpen}
          onClose={() => setConnectOpen(false)}
          onNotifyPlaceholder={handleNotifyPlaceholder}
        />

        {/* Subtle Non-Intrusive Feedback Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              role="status"
              aria-live="polite"
              className="fixed right-4 bottom-5 left-4 z-[105] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-[#2563EB]/25 bg-white/95 px-4 py-3 text-xs font-medium text-[#102A43] shadow-[0_14px_38px_rgba(16,42,67,0.16)] backdrop-blur-md sm:right-6 sm:left-auto sm:text-sm"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F1F7FC] text-[#2563EB]">
                <Info className="h-4 w-4" />
              </span>
              <span className="leading-snug">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
