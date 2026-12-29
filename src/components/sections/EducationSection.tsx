import React from 'react';
import { GraduationCap } from 'lucide-react';
import { useLanguage } from '../../i18n';

interface EducationSectionProps {
  fullWidth?: boolean;
}

export const EducationSection: React.FC<EducationSectionProps> = ({ fullWidth = false }) => {
  const { t } = useLanguage();
  const edu = t.education;

  return (
    <section
      id="education"
      className={`${
        fullWidth ? 'xl:col-span-12' : 'xl:col-span-6'
      } min-w-0 flex flex-col space-y-6 scroll-mt-24`}
    >
      <div className="space-y-2.5">
        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] text-content-muted tracking-[0.14em] uppercase">
          <span className="text-brandCyan font-medium">04</span>
          <span className="w-5 h-px bg-brandCyan/35" aria-hidden="true" />
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-[2.15rem] font-semibold tracking-[-0.03em] text-content-primary leading-[1.15]">
          {edu.title}
        </h2>
      </div>

      <div
        className={`min-w-0 rounded-2xl specular-surface brand-top-beam p-5 sm:p-8 flex-grow ${
          fullWidth
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center'
            : 'flex flex-col justify-between space-y-6'
        }`}
      >
        {/* 1. Institution & 2. Major */}
        <div className={`${fullWidth ? 'lg:col-span-5' : ''} min-w-0`}>
          <div className="flex items-start justify-between gap-3 sm:gap-4 min-w-0">
            <div className="space-y-2 min-w-0">
              <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-content-primary leading-snug">
                {edu.institution}
              </h3>
              <p className="text-sm sm:text-base font-medium text-brandIce">
                <span className="text-content-muted font-mono text-xs uppercase tracking-[0.1em] mr-2">
                  {edu.programmeLabel}:
                </span>
                {edu.major}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-brandCobalt/15 border border-brandCyan/25 flex items-center justify-center text-brandCyan shrink-0">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* 3. Stage, 4. Collaboration, 5. Format & Language */}
        <dl
          className={`${
            fullWidth ? 'lg:col-span-7 grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
          } grid gap-3 min-w-0`}
        >
          <div className="p-3.5 sm:p-4 rounded-xl bg-[#070D1A] border border-brandCyan/14">
            <dt className="font-mono text-[11px] uppercase tracking-[0.13em] text-content-muted">
              {edu.stageLabel}
            </dt>
            <dd className="mt-1.5 text-xs sm:text-sm font-medium text-content-primary leading-snug">
              {edu.stage}
            </dd>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-[#070D1A] border border-brandCyan/14">
            <dt className="font-mono text-[11px] uppercase tracking-[0.13em] text-content-muted">
              {edu.collaborationLabel}
            </dt>
            <dd className="mt-1.5 text-xs sm:text-sm font-medium text-content-primary leading-snug">
              {edu.collaboration}
            </dd>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-[#070D1A] border border-brandCyan/14">
            <dt className="font-mono text-[11px] uppercase tracking-[0.13em] text-content-muted">
              {edu.formatLabel}
            </dt>
            <dd className="mt-1.5 text-xs sm:text-sm font-medium text-content-primary leading-snug">
              {edu.formatAndLanguage}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
