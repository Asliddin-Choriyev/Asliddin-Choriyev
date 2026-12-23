import React from 'react';
import { activitiesData } from '../../data/activities';

export const ActivitiesSection: React.FC = () => {
  return (
    <section id="activities" className="py-16 md:py-20 border-t border-content-border">
      <div className="studio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] text-content-muted tracking-[0.14em] uppercase">
              <span className="text-brandCyan font-medium">05</span>
              <span className="w-3.5 h-px bg-brandCyan/35" aria-hidden="true" />
              <span className="text-content-secondary">Activities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-content-primary leading-[1.15]">
              Competitive{' '}
              <span className="font-serif italic font-normal brand-serif-accent text-[1.12em]">
                programming.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5">
            {activitiesData.map((activity) => (
              <div key={activity.id} className="rounded-2xl specular-surface p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85">
                      {activity.organization}
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-content-primary">
                      {activity.title}
                    </h3>
                  </div>

                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-brandCobalt/15 border border-brandCyan/25 text-brandIce/90">
                    {activity.participationType}
                  </span>
                </div>

                <p className="text-sm text-content-secondary leading-relaxed">
                  {activity.description}
                </p>

                <ul className="pt-5 border-t border-content-border space-y-2.5">
                  {activity.highlights.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-xs sm:text-[13.5px] text-content-secondary leading-relaxed"
                    >
                      <span className="font-mono text-[11px] text-brandCyan/80 mt-0.5 select-none">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
