import React, { useEffect, useRef } from 'react';
import { ProjectEntry, ProjectStatus } from '../../collections/projects';
import { GitHubIcon } from '../common/Icons';
import { X, AlertCircle, ArrowUpRight } from 'lucide-react';

interface CaseStudyModalProps {
  project: ProjectEntry | null;
  isOpen: boolean;
  requestedSlug?: string | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  isOpen,
  requestedSlug,
  onClose,
}) => {
  const modalContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 40);
    } else {
      document.body.style.overflow = 'unset';
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalContainerRef.current) {
        const focusableElements = modalContainerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  if (!project) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="not-found-title"
      >
        <div
          className="fixed inset-0 bg-[#04070E]/85 backdrop-blur-md"
          onClick={onClose}
          aria-hidden="true"
        />
        <div
          ref={modalContainerRef}
          className="relative w-full max-w-md my-auto specular-surface brand-top-beam border-brandCyan/25 rounded-2xl z-10 overflow-hidden p-8 text-center space-y-4 modal-enter"
        >
          <div className="w-10 h-10 rounded-full bg-brandCobalt/15 border border-brandCyan/25 flex items-center justify-center mx-auto text-brandCyan">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h3 id="not-found-title" className="text-lg font-semibold text-content-primary">
            Project Not Found
          </h3>
          <p className="text-sm text-content-secondary leading-relaxed">
            The requested project{' '}
            {requestedSlug && (
              <code className="text-xs font-mono text-brandIce bg-brandCobalt/20 px-1.5 py-0.5 rounded">
                #{requestedSlug}
              </code>
            )}{' '}
            could not be found.
          </p>
          <div className="pt-2">
            <button
              type="button"
              ref={closeButtonRef}
              onClick={onClose}
              className="px-5 py-2 rounded-full brand-cta font-medium text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
            >
              Back to Work
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getStatusDotColor = (status: ProjectStatus): string => {
    switch (status) {
      case 'Live Deployment':
      case 'Completed':
        return 'bg-emeraldAccent';
      case 'Active Build':
        return 'bg-cyanAccent';
      case 'Functional · Pending Approval':
        return 'bg-amberAccent';
      default:
        return 'bg-white/40';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      <div
        className="fixed inset-0 bg-[#04070E]/85 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={modalContainerRef}
        className="relative w-full max-w-3xl my-auto bg-[#0B111F] border border-brandCyan/25 brand-top-beam rounded-2xl shadow-[0_24px_64px_-16px_rgba(0,40,120,0.65)] z-10 overflow-hidden max-h-[90vh] flex flex-col modal-enter"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 sm:px-8 border-b border-content-border bg-[#0B111F]/95 backdrop-blur-md sticky top-0 z-20">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-content-muted">
              <span className="text-brandCyan/90">{project.primaryCategory}</span>
              <span className="text-brandCyan/25" aria-hidden="true">/</span>
              <span className="inline-flex items-center gap-1.5 text-content-secondary">
                <span className={`w-1.5 h-1.5 rounded-full ${getStatusDotColor(project.status)}`} aria-hidden="true" />
                <span>{project.status}</span>
              </span>
            </div>
            <h2 id="project-detail-title" className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-content-primary">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 rounded-full text-content-secondary hover:text-brandCyan hover:bg-brandCobalt/15 border border-transparent hover:border-brandCyan/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50 shrink-0"
            aria-label="Close project details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-7 divide-y divide-content-border">
          {/* Overview */}
          <div className="space-y-4">
            <p className="text-[15px] sm:text-base text-content-primary font-medium leading-relaxed">
              {project.tagline}
            </p>
            <p className="text-sm text-content-secondary leading-[1.7]">
              {project.summary}
            </p>

            {/* Metadata Strip */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-[#0F182B] border border-brandCyan/15">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-content-muted">
                  Role &amp; Ownership
                </dt>
                <dd className="mt-1 text-xs sm:text-sm text-content-primary font-medium">
                  {project.ownership.role} ({project.ownership.nature})
                </dd>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0F182B] border border-brandCyan/15">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-content-muted">
                  Release Status
                </dt>
                <dd className="mt-1 text-xs sm:text-sm text-content-secondary">
                  {project.statusNote}
                </dd>
              </div>
            </dl>

            {/* Honest Disclaimer Notice */}
            {project.ownership.disclaimer && (
              <div className="p-4 rounded-xl bg-amberAccent/[0.06] border border-amberAccent/25 text-xs sm:text-[13px] text-content-secondary leading-relaxed">
                <strong className="text-amberAccent font-mono text-[11px] uppercase tracking-wider block mb-1">
                  Independent Tool Notice
                </strong>
                {project.ownership.disclaimer}
              </div>
            )}
          </div>

          {/* Engineering Contributions */}
          <div className="pt-6 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85">
              Engineering &amp; Implementation
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-content-secondary leading-relaxed">
              {project.ownership.personalContribution.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono text-[11px] text-brandCyan/80 mt-0.5 select-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities & Scope */}
          <div className="pt-6 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85">
              Implemented Capabilities
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-content-secondary leading-relaxed">
              {project.capabilities.workingCapabilities.map((cap, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono text-brandCyan/60 select-none" aria-hidden="true">&mdash;</span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            {project.capabilities.currentScope && (
              <p className="text-xs text-content-muted pt-2 font-mono">
                Scope: {project.capabilities.currentScope}
              </p>
            )}
          </div>

          {/* Technologies */}
          <div className="pt-6 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85">
              Stack
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.actuallyUsed.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-3 py-1 rounded-full bg-[#0F182B] border border-brandCyan/18 text-content-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* External Links */}
          {project.evidenceAndLinks && project.evidenceAndLinks.length > 0 && (
            <div className="pt-6 flex flex-wrap items-center gap-3">
              {project.evidenceAndLinks.map((link, idx) => {
                const isDemo = link.type === 'demo';
                return (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                      isDemo
                        ? 'brand-cta'
                        : 'bg-[#0F182B] hover:bg-brandCobalt/18 border border-brandCyan/22 hover:border-brandCyan/45 text-content-primary'
                    }`}
                  >
                    {link.type === 'github' && <GitHubIcon className="w-3.5 h-3.5" />}
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
