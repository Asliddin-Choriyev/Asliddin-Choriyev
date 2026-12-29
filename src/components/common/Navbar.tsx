import React, { useState, useEffect, useMemo } from 'react';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  currentView?: 'home' | 'cv' | 'not-found';
}

export const Navbar: React.FC<NavbarProps> = ({ currentView = 'home' }) => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const navItems = useMemo(
    () => [
      { id: 'projects', label: t.nav.items.projects, href: '#projects' },
      { id: 'skills', label: t.nav.items.skills, href: '#skills' },
      { id: 'about', label: t.nav.items.about, href: '#about' },
      { id: 'education', label: t.nav.items.education, href: '#education' },
      { id: 'cv', label: t.nav.items.cv, href: '#/cv', isRoute: true },
      { id: 'contact', label: t.nav.items.contact, href: '#contact' },
    ],
    [t]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (currentView !== 'home') {
      setActiveSection(currentView === 'cv' ? 'cv' : '');
      const handleSimpleScroll = () => setIsScrolled(window.scrollY > 16);
      handleSimpleScroll();
      window.addEventListener('scroll', handleSimpleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleSimpleScroll);
    }

    const sectionIds = ['projects', 'skills', 'about', 'education', 'contact'];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      if (
        window.scrollY > 100 &&
        window.innerHeight + Math.round(window.scrollY) >=
          document.documentElement.scrollHeight - 40
      ) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      const scrollPos = window.scrollY + 150;
      let matched = '';

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPos) {
            matched = sectionIds[i];
            break;
          }
        }
      }

      setActiveSection(matched);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  return (
    <header
      className={`print-hidden fixed top-0 left-0 right-0 z-40 bg-canvas/90 backdrop-blur-md transition-all duration-200 ${
        isScrolled
          ? 'border-b border-content-border py-3'
          : 'border-b border-transparent py-4'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-brandCobalt focus:text-white focus:text-xs focus:font-mono focus:font-medium"
      >
        {t.nav.skipToContent}
      </a>

      <div className="studio-container">
        <div className="flex items-center justify-between gap-2 min-w-0">
          {/* Brand Identity */}
          <a
            href="#"
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 rounded-full pr-1 sm:pr-2"
            aria-label={t.nav.backToTopAria}
          >
            <div className="w-8 h-8 rounded-full bg-canvas border border-brandCyan/35 group-hover:border-brandCyan/75 shadow-[0_0_14px_-3px_rgba(0,140,255,0.5)] flex items-center justify-center overflow-hidden transition-all shrink-0">
              <img
                src="./images/circleLogo.png"
                alt={t.nav.logoAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[13.5px] font-medium tracking-[-0.015em] text-content-primary group-hover:text-brandIce transition-colors truncate">
              Asliddin Choriyev
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label={t.nav.primaryNavAria} className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1 text-[12.5px] xl:text-[13px] px-2.5 xl:px-3 py-1.5 rounded-full transition-all duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50 ${
                    isActive
                      ? 'text-brandIce bg-brandCobalt/22 border border-brandCyan/30 font-medium shadow-[inset_0_1px_0_rgba(0,232,252,0.2)]'
                      : 'text-content-secondary hover:text-content-primary hover:bg-brandCobalt/10 border border-transparent'
                  }`}
                >
                  {item.isRoute && (
                    <FileText className="w-3 h-3 text-brandCyan/85" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Language Switcher, Desktop CTA & Mobile Menu Button */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <LanguageSwitcher compact />

            <a
              href="#contact"
              className="hidden sm:inline-flex lg:hidden xl:inline-flex items-center gap-1 text-xs font-medium px-3.5 py-1.5 rounded-full brand-cta whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full bg-[#0E1627] border border-brandCyan/25 text-content-secondary hover:text-brandCyan focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50 shrink-0"
              aria-label={mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#0A101D] border-b border-content-border px-4 sm:px-6 py-4 max-h-[calc(100vh-4rem)] overflow-y-auto drawer-enter"
        >
          <nav aria-label={t.nav.mobileNavAria} className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm py-2.5 px-3 rounded-xl transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-brandCobalt/20 border border-brandCyan/25 text-brandIce font-medium'
                      : 'text-content-secondary hover:text-content-primary hover:bg-brandCobalt/10'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {item.isRoute && (
                      <FileText className="w-3.5 h-3.5 text-brandCyan" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono text-xs text-brandCyan/70" aria-hidden="true">
                    &rarr;
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
