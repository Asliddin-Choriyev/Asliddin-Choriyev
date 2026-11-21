import React from 'react';
import { profileData } from '../../data/profile';
import { Button } from '../common/Button';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';

export const HeroSection: React.FC = () => {

  return (
    <section className="relative min-h-[85vh] lg:min-h-[720px] flex items-center pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">
      {/* Background Subtle Gradient Spotlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-cyanAccent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Main Narrative Column */}
          <div className="lg:col-span-7 space-y-7">
            {/* Positioning Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-card border border-content-border text-xs font-mono text-accent tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>{profileData.headline}</span>
            </div>

            {/* Owner Headline & Typography */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter text-content-primary leading-[1.08]">
                {profileData.name}
              </h1>
              <p className="text-lg sm:text-xl text-content-secondary font-medium tracking-tight">
                IT Specialist &bull;{' '}
                <span className="text-content-primary">
                  {profileData.university}
                </span>
              </p>
            </div>

            {/* Editorial Bio Paragraph */}
            <p className="text-base sm:text-lg text-content-secondary leading-relaxed max-w-2xl font-normal">
              {profileData.shortDescription}
            </p>

            {/* Personal Philosophy Blockquote */}
            <div className="p-4 rounded-xl bg-surface-card/60 border border-content-border border-l-2 border-l-accent max-w-2xl">
              <p className="text-xs sm:text-sm text-content-secondary italic leading-relaxed">
                &ldquo;{profileData.personalPhilosophy}&rdquo;
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                icon={<ArrowDown className="w-4 h-4" />}
                iconPosition="right"
              >
                Explore Projects
              </Button>
              <Button
                variant="secondary"
                size="lg"
                href="#contact"
                icon={<ArrowUpRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Get in Touch
              </Button>
            </div>

          </div>

          {/* Graphical Geometric Monogram Card Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-2xl bg-surface-subtle border border-content-borderStrong p-6 flex flex-col justify-between shadow-card hover:border-accent/30 transition-all duration-300">
              {/* Top Tech Terminal Bar */}
              <div className="flex items-center justify-between border-b border-content-border pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-content-borderStrong" />
                  <span className="w-2.5 h-2.5 rounded-full bg-content-borderStrong" />
                  <span className="w-2.5 h-2.5 rounded-full bg-content-borderStrong" />
                </div>
                <span className="font-mono text-[11px] text-content-muted uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-accent" />
                  IT SPECIALIST &bull; BUILDER
                </span>
              </div>

              {/* Central Geometric Monogram Representation */}
              <div className="flex-1 flex flex-col items-center justify-center relative my-6">
                <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-cyanAccent/5 rounded-xl border border-content-border/40 pointer-events-none" />
                
                {/* Brand Logo Box */}
                <div className="relative z-10 w-28 h-28 rounded-full bg-surface-card border-2 border-content-border/80 flex items-center justify-center shadow-xl group-hover:border-accent transition-all duration-300 overflow-hidden p-1 bg-gradient-to-b from-surface-card to-surface-elevated">
                  <img
                    src="/images/circleLogo.png"
                    alt="Asliddin Choriyev Logo"
                    className="w-full h-full object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-cyanAccent animate-ping" />
                  <div className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-cyanAccent" />
                </div>

                <div className="mt-6 text-center space-y-1">
                  <h3 className="font-bold text-base text-content-primary">
                    {profileData.name}
                  </h3>
                  <p className="font-mono text-xs text-accent">
                    {profileData.alternativeHeadline}
                  </p>
                  <p className="font-mono text-[11px] text-content-muted">
                    {profileData.university}
                  </p>
                </div>
              </div>

              {/* Bottom Metadata Panel */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-content-border">
                <div className="p-2.5 rounded-lg bg-surface border border-content-border">
                  <span className="block text-[10px] font-mono text-content-muted uppercase">Curriculum</span>
                  <span className="text-xs font-semibold text-content-primary truncate block">Coventry Univ. (UK)</span>
                </div>
                <div className="p-2.5 rounded-lg bg-surface border border-content-border">
                  <span className="block text-[10px] font-mono text-content-muted uppercase">Location</span>
                  <span className="text-xs font-semibold text-content-primary truncate block">Uzbekistan</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
