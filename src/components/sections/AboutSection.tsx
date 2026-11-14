import React from 'react';
import { profileData } from '../../data/profile';
import { SectionHeading } from '../common/SectionHeading';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Compass, Lightbulb, Target, TrendingUp, Layers, ArrowUpRight } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const getPillarIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Layers className="w-5 h-5 text-cyanAccent" />;
      case 1:
        return <TrendingUp className="w-5 h-5 text-cyanAccent" />;
      case 2:
        return <Lightbulb className="w-5 h-5 text-accent" />;
      case 3:
        return <Target className="w-5 h-5 text-emeraldAccent" />;
      default:
        return <Compass className="w-5 h-5 text-accent" />;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'Demonstrated in Projects':
        return 'accent';
      case 'Active Development':
        return 'cyan';
      default:
        return 'default';
    }
  };

  return (
    <section id="about" className="py-20 md:py-28 border-t border-content-border/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 // PERSPECTIVE & JOURNEY"
          title="Connecting Business Thinking with Practical Code"
          subtitle="A student perspective: developing analytical foundations, exploring modern software, and learning through hands-on experimentation."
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

            {/* Core Interest Tags */}
            <div className="pt-4 border-t border-content-border">
              <span className="block font-mono text-xs uppercase tracking-wider text-content-muted mb-3">
                Current Areas of Interest & Exploration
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

          {/* Right Column: Problem-Solving Principles */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-1 mb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-accent flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Problem-Solving Principles
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {profileData.problemSolvingApproach.map((approach, index) => (
                <Card key={approach.title} className="p-5 bg-surface-card/90">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-surface border border-content-border shrink-0 mt-0.5">
                      {getPillarIcon(index)}
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-content-primary tracking-tight">
                          {approach.title}
                        </h4>
                        <Badge variant={getStatusBadgeVariant(approach.statusLabel)} size="sm">
                          {approach.statusLabel}
                        </Badge>
                      </div>
                      <p className="text-xs sm:text-sm text-content-secondary leading-normal">
                        {approach.description}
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
                  Future Aspirations
                </Badge>
                <h3 className="text-lg sm:text-xl font-bold text-content-primary">
                  Long-Term Academic & Professional Goals
                </h3>
                <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                  Target milestones guiding my current university studies, technical skill-building, and extracurricular development.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {profileData.longTermAmbitions.map((ambition, index) => (
                    <div
                      key={index}
                      className="p-3.5 rounded-lg bg-surface-card border border-content-border flex items-start gap-3 text-xs sm:text-sm text-content-primary"
                    >
                      <ArrowUpRight className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{ambition}</span>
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
