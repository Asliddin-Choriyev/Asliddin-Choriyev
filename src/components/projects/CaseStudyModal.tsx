import React, { useEffect, useRef } from 'react';
import { ProjectEntry, ProjectStatus } from '../../collections/projects';
import { Badge } from '../common/Badge';
import {
  X,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Clock,
  Layers,
  Lightbulb,
  ExternalLink,
  Code2,
  Users,
  User,
  ArrowRight,
  ShieldCheck,
  Scale
} from 'lucide-react';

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

  // Focus management: save previous focus, focus modal on open, restore on close
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      // Focus close button on open
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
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

  // Keyboard navigation: Escape key listener and Tab focus trapping
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
        return;
      }

      // Tab key focus trap
      if (e.key === 'Tab' && modalContainerRef.current) {
        const focusableElements = modalContainerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          // Shift + Tab
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          // Tab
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

  // Graceful handling of invalid project slugs
  if (!project) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="not-found-title"
      >
        <div
          className="fixed inset-0 bg-canvas/90 backdrop-blur-md transition-opacity duration-300"
          onClick={onClose}
          aria-hidden="true"
        />
        <div
          ref={modalContainerRef}
          className="relative w-full max-w-md my-auto bg-surface-card border border-content-borderStrong rounded-2xl shadow-2xl z-10 overflow-hidden p-8 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="w-12 h-12 rounded-full bg-amberAccent/10 border border-amberAccent/30 flex items-center justify-center mx-auto text-amberAccent">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 id="not-found-title" className="text-xl font-bold text-content-primary">
            Initiative Not Found
          </h3>
          <p className="text-sm text-content-secondary leading-relaxed">
            The requested project URL{' '}
            {requestedSlug && (
              <code className="text-xs font-mono text-accent bg-surface-elevated px-1.5 py-0.5 rounded">
                #{requestedSlug}
              </code>
            )}{' '}
            does not exist or may have been relocated.
          </p>
          <div className="pt-2">
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg bg-accent text-canvas font-semibold text-xs font-mono uppercase tracking-wider hover:bg-accent-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent"
            >
              Return to All Projects
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getStatusVariant = (status: ProjectStatus): 'amber' | 'cyan' | 'emerald' | 'default' => {
    switch (status) {
      case 'Prototype':
      case 'Completed':
      case 'Ongoing':
        return 'emerald';
      case 'In Development':
      case 'In Progress':
      case 'University Project':
        return 'cyan';
      case 'Concept Development':
      case 'Exploring':
      case 'Planning':
        return 'amber';
      default:
        return 'default';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-canvas/90 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div
        ref={modalContainerRef}
        className="relative w-full max-w-4xl my-auto bg-surface-card border border-content-borderStrong rounded-2xl shadow-2xl z-10 overflow-hidden max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Sticky Header */}
        <div className="flex items-center justify-between px-6 py-4 sm:px-8 sm:py-5 border-b border-content-border bg-surface/80 backdrop-blur-md sticky top-0 z-20">
          <div className="space-y-1 pr-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                {project.primaryCategory}
              </span>
              <span className="text-content-muted text-xs">&bull;</span>
              <Badge variant={getStatusVariant(project.status)} size="sm" dot>
                {project.status}
              </Badge>
              {project.statusNuance && (
                <span className="text-[11px] font-mono text-content-muted hidden sm:inline">
                  ({project.statusNuance})
                </span>
              )}
            </div>
            <h2 id="case-study-title" className="text-xl sm:text-2xl font-bold text-content-primary">
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 rounded-lg text-content-secondary hover:text-content-primary hover:bg-surface-elevated transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent shrink-0"
            aria-label="Close case study dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Case Study Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 divide-y divide-content-border/60">
          {/* 1. Overview & Tagline */}
          <div className="space-y-4">
            <p className="text-base sm:text-lg text-accent font-medium leading-relaxed">
              {project.tagline}
            </p>
            <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
              {project.summary}
            </p>

            {/* Ownership & Contribution Box */}
            <div className="p-5 rounded-xl bg-surface border border-content-border space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-content-border/60 text-xs font-mono">
                <span className="text-content-primary flex items-center gap-1.5 font-semibold">
                  {project.ownership.nature === 'Individual' ? (
                    <User className="w-4 h-4 text-accent" />
                  ) : (
                    <Users className="w-4 h-4 text-cyanAccent" />
                  )}
                  <span>Role: {project.ownership.role}</span>
                </span>
                <span className="text-content-muted">
                  Ownership: {project.ownership.nature}
                </span>
              </div>

              {project.ownership.teamNote && (
                <p className="text-xs text-content-secondary italic">
                  {project.ownership.teamNote}
                </p>
              )}

              <div className="space-y-1.5 pt-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-content-muted block">
                  My Specific Contribution:
                </span>
                <ul className="space-y-1.5 text-xs sm:text-sm text-content-secondary">
                  {project.ownership.personalContribution.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ArrowRight className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 2. Problem & Context (if present) */}
          {project.problemAndContext && (
            <div className="pt-6 space-y-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amberAccent" />
                <h3 className="font-bold text-base text-content-primary uppercase tracking-wide font-mono text-xs">
                  Problem & Context
                </h3>
              </div>
              <p className="text-sm text-content-secondary leading-relaxed">
                {project.problemAndContext.summary}
              </p>
              {project.problemAndContext.keyFrictions && project.problemAndContext.keyFrictions.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {project.problemAndContext.keyFrictions.map((friction, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-surface/80 border border-content-border text-xs text-content-secondary flex items-start gap-2">
                      <span className="text-amberAccent shrink-0">&bull;</span>
                      <span>{friction}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. Proposed Solution (if present) */}
          {project.proposedSolution && (
            <div className="pt-6 space-y-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-accent" />
                <h3 className="font-bold text-base text-content-primary uppercase tracking-wide font-mono text-xs">
                  Proposed Solution & System Architecture
                </h3>
              </div>
              <p className="text-sm text-content-secondary leading-relaxed">
                {project.proposedSolution.summary}
              </p>
              {project.proposedSolution.keyMechanisms && project.proposedSolution.keyMechanisms.length > 0 && (
                <div className="space-y-2 pt-1">
                  {project.proposedSolution.keyMechanisms.map((mech, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-surface/80 border border-content-border flex items-start gap-2.5 text-xs sm:text-sm text-content-secondary">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{mech}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 4. Research & Reasoning (if present) */}
          {project.researchAndReasoning && (
            <div className="pt-6 space-y-4">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyanAccent" />
                <h3 className="font-bold text-base text-content-primary uppercase tracking-wide font-mono text-xs">
                  Analytical Research & Frameworks
                </h3>
              </div>

              {project.researchAndReasoning.frameworksExplored && (
                <div className="flex flex-wrap gap-2">
                  {project.researchAndReasoning.frameworksExplored.map((fw) => (
                    <Badge key={fw} variant="cyan" size="sm" isMono={false}>
                      {fw}
                    </Badge>
                  ))}
                </div>
              )}

              {project.researchAndReasoning.observations && (
                <ul className="space-y-2 text-xs sm:text-sm text-content-secondary">
                  {project.researchAndReasoning.observations.map((obs, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-cyanAccent font-mono text-xs">&rarr;</span>
                      <span>{obs}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* 5. Technologies: Actually Used vs Planned */}
          {project.technologies && (
            <div className="pt-6 space-y-4">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-accent" />
                <h3 className="font-bold text-base text-content-primary uppercase tracking-wide font-mono text-xs">
                  Technologies & Tools
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Actually Used */}
                <div className="p-4 rounded-xl bg-surface border border-content-border space-y-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-emeraldAccent flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emeraldAccent" />
                    Actually Used in Project
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.actuallyUsed.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-surface-elevated text-content-primary border border-content-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Planned / Evaluated */}
                {project.technologies.plannedOrEvaluated && (
                  <div className="p-4 rounded-xl bg-surface border border-content-border space-y-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-content-muted flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-content-muted" />
                      Planned / Evaluated for Future
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.plannedOrEvaluated.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-1 rounded bg-surface-card text-content-secondary border border-content-border/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 6. Working Capabilities vs Planned Roadmap */}
          {project.capabilities && (
            <div className="pt-6 space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emeraldAccent" />
                <h3 className="font-bold text-base text-content-primary uppercase tracking-wide font-mono text-xs">
                  Capabilities & Implementation Status
                </h3>
              </div>

              <div className="space-y-3">
                {/* Working Features */}
                {project.capabilities.workingCapabilities && project.capabilities.workingCapabilities.length > 0 && (
                  <div className="p-4 rounded-xl bg-surface-subtle border border-emeraldAccent/20 space-y-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-emeraldAccent font-semibold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emeraldAccent" />
                      Verified Working Components
                    </span>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-content-secondary">
                      {project.capabilities.workingCapabilities.map((cap, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emeraldAccent shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Current In-Progress Work */}
                {project.capabilities.currentWork && project.capabilities.currentWork.length > 0 && (
                  <div className="p-4 rounded-xl bg-surface border border-cyanAccent/20 space-y-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-cyanAccent font-semibold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyanAccent" />
                      Current Work In Progress
                    </span>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-content-secondary">
                      {project.capabilities.currentWork.map((cap, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Clock className="w-3.5 h-3.5 text-cyanAccent shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Planned Capabilities */}
                {project.capabilities.plannedCapabilities && project.capabilities.plannedCapabilities.length > 0 && (
                  <div className="p-4 rounded-xl bg-surface-card border border-content-border space-y-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-content-muted flex items-center gap-2">
                      <HelpCircle className="w-3.5 h-3.5 text-content-muted" />
                      Planned Future Capabilities
                    </span>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-content-secondary">
                      {project.capabilities.plannedCapabilities.map((cap, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-content-muted">
                          <span className="font-mono text-xs">&bull;</span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 7. Key Decisions & Analytical Trade-Offs (if present) */}
          {project.decisionsAndTradeoffs && project.decisionsAndTradeoffs.length > 0 && (
            <div className="pt-6 space-y-4">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-accent" />
                <h3 className="font-bold text-base text-content-primary uppercase tracking-wide font-mono text-xs">
                  Key Decisions & Strategic Trade-Offs
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {project.decisionsAndTradeoffs.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-surface border border-content-border space-y-2">
                    <h4 className="font-semibold text-xs sm:text-sm text-content-primary">
                      {item.decision}
                    </h4>
                    <p className="text-xs text-content-secondary">
                      <strong className="text-content-primary font-medium">Rationale:</strong> {item.rationale}
                    </p>
                    {item.tradeoff && (
                      <p className="text-xs text-content-muted">
                        <strong className="text-content-secondary font-medium">Trade-off:</strong> {item.tradeoff}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. Challenges & Lessons Learned (if present) */}
          {project.challengesAndLessons && project.challengesAndLessons.length > 0 && (
            <div className="pt-6 space-y-3">
              <h3 className="font-bold text-base text-content-primary uppercase tracking-wide font-mono text-xs">
                Challenges & Lessons Learned
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-content-secondary">
                {project.challengesAndLessons.map((lesson, idx) => (
                  <li key={idx} className="p-3 rounded-lg bg-surface/60 border border-content-border flex items-start gap-2">
                    <span className="text-accent font-mono text-xs mt-0.5">&rarr;</span>
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 9. Evidence & External Links (if present) */}
          {project.evidenceAndLinks && project.evidenceAndLinks.length > 0 && (
            <div className="pt-6 space-y-3">
              <h3 className="font-bold text-base text-content-primary uppercase tracking-wide font-mono text-xs">
                Evidence, Repositories & Artifacts
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.evidenceAndLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-content-border hover:border-accent/40 text-xs font-mono text-content-primary hover:text-accent transition-colors"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-accent" />
                    {link.isPlaceholder && (
                      <span className="text-[10px] text-content-muted">({link.note || 'Placeholder'})</span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
