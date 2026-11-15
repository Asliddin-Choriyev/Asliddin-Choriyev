import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Card } from '../common/Card';
import { socialLinks } from '../../data/socials';
import { GitHubIcon, LinkedInIcon, TelegramIcon, EmailIcon } from '../common/Icons';
import { Send, ArrowUpRight, CheckCircle2, Mail, GraduationCap } from 'lucide-react';

const getIcon = (platform: string) => {
  switch (platform) {
    case 'GitHub':
      return <GitHubIcon className="w-5 h-5" />;
    case 'LinkedIn':
      return <LinkedInIcon className="w-5 h-5" />;
    case 'Telegram':
      return <TelegramIcon className="w-5 h-5" />;
    case 'University Email':
      return <GraduationCap className="w-5 h-5 text-accent" />;
    default:
      return <EmailIcon className="w-5 h-5" />;
  }
};

export const ContactSection: React.FC = () => {
  const [copiedPersonal, setCopiedPersonal] = useState(false);
  const [copiedUni, setCopiedUni] = useState(false);

  const personalEmail = 'asliddinchoriyev0828@gmail.com';
  const universityEmail = 'choriyeva@uni.coventry.ac.uk';

  const copyToClipboard = (text: string, isUni: boolean) => {
    navigator.clipboard.writeText(text).then(() => {
      if (isUni) {
        setCopiedUni(true);
        setTimeout(() => setCopiedUni(false), 2000);
      } else {
        setCopiedPersonal(true);
        setTimeout(() => setCopiedPersonal(false), 2000);
      }
    });
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 border-t border-content-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 // GET IN TOUCH"
          title="Contact & Communication"
          subtitle="Open to academic discussions, student volunteering initiatives, hackathons, and internship opportunities."
          alignment="center"
        />

        <div className="max-w-4xl mx-auto">
          {/* Primary CTA Card */}
          <Card hoverEffect={false} className="p-8 md:p-12 text-center mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 mb-6">
              <Send className="w-6 h-6 text-accent" />
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-content-primary mb-3">
              Let&rsquo;s Connect
            </h3>

            <p className="text-content-secondary text-sm md:text-base max-w-lg mx-auto mb-6 leading-relaxed">
              Whether you&rsquo;re interested in discussing a software project, university collaboration, or internship opportunities &mdash; I&rsquo;d be glad to connect.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${personalEmail}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-canvas font-semibold text-xs uppercase font-mono tracking-wider hover:bg-accent-hover transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email Me Directly
              </a>
              <button
                onClick={() => copyToClipboard(personalEmail, false)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-elevated text-content-primary font-mono text-xs border border-content-border hover:border-accent/40 transition-all"
                title="Click to copy personal email"
              >
                {copiedPersonal ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emeraldAccent" />
                    <span>Personal Copied!</span>
                  </>
                ) : (
                  <>
                    <span className="text-content-secondary">{personalEmail}</span>
                    <span className="text-[10px] text-accent uppercase tracking-wider ml-1">Copy</span>
                  </>
                )}
              </button>
              <button
                onClick={() => copyToClipboard(universityEmail, true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-elevated text-content-primary font-mono text-xs border border-content-border hover:border-accent/40 transition-all"
                title="Click to copy university email"
              >
                {copiedUni ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emeraldAccent" />
                    <span>Uni Copied!</span>
                  </>
                ) : (
                  <>
                    <span className="text-content-secondary">{universityEmail}</span>
                    <span className="text-[10px] text-accent uppercase tracking-wider ml-1">Copy</span>
                  </>
                )}
              </button>
            </div>
          </Card>

          {/* Social & University Channels Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target={link.url.startsWith('mailto:') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                className="group"
              >
                <Card hoverEffect className="p-5 flex items-center gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-surface-elevated border border-content-border flex items-center justify-center text-content-muted group-hover:text-accent group-hover:border-accent/40 transition-colors">
                    {getIcon(link.platform)}
                  </div>
                  <div className="flex-grow min-w-0">
                    <span className="block font-semibold text-content-primary text-sm">
                      {link.platform}
                    </span>
                    <span className="block font-mono text-xs text-content-muted truncate">
                      {link.handle}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-content-muted group-hover:text-accent transition-colors flex-shrink-0" />
                </Card>
              </a>
            ))}
          </div>

          {/* Availability Status */}
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-card border border-content-border">
              <span className="w-2 h-2 rounded-full bg-emeraldAccent animate-pulse" />
              <span className="font-mono text-xs text-content-secondary">
                Full-time student &bull; Open for collaborative academic &amp; software projects
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
