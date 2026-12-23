import React from 'react';
import { educationData } from '../../data/education';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-16 md:py-20 border-t border-content-border">
      <div className="studio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] text-content-muted tracking-[0.14em] uppercase">
              <span className="text-brandCyan font-medium">04</span>
              <span className="w-3.5 h-px bg-brandCyan/35" aria-hidden="true" />
              <span className="text-content-secondary">Education</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-content-primary leading-[1.15]">
              Academic{' '}
              <span className="font-serif italic font-normal brand-serif-accent text-[1.12em]">
                foundation.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-2xl specular-surface p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85">
                    {educationData.programme}
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-content-primary">
                    {educationData.institution}
                  </h3>
                  <p className="text-sm text-content-secondary">
                    In academic collaboration with <span className="text-content-primary">{educationData.collaborator}</span>
                  </p>
                </div>

                <span className="font-mono text-xs px-3 py-1 rounded-full bg-brandCobalt/15 border border-brandCyan/25 text-brandIce/90">
                  {educationData.location}
                </span>
              </div>

              <div className="pt-5 border-t border-content-border space-y-2">
                <p className="text-sm text-content-secondary leading-relaxed">
                  {educationData.overview}
                </p>
                {educationData.note && (
                  <p className="text-xs text-content-muted leading-relaxed">
                    {educationData.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
