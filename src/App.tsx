import React, { useEffect, useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { AboutSection } from './components/sections/AboutSection';
import { EducationSection } from './components/sections/EducationSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/common/Footer';
import { CvPage } from './components/cv/CvPage';
import { NotFoundPage } from './components/common/NotFoundPage';
import { useLanguage } from './i18n';

type AppView = 'home' | 'cv' | 'not-found';

const VALID_SECTION_ANCHORS = new Set([
  '',
  '#',
  '#main-content',
  '#projects',
  '#skills',
  '#about',
  '#education',
  '#contact',
]);

function resolveView(): AppView {
  if (typeof window === 'undefined') return 'home';

  const pathname = window.location.pathname;
  const hash = window.location.hash.trim();

  if (hash === '#/cv' || hash.startsWith('#/cv?') || pathname === '/cv' || pathname === '/cv/') {
    return 'cv';
  }

  const isRootPath = pathname === '/' || pathname.endsWith('/index.html');
  if (!isRootPath) {
    return 'not-found';
  }

  if (hash.startsWith('#/projects/')) {
    return 'home';
  }

  if (hash.startsWith('#/')) {
    return 'not-found';
  }

  if (VALID_SECTION_ANCHORS.has(hash)) {
    return 'home';
  }

  // Unknown plain anchor on root still shows home unless prefixed with #/
  return 'home';
}

const App: React.FC = () => {
  const { t } = useLanguage();
  const [view, setView] = useState<AppView>(resolveView);

  useEffect(() => {
    const handleRouteChange = () => {
      const nextView = resolveView();
      setView(nextView);

      const hash = window.location.hash.trim();
      if (nextView === 'cv' || nextView === 'not-found') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (hash && VALID_SECTION_ANCHORS.has(hash) && hash !== '#' && hash !== '#main-content') {
        requestAnimationFrame(() => {
          const el = document.querySelector(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        });
      }
    };

    handleRouteChange();
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  useEffect(() => {
    const title =
      view === 'cv'
        ? t.meta.cvTitle
        : view === 'not-found'
          ? t.meta.notFoundTitle
          : t.meta.homeTitle;

    document.title = title;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute('content', title);
    }
  }, [view, t]);

  return (
    <div className="studio-rails min-h-screen bg-canvas text-content-primary flex flex-col selection:bg-brandCobalt/35 selection:text-white">
      <Navbar currentView={view} />

      <main id="main-content" className="flex-grow min-w-0 w-full">
        {view === 'cv' ? (
          <CvPage />
        ) : view === 'not-found' ? (
          <NotFoundPage />
        ) : (
          <>
            <HeroSection />
            <ProjectsSection />
            <SkillsSection />
            <AboutSection />
            <div className="border-t border-content-border py-16 md:py-24">
              <div className="studio-container grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-stretch">
                <EducationSection fullWidth />
              </div>
            </div>
            <ContactSection />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
