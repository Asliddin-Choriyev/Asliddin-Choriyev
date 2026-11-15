import React from 'react';
import { profileData } from '../../data/profile';
import { socialLinks } from '../../data/socials';
import { Button } from '../common/Button';
import { ArrowDown, ArrowUpRight, Compass, Sparkles } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, TelegramIcon, EmailIcon } from '../common/Icons';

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
        return <EmailIcon className="w-4 h-4" />;
    }
  };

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
                {profileData.academicDirection} &bull;{' '}
                <span className="text-content-primary">
                  {profileData.university}
                </span>{' '}
                <span className="text-accent text-sm font-normal block sm:inline mt-1 sm:mt-0">
                  (in collaboration with {profileData.collaborator})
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

            {/* Social Channels Strip */}
            <div className="pt-4 border-t border-content-border/60">
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-mono text-content-muted">
                <span className="uppercase tracking-wider text-content-secondary flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-accent" />
                  Connect:
                </span>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  {socialLinks.map((social) => (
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
                  STUDENT &bull; BUILDER
                </span>
              </div>

              {/* Central Geometric Monogram Representation */}
              <div className="flex-1 flex flex-col items-center justify-center relative my-6">
                <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-cyanAccent/5 rounded-xl border border-content-border/40 pointer-events-none" />
                
                {/* Monogram Box */}
                <div className="relative z-10 w-24 h-24 rounded-2xl bg-surface-card border-2 border-content-border flex items-center justify-center shadow-lg group-hover:border-accent transition-colors">
                  <span className="font-mono text-3xl font-extrabold text-content-primary tracking-tighter">
                    AC
                  </span>
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyanAccent animate-ping" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyanAccent" />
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
