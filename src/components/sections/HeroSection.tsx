import React from 'react';
import { profileData } from '../../data/profile';
import { socialLinks } from '../../data/socials';
import { Button } from '../common/Button';
import { ArrowDown, ArrowUpRight, Compass } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, TelegramIcon } from '../common/Icons';

export const HeroSection: React.FC = () => {
  const getIcon = (platform: string) => {
    switch (platform) {
      case 'GitHub':
        return <GitHubIcon className="w-4 h-4" />;
      case 'LinkedIn':
        return <LinkedInIcon className="w-4 h-4" />;
      case 'Telegram':
        return <TelegramIcon className="w-4 h-4" />;
      default:
        return <ArrowUpRight className="w-4 h-4" />;
    }
  };

  return (
    <section className="relative min-h-[85vh] lg:min-h-[700px] flex items-center pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">
      {/* Background Subtle Gradient Spotlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-cyanAccent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Main Narrative Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Positioning Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-card border border-content-border text-xs font-mono text-accent tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>{profileData.positioning}</span>
            </div>

            {/* Owner Headline & Typography */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter text-content-primary leading-[1.08]">
                {profileData.name}
              </h1>
              <p className="text-lg sm:text-xl text-content-secondary font-medium tracking-tight">
                {profileData.academicDirection} &bull;{' '}
                <span className="text-content-primary">
                  {profileData.university}
                </span>{' '}
                <span className="text-accent text-sm font-normal">
                  (in collaboration with {profileData.collaborator})
                </span>
              </p>
            </div>

            {/* Editorial Bio Paragraph */}
            <p className="text-base sm:text-lg text-content-secondary leading-relaxed max-w-2xl font-normal">
              Developing the capacity to dissect real-world business challenges, structure rigorous analytical frameworks, and build practical software prototypes. Focused on the convergence of data-driven strategy, software engineering, and applied artificial intelligence.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                icon={<ArrowDown className="w-4 h-4" />}
                iconPosition="right"
              >
                Explore My Work
              </Button>
              <Button
                variant="secondary"
                size="lg"
                href="#contact"
                icon={<ArrowUpRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Contact Me
              </Button>
            </div>

            {/* Social Channels Strip */}
            <div className="pt-6 border-t border-content-border/60">
              <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-content-muted">
                <span className="uppercase tracking-wider text-content-secondary flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-accent" />
                  Connect Directly:
                </span>
                <div className="flex items-center gap-3">
                  {socialLinks.filter(s => s.platform !== 'Email').map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-card hover:bg-surface-hover border border-content-border hover:border-accent/40 text-content-secondary hover:text-content-primary transition-all duration-150"
                      aria-label={`Visit ${social.platform} profile`}
                    >
                      {getIcon(social.platform)}
                      <span>{social.platform}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Visual Portrait Slot */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              {/* Decorative Accent Framing */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-accent/20 via-transparent to-cyanAccent/15 rounded-2xl blur-lg opacity-70" />
              
              <div className="relative bg-surface-card rounded-2xl border border-content-borderStrong overflow-hidden p-6 sm:p-8 space-y-6">
                {/* Visual Top Bar / Coordinates */}
                <div className="flex items-center justify-between pb-4 border-b border-content-border text-xs font-mono text-content-muted">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-surface-elevated border border-content-border" />
                    <span className="w-2.5 h-2.5 rounded-full bg-surface-elevated border border-content-border" />
                    <span className="w-2.5 h-2.5 rounded-full bg-surface-elevated border border-content-border" />
                  </div>
                  <span>PORTRAIT // SPEC-01</span>
                </div>

                {/* Portrait Display Frame */}
                <div className="relative aspect-square w-full rounded-xl bg-surface border border-content-border flex flex-col items-center justify-center p-6 text-center overflow-hidden group">
                  {/* Subtle Grid Lines inside Frame */}
                  <div className="absolute inset-0 bg-[radial-gradient(#1F2433_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

                  {/* Monogram Geometric Mark */}
                  <div className="relative z-10 w-24 h-24 rounded-2xl bg-canvas border border-accent/30 flex items-center justify-center shadow-lg mb-4 group-hover:border-accent transition-colors">
                    <span className="font-mono text-3xl font-extrabold text-content-primary">
                      AC
                    </span>
                    <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyanAccent border-2 border-canvas" />
                  </div>

                  <div className="relative z-10 space-y-1">
                    <h3 className="font-semibold text-sm text-content-primary tracking-tight">
                      Asliddin Choriyev
                    </h3>
                    <p className="text-xs font-mono text-accent">
                      IT for Business &bull; UDEA
                    </p>
                  </div>

                  {/* Ready for photo notice */}
                  <div className="relative z-10 mt-4 px-3 py-1 rounded-full bg-surface-card/80 border border-content-border text-[11px] font-mono text-content-muted">
                    Photo placeholder &bull; Editable
                  </div>
                </div>

                {/* Academic Trajectory Metric */}
                <div className="pt-2 grid grid-cols-2 gap-3 text-left">
                  <div className="p-3 rounded-lg bg-surface/60 border border-content-border">
                    <span className="block text-[11px] font-mono text-content-muted uppercase">
                      Curriculum
                    </span>
                    <span className="block text-xs font-semibold text-content-primary mt-0.5">
                      Coventry Univ. (UK)
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-surface/60 border border-content-border">
                    <span className="block text-[11px] font-mono text-content-muted uppercase">
                      Focus Area
                    </span>
                    <span className="block text-xs font-semibold text-content-primary mt-0.5">
                      Business × Tech
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
