import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'Work', href: '#projects' },
  { label: 'Capabilities', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Activities', href: '#activities' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768 && mobileMenuOpen) {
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
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const sections = navItems.map((item) => item.href.substring(1));

      if (
        window.scrollY > 100 &&
        window.innerHeight + Math.round(window.scrollY) >=
          document.documentElement.scrollHeight - 40
      ) {
        setActiveSection(sections[sections.length - 1]);
        return;
      }

      const scrollPos = window.scrollY + 140;
      let matched = '';

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          matched = sections[i];
          break;
        }
      }

      setActiveSection(matched);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 bg-canvas/90 backdrop-blur-md transition-all duration-200 ${
        isScrolled
          ? 'border-b border-content-border py-3'
          : 'border-b border-transparent py-4'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-brandCobalt focus:text-white focus:text-xs focus:font-mono focus:font-medium"
      >
        Skip to content
      </a>

      <div className="studio-container">
        <div className="flex items-center justify-between">
          {/* Minimal Brand Identity */}
          <a
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 rounded-full pr-2"
            aria-label="Asliddin Choriyev - Back to top"
          >
            <div className="w-8 h-8 rounded-full bg-canvas border border-brandCyan/35 group-hover:border-brandCyan/75 shadow-[0_0_14px_-3px_rgba(0,140,255,0.5)] flex items-center justify-center overflow-hidden transition-all shrink-0">
              <img
                src="./images/circleLogo.png"
                alt="Asliddin Choriyev logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[13.5px] font-medium tracking-[-0.015em] text-content-primary group-hover:text-brandIce transition-colors">
              Asliddin Choriyev
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-[13px] px-3 py-1.5 rounded-full transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50 ${
                    isActive
                      ? 'text-brandIce bg-brandCobalt/22 border border-brandCyan/30 font-medium shadow-[inset_0_1px_0_rgba(0,232,252,0.2)]'
                      : 'text-content-secondary hover:text-content-primary hover:bg-brandCobalt/10 border border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Button */}
          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-medium px-3.5 py-1.5 rounded-full brand-cta focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full bg-[#0E1627] border border-brandCyan/25 text-content-secondary hover:text-brandCyan focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
          className="md:hidden bg-[#0A101D] border-b border-content-border px-6 py-5 drawer-enter"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm py-2.5 px-3 rounded-xl transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-brandCobalt/20 border border-brandCyan/25 text-brandIce font-medium'
                      : 'text-content-secondary hover:text-content-primary hover:bg-brandCobalt/10'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-brandCyan/70" aria-hidden="true">&rarr;</span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
