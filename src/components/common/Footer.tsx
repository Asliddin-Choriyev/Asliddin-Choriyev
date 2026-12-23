import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-content-border py-10">
      <div className="studio-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-content-muted">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-full bg-canvas border border-brandCyan/30 shadow-[0_0_10px_-3px_rgba(0,140,255,0.45)] overflow-hidden shrink-0">
            <img
              src="./images/circleLogo.png"
              alt="Asliddin Choriyev logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-content-secondary font-medium">Asliddin Choriyev</span>
          <span className="text-brandCyan/25" aria-hidden="true">/</span>
          <span className="font-mono text-[11px]">Uzbekistan &bull; {new Date().getFullYear()}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-[11px]">
          <a href="#projects" className="hover:text-brandCyan transition-colors">
            Work
          </a>
          <a href="#skills" className="hover:text-brandCyan transition-colors">
            Capabilities
          </a>
          <a href="#about" className="hover:text-brandCyan transition-colors">
            About
          </a>
          <a href="#" className="text-brandCyan/85 hover:text-brandCyan transition-colors">
            Top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
};
