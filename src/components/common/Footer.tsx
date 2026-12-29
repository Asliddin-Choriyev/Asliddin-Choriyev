import React from 'react';
import { useLanguage } from '../../i18n';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="print-hidden border-t border-content-border py-10">
      <div className="studio-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-content-muted">
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-center">
          <div className="w-6 h-6 rounded-full bg-canvas border border-brandCyan/30 shadow-[0_0_10px_-3px_rgba(0,140,255,0.45)] overflow-hidden shrink-0">
            <img
              src="./images/circleLogo.png"
              alt={t.nav.logoAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-content-secondary font-medium">Asliddin Choriyev</span>
          <span className="text-brandCyan/25" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-[11px]">
            {t.footer.location} &bull; {new Date().getFullYear()}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 font-mono text-[11px]">
          <a href="#projects" className="hover:text-brandCyan transition-colors">
            {t.footer.links.projects}
          </a>
          <a href="#skills" className="hover:text-brandCyan transition-colors">
            {t.footer.links.skills}
          </a>
          <a href="#about" className="hover:text-brandCyan transition-colors">
            {t.footer.links.about}
          </a>
          <a href="#/cv" className="hover:text-brandCyan transition-colors">
            {t.footer.links.cv}
          </a>
          <a href="#contact" className="hover:text-brandCyan transition-colors">
            {t.footer.links.contact}
          </a>
          <a href="#" className="text-brandCyan/85 hover:text-brandCyan transition-colors">
            {t.footer.links.top} &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
};
