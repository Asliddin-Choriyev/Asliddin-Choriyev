import React from 'react';
import { ProjectEntry, ProjectStatus } from '../../collections/projects';
import { Card } from '../common/Card';
import { GitHubIcon } from '../common/Icons';
import { ArrowUpRight, Images } from 'lucide-react';
import { useLanguage } from '../../i18n';

interface ProjectCardProps {
  project: ProjectEntry;
  index: number;
  onOpenCaseStudy: (slug: string) => void;
}

export const getProjectStatusDotColor = (status: ProjectStatus): string => {
  switch (status) {
    case 'Fully working':
    case 'Live Deployment':
    case 'Personal App · In Use':
    case 'Completed':
      return 'bg-emeraldAccent';
    case 'Partially working':
    case 'Pending Approval':
      return 'bg-amberAccent';
    case 'In development':
    case 'Active Development':
    case 'MVP · Active Development':
    case 'Prototype · Config Required':
      return 'bg-cyanAccent';
    case 'UI Build · Static':
      return 'bg-brandBlue';
    default:
      return 'bg-white/45';
  }
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onOpenCaseStudy }) => {
  const { t } = useLanguage();
  const formattedIndex = String(index + 1).padStart(2, '0');
  const categoryLabel = t.projects.categories[project.primaryCategory] || project.primaryCategory;
  const statusLabel = t.projects.statuses[project.status] || project.status;

  const getUnpublishedLabel = (entry: ProjectEntry): string => {
    if (entry.id === 'proj-udea-edulab-bot' || entry.status === 'Pending Approval') {
      return t.projects.unpublishedLabels.pendingPermission;
    }
    if (entry.id === 'proj-dayos-mobile' || entry.status === 'Personal App · In Use') {
      return t.projects.unpublishedLabels.personalPhoneApp;
    }
    return t.projects.unpublishedLabels.localUnpublished;
  };

  return (
    <Card
      hoverEffect
      onClick={() => onOpenCaseStudy(project.slug)}
      className="p-5 sm:p-7 flex flex-col justify-between group"
    >
      <div className="space-y-4 min-w-0">
        {/* Eyebrow & Consistent Status */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 font-mono text-[11px] min-w-0">
          <div className="inline-flex items-center gap-1.5 text-content-muted min-w-0">
            <span className="text-brandCyan/90 shrink-0">{formattedIndex}</span>
            <span className="text-brandCyan/25 shrink-0" aria-hidden="true">
              /
            </span>
            <span className="text-content-secondary break-words">{categoryLabel}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 text-content-secondary min-w-0">
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${getProjectStatusDotColor(
                project.status
              )}`}
              aria-hidden="true"
            />
            <span className="break-words">{statusLabel}</span>
          </div>
        </div>

        {/* Original Screenshot Thumbnail (only rendered when genuine screenshots exist) */}
        {project.media && (
          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#060B15] border border-brandCyan/16">
            <img
              src={project.media.thumbnail}
              alt={project.media.thumbnailAlt}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            />
            {project.media.gallery.length > 1 && (
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#08090D]/85 backdrop-blur-sm border border-brandCyan/25 font-mono text-[10.5px] text-brandIce">
                <Images className="w-3 h-3 text-brandCyan" aria-hidden="true" />
                <span>{t.projects.viewsCount(project.media.gallery.length)}</span>
              </span>
            )}
          </div>
        )}

        {/* Title & Concise Purpose */}
        <div className="space-y-2 min-w-0">
          <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.025em] text-content-primary leading-snug min-w-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenCaseStudy(project.slug);
              }}
              className="text-left w-full flex items-start justify-between gap-3 min-w-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60"
            >
              <span className="group-hover:text-brandIce transition-colors min-w-0 break-words">
                {project.title}
              </span>
              <span className="w-7 h-7 rounded-full border border-brandCyan/18 group-hover:border-brandCyan/55 group-hover:bg-brandCobalt/20 flex items-center justify-center shrink-0 mt-0.5 transition-all">
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-content-muted group-hover:text-brandCyan transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          </h3>

          <p className="text-[13.5px] sm:text-sm text-content-secondary leading-[1.62]">
            {project.cardSummary}
          </p>
        </div>

        {/* 2-3 Concise Key Features */}
        {project.cardHighlights.length > 0 && (
          <ul className="space-y-1.5 pt-0.5">
            {project.cardHighlights.slice(0, 3).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs text-content-secondary/95 leading-relaxed"
              >
                <span className="font-mono text-brandCyan/70 select-none" aria-hidden="true">
                  &mdash;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer: Concise Tech Tags + Actions */}
      <div className="pt-4 mt-5 border-t border-content-border space-y-3.5">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-[#080F1E] border border-brandCyan/14 text-content-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap items-center gap-2">
            {project.evidenceAndLinks && project.evidenceAndLinks.length > 0 ? (
              project.evidenceAndLinks.map((link) => {
                const isDemo = link.type === 'demo';
                const linkLabel =
                  link.type === 'github'
                    ? t.projects.githubLabel
                    : isDemo
                      ? t.projects.liveDemoLabel
                      : link.label;
                return (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
                      isDemo
                        ? 'bg-brandCobalt/22 hover:bg-brandCobalt/35 border border-brandCyan/35 hover:border-brandCyan/65 text-brandIce'
                        : 'bg-[#0E172A] hover:bg-brandCobalt/18 border border-brandCyan/16 hover:border-brandCyan/40 text-content-primary'
                    }`}
                  >
                    {link.type === 'github' && <GitHubIcon className="w-3 h-3" />}
                    <span>{linkLabel}</span>
                    <ArrowUpRight className="w-3 h-3 text-brandCyan/70" aria-hidden="true" />
                  </a>
                );
              })
            ) : (
              <span className="font-mono text-[11px] text-content-muted">
                {getUnpublishedLabel(project)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenCaseStudy(project.slug);
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-content-secondary group-hover:text-brandCyan transition-colors rounded px-1 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ml-auto"
          >
            <span>{t.projects.detailsButton}</span>
            <span
              className="font-mono transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              &rarr;
            </span>
          </button>
        </div>
      </div>
    </Card>
  );
};
