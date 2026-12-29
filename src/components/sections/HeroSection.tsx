import React, { useState } from 'react';
import { Button } from '../common/Button';
import { GitHubIcon, TelegramIcon } from '../common/Icons';
import { getProjectStatusDotColor } from '../projects/ProjectCard';
import { CONTACT_DETAILS } from '../../data/socials';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { useLanguage } from '../../i18n';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<number>(0);
  const blueprints = t.hero.spotlightItems;
  const current = blueprints[activeTab] || blueprints[0];

  return (
    <section className="relative pt-28 pb-12 md:pt-36 md:pb-20 border-b border-content-border overflow-hidden">
      {/* Subtle Architectural Grid & Dual Cobalt/Cyan Light Wash */}
      <div
        className="architectural-backdrop absolute inset-x-0 top-0 h-[560px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="studio-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 min-w-0 space-y-6 sm:space-y-7">
            <div className="hero-reveal inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-content-secondary max-w-full">
              <span
                className="w-1.5 h-1.5 rounded-full bg-brandCyan shadow-[0_0_10px_rgba(0,232,252,0.85)] shrink-0"
                aria-hidden="true"
              />
              <span className="text-brandIce font-medium">{t.hero.name}</span>
              <span className="text-brandCyan/35" aria-hidden="true">
                /
              </span>
              <span>{t.hero.location}</span>
            </div>

            <div className="hero-reveal-delay-1 space-y-4 min-w-0">
              <h1 className="text-[2.1rem] sm:text-5xl lg:text-[3.45rem] xl:text-[4rem] font-semibold tracking-[-0.04em] text-content-primary leading-[1.08] break-words">
                {t.hero.headlinePrefix}{' '}
                <span className="font-serif italic font-normal brand-serif-accent tracking-[-0.01em]">
                  {t.hero.headlineAccent}
                </span>
              </h1>

              <p className="text-[15px] sm:text-[16.5px] text-content-secondary leading-[1.72] max-w-xl">
                {t.hero.supportingText}
              </p>
            </div>

            <div className="hero-reveal-delay-2 flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                icon={<ArrowDownRight className="w-4 h-4" />}
                iconPosition="right"
              >
                {t.hero.viewProjectsCta}
              </Button>

              <Button
                variant="secondary"
                size="lg"
                href="#/cv"
                icon={<FileText className="w-4 h-4 text-brandCyan" />}
                iconPosition="left"
              >
                {t.hero.viewCvCta}
              </Button>

              <Button variant="outline" size="lg" href="#contact">
                {t.hero.contactCta}
              </Button>

              <div
                className="hidden sm:block w-px h-5 bg-brandCyan/20 mx-0.5"
                aria-hidden="true"
              />

              <div className="flex items-center gap-1.5">
                <a
                  href={CONTACT_DETAILS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-mono text-content-secondary hover:text-brandIce hover:bg-brandCobalt/15 border border-transparent hover:border-brandCyan/25 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-brandCyan/60" aria-hidden="true" />
                </a>

                <a
                  href={CONTACT_DETAILS.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-mono text-content-secondary hover:text-brandIce hover:bg-brandCobalt/15 border border-transparent hover:border-brandCyan/25 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                >
                  <TelegramIcon className="w-3.5 h-3.5" />
                  <span>Telegram</span>
                  <ArrowUpRight className="w-3 h-3 text-brandCyan/60" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Interactive Featured Projects Preview */}
          <div className="lg:col-span-5 min-w-0 w-full hero-reveal-delay-2">
            <div className="rounded-2xl specular-surface brand-top-beam overflow-hidden p-4 sm:p-6 space-y-4 sm:space-y-5 min-w-0 max-w-full">
              <div className="space-y-3 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] min-w-0">
                  <span className="uppercase tracking-[0.14em] text-content-muted">
                    {t.hero.featuredLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brandCobalt/20 border border-brandCyan/25 text-brandCyan max-w-full">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${getProjectStatusDotColor(
                        current.status
                      )}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{t.projects.statuses[current.status]}</span>
                  </span>
                </div>

                <div
                  className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#070C17] border border-brandCyan/14 min-w-0"
                  role="tablist"
                  aria-label={t.hero.featuredTabsAria}
                >
                  {blueprints.map((item, idx) => {
                    const selected = activeTab === idx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(idx)}
                        className={`min-w-0 px-1.5 sm:px-2 py-1.5 rounded-lg font-mono text-[10.5px] sm:text-[11px] text-center truncate transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
                          selected
                            ? 'brand-cta font-medium'
                            : 'text-content-muted hover:text-content-primary hover:bg-brandCobalt/12'
                        }`}
                      >
                        <span className="sm:hidden">{item.shortTabLabel}</span>
                        <span className="hidden sm:inline">{item.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4 min-w-0">
                <div className="space-y-1.5 min-w-0">
                  <h2 className="text-[15.5px] sm:text-[17px] font-semibold tracking-[-0.02em] text-content-primary break-words">
                    {current.systemName}
                  </h2>
                  <p className="text-xs sm:text-[13px] text-content-secondary leading-relaxed break-words">
                    {current.summary}
                  </p>
                </div>

                <ul className="space-y-2 rounded-xl bg-[#070C17] border border-brandCyan/14 p-3.5 text-xs text-content-secondary leading-relaxed">
                  {current.specs.map((spec, sIdx) => (
                    <li key={spec} className="flex items-start gap-2.5 min-w-0">
                      <span className="font-mono text-[11px] text-brandCyan/80 mt-0.5 select-none shrink-0">
                        0{sIdx + 1}
                      </span>
                      <span className="min-w-0 break-words">{spec}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3.5 border-t border-content-border flex flex-wrap items-center justify-between gap-2.5">
                  <a
                    href={`#/projects/${current.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-brandCyan hover:text-brandIce transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                  >
                    <span>{t.hero.projectDetailsLink}</span>
                    <span className="font-mono" aria-hidden="true">
                      &rarr;
                    </span>
                  </a>

                  <div className="flex flex-wrap items-center gap-2">
                    {current.repoUrl && (
                      <a
                        href={current.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0E172A] hover:bg-brandCobalt/20 border border-brandCyan/20 hover:border-brandCyan/45 text-[11px] font-mono text-content-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                      >
                        <GitHubIcon className="w-3 h-3" />
                        <span>{t.hero.githubLink}</span>
                        <ArrowUpRight className="w-3 h-3 text-brandCyan/75" aria-hidden="true" />
                      </a>
                    )}

                    {current.liveUrl && (
                      <a
                        href={current.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brandCobalt/20 hover:bg-brandCobalt/35 border border-brandCyan/30 text-[11px] font-mono text-brandIce transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                      >
                        <span>{t.hero.liveDemoLink}</span>
                        <ArrowUpRight className="w-3 h-3 text-brandCyan" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
