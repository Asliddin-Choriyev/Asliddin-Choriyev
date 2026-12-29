import React, { useState } from 'react';
import { CONTACT_DETAILS, socialLinks } from '../../data/socials';
import { GitHubIcon, TelegramIcon } from '../common/Icons';
import { ArrowUpRight, Check, Copy, FileText, Loader2, Mail, Phone, Send, AlertCircle } from 'lucide-react';
import { useLanguage } from '../../i18n';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'activation' | 'error'>('idle');

  const email = CONTACT_DETAILS.email;
  const directProfiles = socialLinks.filter((link) => link.platform !== 'Email');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = t.contact.form.errors.nameRequired;
    }

    if (!trimmedEmail) {
      nextErrors.email = t.contact.form.errors.emailRequired;
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = t.contact.form.errors.emailInvalid;
    }

    if (!trimmedMessage) {
      nextErrors.message = t.contact.form.errors.messageRequired;
    } else if (trimmedMessage.length < 10) {
      nextErrors.message = t.contact.form.errors.messageTooShort;
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    setSubmitStatus('idle');

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (honey.trim()) {
      setSubmitStatus('success');
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
          _replyto: senderEmail.trim(),
          _subject: `Portfolio Message — ${name.trim()}`,
          _template: 'table',
          _captcha: 'false',
          _honey: honey,
        }),
      });

      const data: { success?: boolean | string; message?: string } | null = await response
        .json()
        .catch(() => null);

      const isSuccess =
        response.ok && Boolean(data && (data.success === true || data.success === 'true'));

      if (isSuccess) {
        setSubmitStatus('success');
        setName('');
        setSenderEmail('');
        setMessage('');
        setErrors({});
      } else if (data?.message && /activat/i.test(data.message)) {
        setSubmitStatus('activation');
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setName('');
    setSenderEmail('');
    setMessage('');
    setHoney('');
    setErrors({});
    setSubmitStatus('idle');
  };

  const focusMessageForm = () => {
    const input = document.getElementById('contact-name') as HTMLInputElement | null;
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      input.focus({ preventScroll: true });
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 border-t border-content-border">
      <div className="studio-container">
        <div className="min-w-0 rounded-3xl specular-surface brand-top-beam relative overflow-hidden p-5 sm:p-10 md:p-14">
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brandCobalt/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start min-w-0">
            {/* Left Callout & Direct Profiles */}
            <div className="lg:col-span-6 min-w-0 space-y-7">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2.5 font-mono text-[11px] text-content-muted tracking-[0.14em] uppercase">
                  <span className="text-brandCyan font-medium">05</span>
                  <span className="w-5 h-px bg-brandCyan/35" aria-hidden="true" />
                </div>

                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl md:text-[2.35rem] font-semibold tracking-[-0.035em] text-content-primary leading-[1.12]">
                    {t.contact.title}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-content-secondary leading-relaxed max-w-lg">
                    {t.contact.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 min-w-0">
                  <button
                    type="button"
                    onClick={focusMessageForm}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full brand-cta font-medium text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                  >
                    <span>{t.contact.sendEmailButton}</span>
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={t.contact.copyEmailAria}
                    className="inline-flex items-center gap-2 max-w-full min-w-0 px-3.5 sm:px-4 py-2.5 rounded-full bg-[#0E1729] hover:bg-brandCobalt/16 text-content-primary font-mono text-xs border border-brandCyan/22 hover:border-brandCyan/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="w-3.5 h-3.5 text-emeraldAccent shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-emeraldAccent truncate">
                          {t.contact.copiedLabel}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-content-secondary truncate min-w-0">{email}</span>
                        <Copy
                          className="w-3.5 h-3.5 text-brandCyan/75 shrink-0"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>

                  <a
                    href="#/cv"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0E1729] hover:bg-brandCobalt/18 border border-brandCyan/22 hover:border-brandCyan/50 text-xs font-medium text-brandIce transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                  >
                    <FileText className="w-3.5 h-3.5 text-brandCyan" aria-hidden="true" />
                    <span>{t.contact.openCvButton}</span>
                  </a>
                </div>
              </div>

              {/* Profiles Ledger */}
              <div className="pt-2">
                <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85 mb-3">
                  {t.contact.profilesHeading}
                </span>
                <div className="divide-y divide-content-border border-y border-content-border">
                  {directProfiles.map((link) => {
                    const isExternalWeb = link.url.startsWith('http');
                    return (
                      <a
                        key={link.platform}
                        href={link.url}
                        target={isExternalWeb ? '_blank' : undefined}
                        rel={isExternalWeb ? 'noopener noreferrer' : undefined}
                        className="py-3 flex items-center justify-between gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50 rounded-lg"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="w-9 h-9 rounded-full bg-[#0E1729] border border-brandCyan/20 group-hover:border-brandCyan/55 group-hover:bg-brandCobalt/20 flex items-center justify-center text-content-secondary group-hover:text-brandCyan transition-all shrink-0">
                            {link.platform === 'GitHub' ? (
                              <GitHubIcon className="w-4 h-4" />
                            ) : link.platform === 'Phone' ? (
                              <Phone className="w-4 h-4" aria-hidden="true" />
                            ) : (
                              <TelegramIcon className="w-4 h-4" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="block text-sm font-medium text-content-primary group-hover:text-brandIce transition-colors">
                              {t.contact.socialLabels[link.platform]}
                            </span>
                            <span className="block font-mono text-xs text-content-muted truncate">
                              {link.handle}
                            </span>
                          </div>
                        </div>

                        <ArrowUpRight
                          className="w-4 h-4 text-content-muted group-hover:text-brandCyan transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Validated Quick Email Composer */}
            <div className="lg:col-span-6 min-w-0 w-full">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl bg-[#070D1A] border border-brandCyan/18 p-5 sm:p-6 space-y-4 min-w-0"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-brandCyan">
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h3 className="text-sm sm:text-base font-semibold text-content-primary">
                      {t.contact.form.heading}
                    </h3>
                  </div>
                  <p className="text-xs text-content-muted leading-relaxed">
                    {t.contact.form.helperNote}
                  </p>
                </div>

                <input
                  type="text"
                  name="_honey"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5 min-w-0">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] text-content-secondary"
                    >
                      {t.contact.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={t.contact.form.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B1222] border text-xs sm:text-sm text-content-primary placeholder:text-content-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50 ${
                        errors.name
                          ? 'border-amberAccent/70'
                          : 'border-brandCyan/16 focus:border-brandCyan/50'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="flex items-center gap-1.5 text-[11.5px] text-amberAccent"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5 min-w-0">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] text-content-secondary"
                    >
                      {t.contact.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder={t.contact.form.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B1222] border text-xs sm:text-sm text-content-primary placeholder:text-content-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50 ${
                        errors.email
                          ? 'border-amberAccent/70'
                          : 'border-brandCyan/16 focus:border-brandCyan/50'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="flex items-center gap-1.5 text-[11.5px] text-amberAccent"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5 min-w-0">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] text-content-secondary"
                  >
                    {t.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={t.contact.form.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B1222] border text-xs sm:text-sm text-content-primary placeholder:text-content-muted resize-y focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50 ${
                      errors.message
                        ? 'border-amberAccent/70'
                        : 'border-brandCyan/16 focus:border-brandCyan/50'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-[11.5px] text-amberAccent"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {submitStatus === 'success' && (
                  <div
                    role="status"
                    className="p-3 rounded-xl bg-emeraldAccent/10 border border-emeraldAccent/30 text-xs text-emeraldAccent leading-relaxed"
                  >
                    {t.contact.form.successMessage}
                  </div>
                )}

                {submitStatus === 'activation' && (
                  <div
                    role="status"
                    className="p-3 rounded-xl bg-amberAccent/10 border border-amberAccent/35 text-xs text-amberAccent leading-relaxed"
                  >
                    {t.contact.form.activationMessage}
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-amberAccent/10 border border-amberAccent/35 text-xs text-amberAccent leading-relaxed"
                  >
                    {t.contact.form.errorMessage}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full brand-cta text-xs sm:text-sm font-medium disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        <span>{t.contact.form.sendingButton}</span>
                      </>
                    ) : (
                      <>
                        <span>{t.contact.form.submitButton}</span>
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  {(name || senderEmail || message || Object.keys(errors).length > 0) && !isSending && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-3 py-1.5 rounded-full font-mono text-xs text-content-muted hover:text-content-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50"
                    >
                      {t.contact.form.resetButton}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
