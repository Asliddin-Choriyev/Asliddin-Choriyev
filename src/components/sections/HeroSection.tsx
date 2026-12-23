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
        className="architectural-backdrop absolute inset-x-0 top-0 h-[560px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="studio-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-end">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="hero-reveal inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-content-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-brandCyan shadow-[0_0_10px_rgba(0,232,252,0.8)]" aria-hidden="true" />
              <span>{profileData.location}</span>
              <span className="text-brandCyan/35" aria-hidden="true">/</span>
              <span className="text-brandIce/90">{profileData.role}</span>
            </div>

            <div className="hero-reveal-delay-1 space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem] font-semibold tracking-[-0.04em] text-content-primary leading-[1.05]">
                Building mobile apps, Python bots, and{' '}
                <span className="font-serif italic font-normal brand-serif-accent tracking-[-0.01em]">
                  crafted web interfaces.
                </span>
              </h1>

              <p className="text-[15px] sm:text-base text-content-secondary leading-[1.72] max-w-2xl">
                I&rsquo;m <strong className="text-content-primary font-medium">{profileData.name}</strong> &mdash; a developing software developer studying{' '}
                {profileData.programme} at UDEA in collaboration with {profileData.collaborator}. I build offline-first React Native apps, asynchronous Telegram bots, FastAPI data services, and React/TypeScript web applications.
              </p>
            </div>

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

              <div className="hidden sm:block w-px h-5 bg-brandCyan/20 mx-1" aria-hidden="true" />

              <div className="flex items-center gap-1.5">
                <a
                  href="https://github.com/Asliddin-Choriyev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono text-content-secondary hover:text-brandIce hover:bg-brandCobalt/15 border border-transparent hover:border-brandCyan/25 transition-all"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-brandCyan/60" aria-hidden="true" />
                </a>

                <a
                  href="https://t.me/Asliddin_Choriyev_Portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono text-content-secondary hover:text-brandIce hover:bg-brandCobalt/15 border border-transparent hover:border-brandCyan/25 transition-all"
                >
                  <TelegramIcon className="w-3.5 h-3.5" />
                  <span>Telegram</span>
                  <ArrowUpRight className="w-3 h-3 text-brandCyan/60" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Widescreen Build Index Ledger */}
          <div className="lg:col-span-5 hero-reveal-delay-2">
            <div className="rounded-2xl specular-surface brand-top-beam overflow-hidden p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-content-border font-mono text-[11px]">
                <span className="uppercase tracking-[0.15em] text-content-secondary">
                  Engineering Index
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-brandCobalt/20 border border-brandCyan/25 text-brandCyan whitespace-nowrap shrink-0">
                  06 Verified Builds
                </span>
              </div>

              <div className="divide-y divide-content-border text-sm">
                <a
                  href="#/projects/quizbot-telegram-assessment-bot"
                  className="py-3.5 first:pt-0 flex items-start justify-between gap-4 group"
                >
                  <div className="space-y-1">
                    <span className="block font-medium text-content-primary group-hover:text-brandIce transition-colors">
                      Telegram Bot Architecture
                    </span>
                    <span className="block font-mono text-xs text-content-muted">
                      QuizBot &bull; UDEA Edulab LMS Bot (aiogram 3, PTB 22)
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-content-muted group-hover:text-brandCyan shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>

                <a
                  href="#/projects/quran-karim-mobile-app"
                  className="py-3.5 flex items-start justify-between gap-4 group"
                >
                  <div className="space-y-1">
                    <span className="block font-medium text-content-primary group-hover:text-brandIce transition-colors">
                      Cross-Platform Mobile Apps
                    </span>
                    <span className="block font-mono text-xs text-content-muted">
                      Qur&rsquo;on Karim &bull; DayOS Mobile (React Native, Expo, SQLite)
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-content-muted group-hover:text-brandCyan shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>

                <a
                  href="#/projects/uzex-ai-commodity-analytics"
                  className="py-3.5 last:pb-0 flex items-start justify-between gap-4 group"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-content-primary group-hover:text-brandIce transition-colors">
                        Applied AI &amp; Web Systems
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emeraldAccent">
                        <span className="w-1.5 h-1.5 rounded-full bg-emeraldAccent" aria-hidden="true" />
                        Live
                      </span>
                    </div>
                    <span className="block font-mono text-xs text-content-muted">
                      UZEX AI Agent (500k deals) &bull; Bozorchi AI Mini App
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-content-muted group-hover:text-brandCyan shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Spec Strip */}
        <dl className="hero-reveal-delay-2 mt-14 md:mt-18 border-y border-content-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-5 sm:gap-x-8 lg:gap-0 py-5 lg:py-0 lg:divide-x lg:divide-content-border">
          <div className="lg:py-5 lg:pr-6">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-content-muted">
              <span className="text-brandCyan">01</span> / Core Focus
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-content-primary">
              Web, Mobile &amp; Bot Engineering
            </dd>
          </div>

          <div className="lg:py-5 lg:px-6">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-content-muted">
              <span className="text-brandCyan">02</span> / Web &amp; Mobile
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-content-primary">
              React &bull; React Native &bull; Expo &bull; TypeScript
            </dd>
          </div>

          <div className="lg:py-5 lg:px-6">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-content-muted">
              <span className="text-brandCyan">03</span> / Backend &amp; Data
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-content-primary">
              Python &bull; FastAPI &bull; aiogram 3 &bull; SQLite
            </dd>
          </div>

          <div className="lg:py-5 lg:pl-6">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-content-muted">
              <span className="text-brandCyan">04</span> / Education
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-content-primary">
              UDEA &times; Coventry University (UK)
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
