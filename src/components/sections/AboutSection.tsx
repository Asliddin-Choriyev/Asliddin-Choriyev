import React from 'react';
import { profileData } from '../../data/profile';
import { SectionHeading } from '../common/SectionHeading';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Lightbulb, Target, ArrowUpRight, Code2, Globe2, Sparkles, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 border-t border-content-border/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 // ABOUT ME & PERSPECTIVE"
          title="Learning by Building Real Projects"
          subtitle="University student at UDEA in collaboration with Coventry University, exploring artificial intelligence, programming, software development, and digital innovation."
        />

        {/* Narrative & Positioning Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Authentic Student Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-content-secondary leading-relaxed text-base sm:text-lg font-normal">
              {profileData.narrativeBio.map((paragraph, index) => (
                <p key={index} className="text-content-secondary">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Languages Panel */}
            <div className="pt-4 border-t border-content-border">
              <span className="block font-mono text-xs uppercase tracking-wider text-accent mb-3 flex items-center gap-2">
                <Globe2 className="w-3.5 h-3.5" />
                Language Proficiency
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {profileData.languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="p-3.5 rounded-xl bg-surface-card border border-content-border space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-content-primary">
                        {lang.language}
                      </span>
                      <Badge variant="cyan" size="sm">
                        {lang.proficiency}
                      </Badge>
                    </div>
                    <p className="text-xs text-content-secondary leading-relaxed">
                      {lang.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Interest Tags */}
            <div className="pt-4 border-t border-content-border">
              <span className="block font-mono text-xs uppercase tracking-wider text-content-muted mb-3">
                Areas of Interest & Exploration
              </span>
              <div className="flex flex-wrap gap-2">
                {profileData.interests.map((interest) => (
                  <Badge key={interest} variant="neutral" size="sm" isMono={false}>
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Learning Principles */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-1 mb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-accent flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                Core Approach & Philosophy
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {profileData.learningPrinciples.map((principle, index) => (
                <Card key={principle.title} className="p-5 bg-surface-card/90">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-surface border border-content-border shrink-0 mt-0.5 text-accent">
                      {index === 0 && <Code2 className="w-5 h-5 text-cyanAccent" />}
                      {index === 1 && <Lightbulb className="w-5 h-5 text-accent" />}
                      {index === 2 && <CheckCircle2 className="w-5 h-5 text-emeraldAccent" />}
                      {index === 3 && <Target className="w-5 h-5 text-amberAccent" />}
                    </div>
                    <div className="space-y-1 flex-1">
                      <h4 className="text-sm font-semibold text-content-primary tracking-tight">
                        {principle.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Future Ambitions Banner */}
        <div className="mt-14 pt-10 border-t border-content-border">
          <Card className="p-6 sm:p-8 bg-surface border-content-borderStrong">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4 space-y-2">
                <Badge variant="accent" size="sm" dot>
                  Future Objectives
                </Badge>
                <h3 className="text-lg sm:text-xl font-bold text-content-primary">
                  Academic & Professional Objectives
                </h3>
                <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                  Target milestones guiding my current university studies, technical skill-building, and extracurricular development.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {profileData.futureGoals.map((goal, index) => (
                    <div
                      key={index}
                      className="p-3.5 rounded-lg bg-surface-card border border-content-border flex items-start gap-3 text-xs sm:text-sm text-content-primary"
                    >
                      <ArrowUpRight className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{goal}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
