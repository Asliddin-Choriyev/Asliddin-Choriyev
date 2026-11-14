import React from 'react';
import { socialLinks } from '../../data/socials';
import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, TelegramIcon, EmailIcon } from './Icons';

export const Footer: React.FC = () => {
  const getIcon = (platform: string) => {
    switch (platform) {
      case 'GitHub':
        return <GitHubIcon className="w-4 h-4" />;
      case 'LinkedIn':
        return <LinkedInIcon className="w-4 h-4" />;
      case 'Telegram':
        return <TelegramIcon className="w-4 h-4" />;
      case 'Email':
        return <EmailIcon className="w-4 h-4" />;
      default:
        return <ArrowUpRight className="w-4 h-4" />;
    }
  };

  return (
    <footer className="border-t border-content-border bg-surface-subtle pt-16 pb-12 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-content-border">
          {/* Identity & Core Philosophy */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface-card border border-content-border flex items-center justify-center">
                <span className="font-mono font-bold text-xs text-accent">AC</span>
              </div>
              <span className="font-bold text-base tracking-tight text-content-primary">
                Asliddin Choriyev
              </span>
            </div>
            <p className="text-sm text-content-secondary max-w-md leading-relaxed">
              Foundation Digital Technologies &bull; IT for Business at UDEA in academic partnership with Coventry University, UK. Exploring the intersection of business strategy, software architecture, and artificial intelligence.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-card border border-content-border font-mono text-[11px] text-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-emeraldAccent animate-pulse" />
              <span>Available for academic collaboration & internships</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-content-muted">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-content-secondary hover:text-accent transition-colors">
                  About Philosophy
                </a>
              </li>
              <li>
                <a href="#education" className="text-content-secondary hover:text-accent transition-colors">
                  Education & Modules
                </a>
              </li>
              <li>
                <a href="#projects" className="text-content-secondary hover:text-accent transition-colors">
                  Projects & Case Studies
                </a>
              </li>
              <li>
                <a href="#skills" className="text-content-secondary hover:text-accent transition-colors">
                  Competency Matrix
                </a>
              </li>
              <li>
                <a href="#activities" className="text-content-secondary hover:text-accent transition-colors">
                  Activities & Certifications
                </a>
              </li>
              <li>
                <a href="#insights" className="text-content-secondary hover:text-accent transition-colors">
                  Development Journal
                </a>
              </li>
              <li>
                <a href="#contact" className="text-content-secondary hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Verified Channels */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-content-muted">
              Connect
            </h4>
            <div className="flex flex-col space-y-2">
              {socialLinks.map((item) => (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-content-secondary hover:text-content-primary transition-colors group"
                >
                  <span className="p-1 rounded bg-surface-card border border-content-border text-content-muted group-hover:text-accent group-hover:border-accent/40 transition-colors">
                    {getIcon(item.platform)}
                  </span>
                  <span>{item.platform}</span>
                  <span className="text-xs font-mono text-content-muted">({item.handle})</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-content-muted">
          <div>
            &copy; {new Date().getFullYear()} Asliddin Choriyev. Designed with analytical rigor.
          </div>
          <div className="flex items-center gap-4">
            <span>Built with React + TypeScript + Tailwind</span>
            <span>&bull;</span>
            <a href="#" className="hover:text-content-secondary transition-colors">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
