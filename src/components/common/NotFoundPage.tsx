import React from 'react';
import { Compass, ArrowLeft, FileText, FolderGit2 } from 'lucide-react';
import { useLanguage } from '../../i18n';

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();
  const nf = t.notFound;

  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-28 min-h-[calc(100vh-10rem)] flex items-center">
      <div className="studio-container max-w-2xl">
        <div className="rounded-3xl specular-surface brand-top-beam p-7 sm:p-12 text-center space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-brandCobalt/18 border border-brandCyan/30 flex items-center justify-center text-brandCyan mx-auto">
            <Compass className="w-6 h-6" aria-hidden="true" />
          </div>

          <div className="space-y-2.5">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-brandCyan">
              {nf.eyebrow}
            </span>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-content-primary">
              {nf.title}
            </h1>
            <p className="text-sm sm:text-[15px] text-content-secondary leading-relaxed max-w-md mx-auto">
              {nf.description}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full brand-cta text-xs sm:text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{nf.backHomeButton}</span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0E1729] hover:bg-brandCobalt/18 border border-brandCyan/22 hover:border-brandCyan/50 text-xs sm:text-sm font-medium text-content-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
            >
              <FolderGit2 className="w-4 h-4 text-brandCyan" aria-hidden="true" />
              <span>{nf.viewProjectsButton}</span>
            </a>

            <a
              href="#/cv"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0E1729] hover:bg-brandCobalt/18 border border-brandCyan/22 hover:border-brandCyan/50 text-xs sm:text-sm font-medium text-content-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
            >
              <FileText className="w-4 h-4 text-brandCyan" aria-hidden="true" />
              <span>{nf.viewCvButton}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
