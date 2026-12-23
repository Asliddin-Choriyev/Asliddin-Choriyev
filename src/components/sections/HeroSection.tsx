import React from 'react';
import { profileData } from '../../data/profile';
import { Button } from '../common/Button';
import { GitHubIcon, TelegramIcon } from '../common/Icons';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-28 pb-10 md:pt-36 md:pb-16 overflow-hidden">
      {/* Subtle Architectural Grid & Top Light Wash */}
      <div
        className="architectural-backdrop absolute inset-x-0 top-0 h-[540px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl space-y-7">
          {/* Minimal Mono Kicker */}
          <div className="hero-reveal inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-content-secondary">
            <span className="w-1.5 h-1.5 rounded-full bg-emeraldAccent" aria-hidden="true" />
            <span>{profileData.location}</span>
            <span className="text-white/20" aria-hidden="true">/</span>
            <span>{profileData.role}</span>
          </div>

          {/* Editorial Display Heading */}
          <div className="hero-reveal-delay-1 space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-[3.65rem] font-semibold tracking-[-0.04em] text-content-primary leading-[1.06]">
              Building mobile apps, Python bots, and{' '}
              <span className="font-serif italic font-normal text-content-secondary tracking-[-0.01em]">
                crafted web interfaces.
              </span>
            </h1>

            <p className="text-[15px] sm:text-base text-content-secondary leading-[1.72] max-w-2xl">
              I&rsquo;m <strong className="text-content-primary font-medium">{profileData.name}</strong> &mdash; a developing software developer studying{' '}
              {profileData.programme} at UDEA in collaboration with {profileData.collaborator}. I build offline-first React Native apps, asynchronous Telegram bots, FastAPI data services, and React/TypeScript web applications.
            </p>
          </div>

          {/* Action Row */}
          <div className="hero-reveal-delay-2 flex flex-wrap items-center gap-3 pt-1">
            <Button
              variant="primary"
              size="lg"
              href="#projects"
              icon={<ArrowDownRight className="w-4 h-4" />}
              iconPosition="right"
            >
              Selected Work
            </Button>

            <Button
              variant="secondary"
              size="lg"
              href="#contact"
            >
              Get in Touch
            </Button>

            <div className="hidden sm:block w-px h-5 bg-white/10 mx-1" aria-hidden="true" />

            <div className="flex items-center gap-1.5">
              <a
                href="https://github.com/Asliddin-Choriyev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono text-content-secondary hover:text-content-primary hover:bg-white/[0.05] transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-content-muted" aria-hidden="true" />
              </a>

              <a
                href="https://t.me/Asliddin_Choriyev_Portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono text-content-secondary hover:text-content-primary hover:bg-white/[0.05] transition-colors"
              >
                <TelegramIcon className="w-3.5 h-3.5" />
                <span>Telegram</span>
                <ArrowUpRight className="w-3 h-3 text-content-muted" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Architectural 4-Column Spec Strip */}
        <dl className="hero-reveal-delay-2 mt-14 md:mt-20 border-y border-content-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-content-border">
          <div className="py-4 sm:px-5 first:sm:pl-0">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-content-muted">
              01 / Core Focus
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-content-primary">
              Web, Mobile &amp; Bot Engineering
            </dd>
          </div>

          <div className="py-4 sm:px-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-content-muted">
              02 / Web &amp; Mobile
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-content-primary">
              React &bull; React Native &bull; Expo &bull; TS
            </dd>
          </div>

          <div className="py-4 sm:px-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-content-muted">
              03 / Backend &amp; Data
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-content-primary">
              Python &bull; FastAPI &bull; aiogram &bull; SQLite
            </dd>
          </div>

          <div className="py-4 sm:px-5 last:sm:pr-0">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-content-muted">
              04 / Education
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-content-primary">
              UDEA &times; Coventry University
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
