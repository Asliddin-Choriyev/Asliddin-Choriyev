import React, { useState } from 'react';
import { socialLinks } from '../../data/socials';
import { GitHubIcon, TelegramIcon } from '../common/Icons';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = 'asliddinchoriyev0828@gmail.com';
  const externalProfiles = socialLinks.filter((link) => link.platform !== 'Email');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 border-t border-content-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl specular-surface p-7 sm:p-10 md:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Callout */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] text-content-muted tracking-[0.14em] uppercase">
                <span className="text-content-secondary">06</span>
                <span className="w-3 h-px bg-white/15" aria-hidden="true" />
                <span>Contact</span>
              </div>

              <div className="space-y-3">
                <h2 className="text-3xl sm:text-4xl md:text-[2.65rem] font-semibold tracking-[-0.035em] text-content-primary leading-[1.1]">
                  Let&rsquo;s build something{' '}
                  <span className="font-serif italic font-normal text-content-secondary text-[1.1em]">
                    practical.
                  </span>
                </h2>
                <p className="text-sm sm:text-[15px] text-content-secondary leading-relaxed max-w-lg">
                  Open to junior software, React / React Native, and Python or Telegram bot development roles, internships, and technical collaborations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-content-primary text-canvas font-medium text-sm hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <span>Send an email</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-content-primary font-mono text-xs border border-white/[0.1] hover:border-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emeraldAccent" aria-hidden="true" />
                      <span className="text-emeraldAccent">Copied to clipboard</span>
                    </>
                  ) : (
                    <>
                      <span className="text-content-secondary break-all">{email}</span>
                      <Copy className="w-3.5 h-3.5 text-content-muted shrink-0" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Profiles Ledger */}
            <div className="lg:col-span-5 w-full lg:pt-6">
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-content-muted mb-3">
                Profiles &amp; Channels
              </span>
              <div className="divide-y divide-content-border border-y border-content-border">
                {externalProfiles.map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex items-center justify-between gap-4 group focus:outline-none"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.09] group-hover:border-white/25 flex items-center justify-center text-content-secondary group-hover:text-content-primary transition-colors shrink-0">
                        {link.platform === 'GitHub' ? (
                          <GitHubIcon className="w-4 h-4" />
                        ) : (
                          <TelegramIcon className="w-4 h-4" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <span className="block text-sm font-medium text-content-primary group-hover:text-white transition-colors">
                          {link.label}
                        </span>
                        <span className="block font-mono text-xs text-content-muted truncate">
                          {link.handle}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="w-4 h-4 text-content-muted group-hover:text-content-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
