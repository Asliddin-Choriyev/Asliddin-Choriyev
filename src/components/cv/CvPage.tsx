import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Printer,
  Mail,
  Phone,
  MapPin,
  Globe,
} from 'lucide-react';
import { GitHubIcon, TelegramIcon } from '../common/Icons';
import { CONTACT_DETAILS } from '../../data/socials';
import { Locale, uiTranslations, useLanguage } from '../../i18n';

const CV_LOCALE_TABS: Array<{ code: Locale; label: string; pdfShort: string }> = [
  { code: 'en', label: 'English', pdfShort: 'EN' },
  { code: 'uz', label: 'O‘zbekcha', pdfShort: 'UZ' },
  { code: 'ru', label: 'Русский', pdfShort: 'RU' },
];

export const CvPage: React.FC = () => {
  const { locale, setLocale, t } = useLanguage();
  const cv = t.cv;

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 min-h-[calc(100vh-5rem)]">
      <div className="studio-container max-w-4xl space-y-6">
        {/* Interactive Top Toolbar (Hidden on Print) */}
        <div className="print-hidden rounded-2xl specular-surface brand-top-beam p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-content-secondary hover:text-brandIce transition-colors rounded-full px-3 py-1.5 bg-[#070D1A] border border-brandCyan/18 hover:border-brandCyan/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-brandCyan" aria-hidden="true" />
              <span>{cv.toolbar.backToPortfolio}</span>
            </a>
          </div>

          <div className="pt-3 border-t border-content-border flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* CV Language Selector */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.13em] text-content-muted">
                {cv.toolbar.cvLanguageLabel}:
              </span>
              <div
                role="group"
                aria-label={cv.toolbar.cvLanguageLabel}
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#070C17] border border-brandCyan/18"
              >
                {CV_LOCALE_TABS.map((tab) => {
                  const active = locale === tab.code;
                  return (
                    <button
                      key={tab.code}
                      type="button"
                      onClick={() => setLocale(tab.code)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
                        active
                          ? 'brand-cta text-white'
                          : 'text-content-secondary hover:text-content-primary'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Download Active PDF & Print Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={cv.pdfPath}
                download={cv.pdfFileName}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full brand-cta text-xs sm:text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{cv.toolbar.downloadActivePdf}</span>
              </a>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0E1729] hover:bg-brandCobalt/18 border border-brandCyan/25 hover:border-brandCyan/50 text-xs sm:text-sm font-medium text-content-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
              >
                <Printer className="w-3.5 h-3.5 text-brandCyan" aria-hidden="true" />
                <span>{cv.toolbar.printCv}</span>
              </button>
            </div>
          </div>

          {/* Direct One-Click Downloads for All 3 PDF Files */}
          <div className="pt-3 border-t border-content-border flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-[11px] text-content-muted mr-1">
              {cv.toolbar.allVersionsLabel}
            </span>
            {CV_LOCALE_TABS.map((tab) => {
              const targetCv = uiTranslations[tab.code].cv;
              const isCurrent = locale === tab.code;
              return (
                <a
                  key={tab.code}
                  href={targetCv.pdfPath}
                  download={targetCv.pdfFileName}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
                    isCurrent
                      ? 'bg-brandCobalt/22 border-brandCyan/45 text-brandIce'
                      : 'bg-[#070D1A] border-brandCyan/15 text-content-secondary hover:text-content-primary hover:border-brandCyan/35'
                  }`}
                >
                  <Download className="w-3 h-3 text-brandCyan" aria-hidden="true" />
                  <span>{targetCv.pdfFileName}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Synchronized Readable CV Document Sheet */}
        <article
          aria-label={`${cv.displayName} — ${cv.documentTitle}`}
          className="cv-print-sheet rounded-2xl bg-[#0B1221] border border-brandCyan/22 shadow-[0_24px_64px_-20px_rgba(0,40,120,0.55)] p-5 sm:p-10 md:p-12 space-y-7"
        >
          {/* 1. Structured Header & Aligned 2-Column Contact Grid */}
          <header className="pb-6 border-b border-content-border space-y-4">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl md:text-[2.1rem] font-bold tracking-[-0.03em] text-content-primary">
                {cv.displayName}
              </h1>
              <p className="text-sm sm:text-base font-medium text-brandIce">{cv.roleTitle}</p>
            </div>

            <dl
              aria-label={cv.sections.contact}
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-[13.5px] pt-1"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Mail className="w-3.5 h-3.5 text-brandCyan shrink-0 print-hidden" aria-hidden="true" />
                <dt className="font-mono text-[11px] text-content-muted cv-muted shrink-0">
                  {cv.contactLabels.email}:
                </dt>
                <dd className="min-w-0 truncate">
                  <a
                    href={CONTACT_DETAILS.emailHref}
                    className="text-brandIce hover:text-brandCyan transition-colors"
                  >
                    {CONTACT_DETAILS.email}
                  </a>
                </dd>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <Globe className="w-3.5 h-3.5 text-brandCyan shrink-0 print-hidden" aria-hidden="true" />
                <dt className="font-mono text-[11px] text-content-muted cv-muted shrink-0">
                  {cv.contactLabels.website}:
                </dt>
                <dd className="min-w-0 truncate">
                  <a
                    href={CONTACT_DETAILS.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brandIce hover:text-brandCyan transition-colors"
                  >
                    {CONTACT_DETAILS.websiteDisplay}
                  </a>
                </dd>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <Phone className="w-3.5 h-3.5 text-brandCyan shrink-0 print-hidden" aria-hidden="true" />
                <dt className="font-mono text-[11px] text-content-muted cv-muted shrink-0">
                  {cv.contactLabels.phone}:
                </dt>
                <dd className="min-w-0 whitespace-nowrap">
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="text-brandIce hover:text-brandCyan transition-colors"
                  >
                    {CONTACT_DETAILS.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <GitHubIcon className="w-3.5 h-3.5 text-brandCyan shrink-0 print-hidden" />
                <dt className="font-mono text-[11px] text-content-muted cv-muted shrink-0">
                  {cv.contactLabels.github}:
                </dt>
                <dd className="min-w-0 truncate">
                  <a
                    href={CONTACT_DETAILS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brandIce hover:text-brandCyan transition-colors"
                  >
                    {CONTACT_DETAILS.githubDisplay}
                  </a>
                </dd>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <TelegramIcon className="w-3.5 h-3.5 text-brandCyan shrink-0 print-hidden" />
                <dt className="font-mono text-[11px] text-content-muted cv-muted shrink-0">
                  {cv.contactLabels.telegram}:
                </dt>
                <dd className="min-w-0 truncate">
                  <a
                    href={CONTACT_DETAILS.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brandIce hover:text-brandCyan transition-colors"
                  >
                    {CONTACT_DETAILS.telegramDisplay}
                  </a>
                </dd>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <MapPin className="w-3.5 h-3.5 text-brandCyan shrink-0 print-hidden" aria-hidden="true" />
                <dt className="font-mono text-[11px] text-content-muted cv-muted shrink-0">
                  {cv.contactLabels.location}:
                </dt>
                <dd className="text-content-primary truncate">{cv.location}</dd>
              </div>
            </dl>
          </header>

          {/* 2. Professional Summary */}
          <section className="space-y-2.5 cv-avoid-break">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-brandCyan font-semibold">
              {cv.sections.summary}
            </h2>
            <p className="text-xs sm:text-[14px] text-content-secondary leading-[1.72]">
              {cv.summaryText}
            </p>
          </section>

          {/* 3. Technical Skills & Separate Development Approach */}
          <section className="pt-6 border-t border-content-border space-y-3 cv-avoid-break">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-brandCyan font-semibold">
              {cv.sections.skills}
            </h2>
            <dl className="space-y-2.5">
              {cv.skillTiers.map((tier) => (
                <div
                  key={tier.label}
                  className="px-4 py-3 rounded-xl bg-[#070D1A] border border-brandCyan/14 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                >
                  <dt className="font-mono text-xs font-semibold text-brandIce sm:w-64 shrink-0">
                    {tier.label}:
                  </dt>
                  <dd className="text-xs sm:text-[13.5px] text-content-secondary leading-relaxed">
                    {tier.items}
                  </dd>
                </div>
              ))}

              <div className="px-4 py-3 rounded-xl bg-[#091224] border border-brandCyan/20 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <dt className="font-mono text-xs font-semibold text-brandCyan sm:w-64 shrink-0">
                  {cv.developmentApproach.label}:
                </dt>
                <dd className="text-xs sm:text-[13.5px] text-content-secondary leading-relaxed">
                  {cv.developmentApproach.description}
                </dd>
              </div>
            </dl>
          </section>

          {/* 4. Projects */}
          <section className="pt-6 border-t border-content-border space-y-3.5">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-brandCyan font-semibold">
              {cv.sections.projects}
            </h2>

            <div className="space-y-3">
              {cv.projects.map((proj) => (
                <div
                  key={proj.name}
                  className="p-4 sm:p-5 rounded-xl bg-[#070D1A] border border-brandCyan/14 space-y-2 cv-avoid-break"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm sm:text-[15px] font-semibold text-content-primary">
                      {proj.name}
                    </h3>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-brandCobalt/20 border border-brandCyan/25 text-brandIce shrink-0">
                      {proj.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-content-muted cv-muted">
                    <span>{proj.stack}</span>
                    {proj.links &&
                      proj.links.map((lnk) => (
                        <a
                          key={lnk.url}
                          href={lnk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-brandIce hover:text-brandCyan transition-colors"
                        >
                          <span>{lnk.label}</span>
                          <ArrowUpRight
                            className="w-3 h-3 print-hidden shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      ))}
                  </div>

                  <p className="text-xs sm:text-[13.5px] text-content-secondary leading-[1.65]">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Education & 6. Languages */}
          <div className="pt-6 border-t border-content-border grid grid-cols-1 md:grid-cols-12 gap-5">
            <section className="md:col-span-8 space-y-2.5 cv-avoid-break">
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-brandCyan font-semibold">
                {cv.sections.education}
              </h2>
              <div className="p-4 rounded-xl bg-[#070D1A] border border-brandCyan/15 space-y-1.5">
                <h3 className="text-xs sm:text-sm font-semibold text-content-primary">
                  {cv.education.institution}
                </h3>
                <p className="text-xs sm:text-[13.5px] font-medium text-brandIce">
                  {cv.education.programmeLabel}: {cv.education.major}
                </p>
                <p className="text-xs sm:text-[13px] text-content-primary/90">
                  {cv.education.stageLabel}: {cv.education.stage}
                </p>
                <p className="text-xs text-content-secondary cv-muted">
                  {cv.education.collaboration} &middot; {cv.education.formatAndLanguage}
                </p>
              </div>
            </section>

            <section className="md:col-span-4 space-y-2.5 cv-avoid-break">
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-brandCyan font-semibold">
                {cv.sections.languages}
              </h2>
              <div className="p-4 rounded-xl bg-[#070D1A] border border-brandCyan/14 space-y-2.5">
                {cv.languages.map((item) => (
                  <div
                    key={item.language}
                    className="flex items-baseline justify-between gap-2 text-xs sm:text-[13.5px]"
                  >
                    <span className="font-semibold text-content-primary">{item.language}</span>
                    <span className="font-mono text-xs text-content-secondary cv-muted">
                      {item.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>
      </div>
    </section>
  );
};
