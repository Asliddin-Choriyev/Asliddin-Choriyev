import React from 'react';
import { educationData } from '../../data/education';
import { SectionHeading } from '../common/SectionHeading';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { GraduationCap, Building2, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 md:py-28 border-t border-content-border/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 // ACADEMIC FOUNDATION"
          title="Education & Collaborative Degree Journey"
          subtitle="University of Digital Economics and Agrotechnologies (UDEA) in academic partnership with Coventry University (United Kingdom)."
        />

        {/* Institutional Partnership Overview Card */}
        <Card className="p-6 sm:p-8 bg-surface-card border-content-borderStrong mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent" size="sm">
                  Dual-Institution Partnership
                </Badge>
                <Badge variant="cyan" size="sm">
                  {educationData.academicDirection}
                </Badge>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-content-primary tracking-tight">
                {educationData.institution}
              </h3>
              <p className="text-sm sm:text-base text-accent font-medium">
                In academic collaboration with {educationData.collaborator}
              </p>
              <p className="text-xs sm:text-sm text-content-secondary leading-relaxed max-w-2xl">
                {educationData.overview}
              </p>
            </div>

            <div className="md:col-span-4 flex flex-col gap-3 p-4 rounded-xl bg-surface border border-content-border">
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <span className="block text-[11px] font-mono text-content-muted uppercase">Campus Location</span>
                  <span className="text-xs font-semibold text-content-primary">{educationData.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <GraduationCap className="w-5 h-5 text-cyanAccent shrink-0" />
                <div>
                  <span className="block text-[11px] font-mono text-content-muted uppercase">Current Status</span>
                  <span className="text-xs font-semibold text-content-primary">{educationData.qualification}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Academic Timeline / Progression */}
        <div className="space-y-8">
          <div className="flex items-center justify-between pb-2 border-b border-content-border">
            <h4 className="font-mono text-xs uppercase tracking-wider text-content-muted">
              Academic Journey & Progression Pathway
            </h4>
            <span className="font-mono text-xs text-accent">
              Status: Active Student
            </span>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l border-content-border space-y-10">
            {educationData.milestones.map((milestone) => {
              const isCurrent = milestone.status === 'Current';

              return (
                <div key={milestone.id} className="relative group">
                  {/* Timeline Node Dot */}
                  <div
                    className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 bg-canvas ${
                      isCurrent
                        ? 'border-accent shadow-[0_0_12px_rgba(139,157,255,0.6)]'
                        : 'border-content-border'
                    }`}
                  >
                    {isCurrent && (
                      <span className="block w-1.5 h-1.5 rounded-full bg-accent m-auto mt-[3px]" />
                    )}
                  </div>

                  <Card className="p-6 sm:p-7 bg-surface-card/90 space-y-5">
                    {/* Header Row */}
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <Badge
                          variant={isCurrent ? 'emerald' : 'cyan'}
                          size="sm"
                          dot={isCurrent}
                        >
                          {milestone.status}
                        </Badge>
                        <span className="font-mono text-xs text-content-muted">
                          {milestone.period}
                        </span>
                      </div>
                      <h4 className="text-lg sm:text-xl font-bold text-content-primary tracking-tight">
                        {milestone.stage}
                      </h4>
                      <p className="text-xs sm:text-sm text-accent font-medium mt-0.5">
                        {milestone.direction} &bull; {milestone.partnership}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                      {milestone.overview}
                    </p>

                    {/* Key Areas of Foundation Study */}
                    {milestone.keyStudyAreas && milestone.keyStudyAreas.length > 0 && isCurrent && (
                      <div className="pt-3 border-t border-content-border">
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-content-muted mb-2.5">
                          Key Areas of Foundation Study
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {milestone.keyStudyAreas.map((area, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-2 text-xs sm:text-sm text-content-secondary"
                            >
                              <ArrowRight className="w-3.5 h-3.5 text-accent shrink-0" />
                              <span>{area}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Progression Stage Notice & Explicitly Labeled Interest Areas */}
                    {!isCurrent && (
                      <div className="pt-3 border-t border-content-border space-y-4">
                        <div className="p-3 rounded-lg bg-surface/80 border border-content-border text-xs text-content-secondary font-mono">
                          Note: Official degree modules will be updated following formal course registration.
                        </div>

                        {milestone.interestAreas && milestone.interestAreas.length > 0 && (
                          <div>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-accent flex items-center gap-1.5 mb-2.5">
                              <Sparkles className="w-3.5 h-3.5 text-accent" />
                              Personal Areas of Academic Interest & Planned Exploration
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {milestone.interestAreas.map((interest, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center gap-2 text-xs sm:text-sm text-content-secondary"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-cyanAccent shrink-0" />
                                  <span>{interest}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </Card>
                </div>
              );
            })}
          </div>
        </div>

        {/* Competencies Acquired Banner */}
        <div className="mt-12 pt-8 border-t border-content-border">
          <div className="p-6 rounded-xl bg-surface border border-content-border space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-accent flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emeraldAccent" />
              Core Academic Competencies in Development
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {educationData.coreCompetencies.map((comp, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-content-secondary">
                  <span className="font-mono text-xs text-accent mt-0.5">0{idx + 1}.</span>
                  <span>{comp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
