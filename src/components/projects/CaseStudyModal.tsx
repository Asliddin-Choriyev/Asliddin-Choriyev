import React, { useEffect, useRef, useState } from 'react';
import { ProjectEntry } from '../../collections/projects';
import { GitHubIcon } from '../common/Icons';
import { getProjectStatusDotColor } from './ProjectCard';
import { useLanguage } from '../../i18n';
import {
  X,
  AlertCircle,
  ArrowUpRight,
  ChevronRight,
  ChevronLeft,
  Maximize2,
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
  const { t } = useLanguage();
  const modal = t.projects.modal;

  const modalContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const gallery = project?.media?.gallery ?? [];
  const safeSlideIndex =
    gallery.length > 0 ? Math.min(activeSlideIndex, gallery.length - 1) : 0;
  const currentSlide = gallery[safeSlideIndex] || null;

  useEffect(() => {
    setActiveSlideIndex(0);
    setLightboxOpen(false);
  }, [project?.id, isOpen]);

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
        if (lightboxOpen) {
          e.stopPropagation();
          setLightboxOpen(false);
          return;
        }
        onClose();
        return;
      }

      if (gallery.length > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        if (lightboxOpen) {
          e.preventDefault();
          setActiveSlideIndex((prev) =>
            e.key === 'ArrowRight'
              ? (prev + 1) % gallery.length
              : (prev - 1 + gallery.length) % gallery.length
          );
          return;
        }
      }

      if (e.key === 'Tab' && modalContainerRef.current && !lightboxOpen) {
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
  }, [isOpen, onClose, lightboxOpen, gallery.length]);

  if (!isOpen) return null;

  if (!project) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto overflow-x-hidden"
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
          className="relative w-full max-w-[calc(100vw-1.5rem)] sm:max-w-md min-w-0 my-auto specular-surface brand-top-beam border-brandCyan/25 rounded-2xl z-10 overflow-hidden p-6 sm:p-8 text-center space-y-4 modal-enter"
        >
          <div className="w-10 h-10 rounded-full bg-brandCobalt/15 border border-brandCyan/25 flex items-center justify-center mx-auto text-brandCyan">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h3 id="not-found-title" className="text-lg font-semibold text-content-primary">
            {modal.notFoundTitle}
          </h3>
          <p className="text-sm text-content-secondary leading-relaxed">
            {modal.notFoundBodyPrefix}{' '}
            {requestedSlug && (
              <code className="text-xs font-mono text-brandIce bg-brandCobalt/20 px-1.5 py-0.5 rounded break-all">
                #{requestedSlug}
              </code>
            )}{' '}
            {modal.notFoundBodySuffix}
          </p>
          <div className="pt-2">
            <button
              type="button"
              ref={closeButtonRef}
              onClick={onClose}
              className="px-5 py-2 rounded-full brand-cta font-medium text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
            >
              {modal.backToProjects}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const categoryLabel = t.projects.categories[project.primaryCategory] || project.primaryCategory;
  const statusLabel = t.projects.statuses[project.status] || project.status;

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto overflow-x-hidden"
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
          className="relative w-full max-w-[calc(100vw-1.25rem)] sm:max-w-3xl min-w-0 my-auto bg-[#0B111F] border border-brandCyan/25 brand-top-beam rounded-2xl shadow-[0_24px_64px_-16px_rgba(0,40,120,0.65)] z-10 overflow-hidden max-h-[90vh] flex flex-col modal-enter"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 sm:gap-4 px-4 py-3.5 sm:px-8 sm:py-5 border-b border-content-border bg-[#0B111F]/95 backdrop-blur-md sticky top-0 z-20 shrink-0 min-w-0">
            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-content-muted">
                <span className="text-brandCyan/90">{categoryLabel}</span>
                <span className="text-brandCyan/25" aria-hidden="true">
                  /
                </span>
                <span className="inline-flex items-center gap-1.5 text-content-secondary">
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${getProjectStatusDotColor(
                      project.status
                    )}`}
                    aria-hidden="true"
                  />
                  <span>{statusLabel}</span>
                </span>
              </div>
              <h2
                id="project-detail-title"
                className="text-lg sm:text-2xl font-semibold tracking-[-0.025em] text-content-primary break-words"
              >
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              ref={closeButtonRef}
              onClick={onClose}
              className="p-2 rounded-full text-content-secondary hover:text-brandCyan hover:bg-brandCobalt/15 border border-transparent hover:border-brandCyan/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/50 shrink-0"
              aria-label={modal.closeAria}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 sm:p-8 overflow-y-auto overflow-x-hidden min-w-0 flex-1 space-y-6 sm:space-y-7 divide-y divide-content-border">
            {/* Overview */}
            <div className="space-y-4 min-w-0">
              <p className="text-[15px] sm:text-base text-content-primary font-medium leading-relaxed break-words">
                {project.tagline}
              </p>
              <p className="text-sm text-content-secondary leading-[1.7] break-words">
                {project.summary}
              </p>

              {/* Responsive Original Screenshot Gallery */}
              {currentSlide && gallery.length > 0 && (
                <div className="pt-2 space-y-3 min-w-0 max-w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85 mr-1">
                        {modal.screenshotsHeading}
                      </span>
                      {gallery.length > 1 &&
                        gallery.map((img, idx) => {
                          const isSelected = idx === safeSlideIndex;
                          const deviceName = img.device
                            ? modal.devices[img.device] || img.device
                            : null;
                          const label = deviceName
                            ? `${deviceName}${
                                gallery.filter((g) => g.device === img.device).length > 1
                                  ? ` ${idx + 1}`
                                  : ''
                              }`
                            : modal.viewFallback(idx + 1);
                          return (
                            <button
                              key={img.src}
                              type="button"
                              onClick={() => setActiveSlideIndex(idx)}
                              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
                                isSelected
                                  ? 'brand-cta font-medium'
                                  : 'bg-[#070D1A] border border-brandCyan/15 text-content-secondary hover:text-content-primary'
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#070D1A] hover:bg-brandCobalt/20 border border-brandCyan/20 text-xs font-mono text-brandIce transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 shrink-0"
                      aria-label={modal.expandAria}
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-brandCyan" aria-hidden="true" />
                      <span>{modal.expandButton}</span>
                    </button>
                  </div>

                  {/* Main Aspect-Preserving Stage */}
                  <div
                    className={`relative rounded-xl bg-[#060B15] border border-brandCyan/18 p-2 flex items-center justify-center min-h-[180px] sm:min-h-[220px] min-w-0 max-w-full overflow-hidden ${
                      gallery.length > 1 ? 'sm:px-14 sm:py-3' : 'sm:p-3'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="block w-full min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 rounded-lg cursor-zoom-in"
                      aria-label={modal.zoomAria}
                    >
                      <img
                        src={currentSlide.src}
                        alt={currentSlide.alt}
                        className="max-h-[220px] sm:max-h-[360px] w-auto max-w-full mx-auto object-contain rounded-lg"
                      />
                    </button>

                    {gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlideIndex(
                              (safeSlideIndex - 1 + gallery.length) % gallery.length
                            )
                          }
                          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#08090D]/90 hover:bg-brandCobalt/40 border border-brandCyan/30 items-center justify-center text-brandIce transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                          aria-label={modal.prevAria}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlideIndex((safeSlideIndex + 1) % gallery.length)
                          }
                          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#08090D]/90 hover:bg-brandCobalt/40 border border-brandCyan/30 items-center justify-center text-brandIce transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                          aria-label={modal.nextAria}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Mobile Dedicated Gallery Navigation Controls */}
                  {gallery.length > 1 && (
                    <div className="flex sm:hidden items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlideIndex(
                            (safeSlideIndex - 1 + gallery.length) % gallery.length
                          )
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#070D1A] hover:bg-brandCobalt/25 border border-brandCyan/25 font-mono text-[11px] text-brandIce transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                        aria-label={modal.prevAria}
                      >
                        <ChevronLeft className="w-3.5 h-3.5 text-brandCyan" aria-hidden="true" />
                        <span>{modal.prevButton}</span>
                      </button>
                      <span className="font-mono text-[11px] text-content-muted">
                        {safeSlideIndex + 1} / {gallery.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlideIndex((safeSlideIndex + 1) % gallery.length)
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#070D1A] hover:bg-brandCobalt/25 border border-brandCyan/25 font-mono text-[11px] text-brandIce transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                        aria-label={modal.nextAria}
                      >
                        <span>{modal.nextButton}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-brandCyan" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {/* Caption & Thumbnail Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-content-muted min-w-0">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      {currentSlide.device && (
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-brandCobalt/18 border border-brandCyan/25 text-brandCyan shrink-0">
                          {modal.devices[currentSlide.device] || currentSlide.device}
                        </span>
                      )}
                      <span className="min-w-0 break-words">
                        {currentSlide.caption || currentSlide.alt}
                      </span>
                    </div>
                    {gallery.length > 1 && (
                      <span className="hidden sm:inline font-mono text-[11px] shrink-0">
                        {safeSlideIndex + 1} / {gallery.length}
                      </span>
                    )}
                  </div>

                  {gallery.length > 1 && (
                    <div className="flex items-center gap-2 w-full max-w-full min-w-0 overflow-x-auto pb-1">
                      {gallery.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setActiveSlideIndex(idx)}
                          aria-label={modal.selectScreenshotAria(idx + 1, img.alt)}
                          className={`relative w-16 h-11 sm:w-20 sm:h-13 rounded-lg overflow-hidden border transition-all shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
                            idx === safeSlideIndex
                              ? 'border-brandCyan ring-1 ring-brandCyan/50 opacity-100'
                              : 'border-brandCyan/15 opacity-60 hover:opacity-90'
                          }`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            className="w-full h-full object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* What I Built */}
            <div className="pt-6 space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85">
                {modal.whatIBuiltHeading}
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

            {/* Current Status & Notes */}
            <div className="pt-6 space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85">
                {modal.statusAndNotesHeading}
              </h3>
              <div className="p-3.5 sm:p-4 rounded-xl bg-[#070D1A] border border-brandCyan/16 space-y-2.5 text-xs sm:text-sm text-content-secondary leading-relaxed">
                <p>{project.statusNote}</p>
                {project.ownership.disclaimer && (
                  <p className="pt-2.5 border-t border-content-border text-xs sm:text-[13px] text-content-muted">
                    {project.ownership.disclaimer}
                  </p>
                )}
              </div>
            </div>

            {/* Technologies Used */}
            <div className="pt-6 space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/85">
                {modal.technologiesHeading}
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
                  const linkLabel =
                    link.type === 'github'
                      ? t.projects.githubRepoLabel
                      : isDemo
                        ? t.projects.liveDemoLabel
                        : link.label;
                  return (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
                        isDemo
                          ? 'brand-cta'
                          : 'bg-[#0F182B] hover:bg-brandCobalt/18 border border-brandCyan/22 hover:border-brandCyan/45 text-content-primary'
                      }`}
                    >
                      {link.type === 'github' && <GitHubIcon className="w-3.5 h-3.5" />}
                      <span>{linkLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Aspect-Ratio-Preserving Lightbox */}
      {lightboxOpen && currentSlide && (
        <div
          className="fixed inset-0 z-[60] bg-[#04070E]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — ${modal.fullSizeAriaSuffix}`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="w-full max-w-6xl flex items-center justify-between gap-4 mb-3 text-xs font-mono text-content-secondary"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 min-w-0">
              {currentSlide.device && (
                <span className="px-2.5 py-0.5 rounded-full bg-brandCobalt/25 border border-brandCyan/35 text-brandCyan shrink-0">
                  {modal.devices[currentSlide.device] || currentSlide.device}
                </span>
              )}
              <span className="truncate text-content-primary">
                {currentSlide.caption || currentSlide.alt}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0E172A] hover:bg-brandCobalt/25 border border-brandCyan/30 text-brandIce focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 shrink-0"
              aria-label={modal.closeLightboxAria}
            >
              <span>{modal.closeLightboxButton}</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className={`relative flex items-center justify-center max-w-6xl w-full flex-grow min-h-0 min-w-0 ${
              gallery.length > 1 ? 'sm:px-16' : ''
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentSlide.src}
              alt={currentSlide.alt}
              className="max-h-[76vh] sm:max-h-[82vh] max-w-full w-auto h-auto object-contain rounded-xl border border-brandCyan/20 shadow-2xl"
            />

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlideIndex((safeSlideIndex - 1 + gallery.length) % gallery.length)
                  }
                  className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#08090D]/90 hover:bg-brandCobalt/40 border border-brandCyan/35 items-center justify-center text-brandIce focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                  aria-label={modal.prevAria}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlideIndex((safeSlideIndex + 1) % gallery.length)
                  }
                  className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#08090D]/90 hover:bg-brandCobalt/40 border border-brandCyan/35 items-center justify-center text-brandIce focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
                  aria-label={modal.nextAria}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {gallery.length > 1 && (
            <div
              className="flex sm:hidden items-center justify-center gap-4 mt-3"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveSlideIndex((safeSlideIndex - 1 + gallery.length) % gallery.length)
                }
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#0E172A] border border-brandCyan/30 font-mono text-xs text-brandIce"
                aria-label={modal.prevAria}
              >
                <ChevronLeft className="w-4 h-4 text-brandCyan" />
                <span>{modal.prevButton}</span>
              </button>
              <span className="font-mono text-xs text-content-secondary">
                {safeSlideIndex + 1} / {gallery.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveSlideIndex((safeSlideIndex + 1) % gallery.length)}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#0E172A] border border-brandCyan/30 font-mono text-xs text-brandIce"
                aria-label={modal.nextAria}
              >
                <span>{modal.nextButton}</span>
                <ChevronRight className="w-4 h-4 text-brandCyan" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
};
