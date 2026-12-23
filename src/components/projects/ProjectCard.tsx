import React from 'react';
import { ProjectEntry, ProjectStatus } from '../../collections/projects';
import { Card } from '../common/Card';
import { GitHubIcon } from '../common/Icons';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: ProjectEntry;
  index: number;
  onOpenCaseStudy: (slug: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onOpenCaseStudy }) => {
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

  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <Card
      hoverEffect
      onClick={() => onOpenCaseStudy(project.slug)}
      className="p-6 sm:p-7 flex flex-col justify-between group"
    >
      <div className="space-y-5">
        {/* Minimal Editorial Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 font-mono text-[10.5px]">
          <div className="inline-flex items-center gap-1.5 text-content-muted whitespace-nowrap">
            <span className="text-brandCyan/90">{formattedIndex}</span>
            <span className="text-brandCyan/25" aria-hidden="true">/</span>
            <span className="text-content-secondary">{project.primaryCategory}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 text-content-muted whitespace-nowrap">
            <span className={`w-1.5 h-1.5 rounded-full ${getStatusDotColor(project.status)}`} aria-hidden="true" />
            <span>{project.status}</span>
          </div>
        </div>

        {/* Title & Summary */}
        <div className="space-y-2.5">
          <h3 className="text-xl sm:text-[1.35rem] font-semibold tracking-[-0.025em] text-content-primary leading-snug">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenCaseStudy(project.slug);
              }}
              className="text-left w-full flex items-start justify-between gap-3 focus:outline-none focus-visible:underline"
            >
              <span className="group-hover:text-brandIce transition-colors">{project.title}</span>
              <span className="w-7 h-7 rounded-full border border-brandCyan/18 group-hover:border-brandCyan/55 group-hover:bg-brandCobalt/20 flex items-center justify-center shrink-0 mt-0.5 transition-all">
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-content-muted group-hover:text-brandCyan transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          </h3>

          <p className="text-[13.5px] sm:text-sm text-content-secondary leading-[1.68]">
            {project.summary}
          </p>
        </div>

        {/* Clean Unboxed Highlight Lines */}
        {project.capabilities.workingCapabilities.length > 0 && (
          <ul className="space-y-1.5 pt-1">
            {project.capabilities.workingCapabilities.slice(0, 3).map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-2.5 text-xs text-content-secondary/90 leading-relaxed"
              >
                <span className="font-mono text-brandCyan/60 select-none" aria-hidden="true">&mdash;</span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Hairline Footer: Stack + Direct Actions */}
      <div className="pt-5 mt-7 border-t border-content-border space-y-3.5">
        <div className="font-mono text-[11px] text-content-muted leading-relaxed">
          {project.technologies.actuallyUsed.slice(0, 5).join(' · ')}
          {project.technologies.actuallyUsed.length > 5
            ? ` · +${project.technologies.actuallyUsed.length - 5}`
            : ''}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {project.evidenceAndLinks && project.evidenceAndLinks.length > 0 ? (
              project.evidenceAndLinks.map((link) => {
                const isDemo = link.type === 'demo';
                return (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono transition-all ${
                      isDemo
                        ? 'bg-brandCobalt/22 hover:bg-brandCobalt/35 border border-brandCyan/35 hover:border-brandCyan/65 text-brandIce'
                        : 'bg-[#0E172A] hover:bg-brandCobalt/18 border border-brandCyan/16 hover:border-brandCyan/40 text-content-primary'
                    }`}
                  >
                    {link.type === 'github' && <GitHubIcon className="w-3 h-3" />}
                    <span>{link.type === 'github' ? 'GitHub' : link.label}</span>
                    <ArrowUpRight className="w-3 h-3 text-brandCyan/70" aria-hidden="true" />
                  </a>
                );
              })
            ) : (
              <span className="font-mono text-[11px] text-content-muted">
                Local / Unpublished codebase
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenCaseStudy(project.slug);
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-content-secondary group-hover:text-brandCyan transition-colors focus:outline-none focus-visible:underline ml-auto"
          >
            <span>Case study</span>
            <span className="font-mono transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>
    </Card>
  );
};
