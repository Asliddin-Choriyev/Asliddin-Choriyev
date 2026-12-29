import React from 'react';
import { FileText, Download, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../i18n';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 md:py-24 border-t border-content-border">
      <div className="studio-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 min-w-0 space-y-5">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] text-content-muted tracking-[0.14em] uppercase">
                <span className="text-brandCyan font-medium">03</span>
                <span className="w-5 h-px bg-brandCyan/35" aria-hidden="true" />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-[2.15rem] font-semibold tracking-[-0.03em] text-content-primary leading-[1.15]">
                {t.about.title}
              </h2>
            </div>

            <div className="space-y-4 text-content-secondary leading-[1.76] text-sm sm:text-[15px]">
              {t.about.bio.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'text-content-primary/90' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right 3 Focus-Area Cards */}
          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-2xl specular-surface brand-top-beam overflow-hidden divide-y divide-content-border">
              {t.about.focusAreas.map((area, idx) => (
                <div
                  key={area.title}
                  className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 min-w-0"
                >
                  <div className="w-9 h-9 rounded-xl bg-brandCobalt/15 border border-brandCyan/25 flex items-center justify-center font-mono text-xs text-brandCyan shrink-0">
                    0{idx + 1}
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-content-primary">
                      {area.title}
                    </h3>
                    <p className="text-xs sm:text-[13.5px] text-content-secondary leading-relaxed">
                      {area.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Concise CV Callout Strip */}
        <div className="rounded-2xl bg-[#0A111F] border border-brandCyan/20 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 min-w-0">
          <div className="flex items-start gap-4 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-brandCobalt/18 border border-brandCyan/30 flex items-center justify-center text-brandCyan shrink-0 mt-0.5">
              <FileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1 min-w-0">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan">
                {t.about.cvCallout.eyebrow}
              </span>
              <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-content-primary">
                {t.about.cvCallout.title}
              </h3>
              <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                {t.about.cvCallout.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="#/cv"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full brand-cta text-xs sm:text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
            >
              <span>{t.about.cvCallout.openCvButton}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={t.cv.pdfPath}
              download={t.cv.pdfFileName}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0E1729] hover:bg-brandCobalt/18 border border-brandCyan/25 hover:border-brandCyan/50 text-xs sm:text-sm font-mono text-content-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
            >
              <Download className="w-3.5 h-3.5 text-brandCyan" aria-hidden="true" />
              <span>{t.about.cvCallout.downloadPdfLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
