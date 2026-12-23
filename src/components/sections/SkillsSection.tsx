import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { skillsData } from '../../data/skills';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-16 md:py-24 border-t border-content-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title="Technical stack &"
          serifAccent="verified tooling."
          subtitle="Technologies backed directly by React Native mobile builds, public GitHub repositories, Vercel deployments, and asynchronous Telegram bots."
        />

        <div className="divide-y divide-content-border border-t border-content-border">
          {skillsData.map((group, groupIdx) => (
            <div
              key={group.id}
              className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Domain Column */}
              <div className="lg:col-span-4 space-y-2">
                <span className="font-mono text-[11px] text-content-muted tracking-wider">
                  0{groupIdx + 1}
                </span>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-content-primary">
                  {group.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-content-secondary leading-relaxed">
                  {group.description}
                </p>
              </div>

              {/* Right Unified Architectural Hairline Panel */}
              <div className="lg:col-span-8">
                <div className="rounded-2xl specular-surface overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-content-border">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="p-5 sm:p-6 flex flex-col justify-between space-y-2.5">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-medium text-content-primary text-sm tracking-[-0.01em] leading-snug">
                            {skill.name}
                          </h4>
                          {skill.level === 'Foundational' && (
                            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-content-muted shrink-0">
                              Foundational
                            </span>
                          )}
                        </div>
                        <p className="text-content-secondary text-xs leading-[1.65]">
                          {skill.context}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
