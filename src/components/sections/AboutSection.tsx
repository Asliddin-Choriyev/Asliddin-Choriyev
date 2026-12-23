import React from 'react';
import { profileData } from '../../data/profile';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 border-t border-content-border">
      <div className="studio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Editorial Heading */}
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] text-content-muted tracking-[0.14em] uppercase">
              <span className="text-brandCyan font-medium">03</span>
              <span className="w-3.5 h-px bg-brandCyan/35" aria-hidden="true" />
              <span className="text-content-secondary">About</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-content-primary leading-[1.15]">
              Background &amp;{' '}
              <span className="font-serif italic font-normal brand-serif-accent text-[1.12em]">
                direction.
              </span>
            </h2>
            <p className="text-xs sm:text-[13.5px] text-content-muted leading-relaxed">
              Developing practical software across web, mobile, and Python backend systems alongside university studies.
            </p>
          </div>

          {/* Right Narrative & Structured Ledger */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4 text-content-secondary leading-[1.78] text-sm sm:text-[15.5px]">
              {profileData.narrativeBio.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'text-content-primary/90 font-normal' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-8 border-t border-content-border grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Current Direction */}
              <div className="space-y-3.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85">
                  Current Direction
                </h3>
                <ul className="space-y-2.5">
                  {profileData.currentFocus.map((item, idx) => (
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

              {/* Interests */}
              <div className="space-y-3.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85">
                  Engineering Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profileData.interests.map((interest) => (
                    <span
                      key={interest}
                      className="text-xs px-3 py-1.5 rounded-full bg-[#0E1729] border border-brandCyan/16 text-content-secondary"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
