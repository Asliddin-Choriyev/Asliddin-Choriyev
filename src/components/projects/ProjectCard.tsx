import React from 'react';
import { ProjectEntry, ProjectStatus } from '../../collections/projects';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ArrowUpRight, CheckCircle2, Clock, Users, User } from 'lucide-react';

interface ProjectCardProps {
  project: ProjectEntry;
  onOpenCaseStudy: (slug: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenCaseStudy }) => {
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
    <Card
      onClick={() => onOpenCaseStudy(project.slug)}
      className="p-6 sm:p-7 flex flex-col justify-between group transition-all duration-200 cursor-pointer hover:border-accent/40"
    >
      <div className="space-y-4">
        {/* Top Eyebrow Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-content-border">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-accent uppercase tracking-wider">
              {project.primaryCategory}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Nature of Ownership */}
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-content-muted">
              {project.ownership.nature === 'Individual' ? (
                <User className="w-3 h-3 text-content-secondary" />
              ) : (
                <Users className="w-3 h-3 text-cyanAccent" />
              )}
              <span>{project.ownership.nature}</span>
            </span>

            {/* Status Badge */}
            <Badge variant={getStatusVariant(project.status)} size="sm" dot>
              {project.status}
            </Badge>
          </div>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-1.5">
          <h3 className="text-xl font-bold text-content-primary group-hover:text-accent transition-colors flex items-center justify-between">
            <span>{project.title}</span>
            <ArrowUpRight className="w-4 h-4 text-content-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2" />
          </h3>
          <p className="text-xs sm:text-sm text-accent font-medium leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Summary */}
        <p className="text-xs sm:text-sm text-content-secondary leading-relaxed line-clamp-3">
          {project.summary}
        </p>

        {/* Working Capabilities or Status Nuance Highlight */}
        {project.capabilities?.workingCapabilities && project.capabilities.workingCapabilities.length > 0 ? (
          <div className="p-3 rounded-lg bg-surface/70 border border-content-border space-y-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-emeraldAccent flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-emeraldAccent" />
              Verified Working Feature
            </span>
            <p className="text-xs text-content-secondary line-clamp-2">
              {project.capabilities.workingCapabilities[0]}
            </p>
          </div>
        ) : project.statusNuance ? (
          <div className="p-3 rounded-lg bg-surface/70 border border-content-border space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-amberAccent flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-amberAccent" />
              Development Stage
            </span>
            <p className="text-xs text-content-secondary">
              {project.statusNuance}
            </p>
          </div>
        ) : null}

        {/* Technologies Actually Used (if populated) */}
        {project.technologies?.actuallyUsed && project.technologies.actuallyUsed.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.actuallyUsed.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-elevated text-content-secondary border border-content-border"
              >
                {tech}
              </span>
            ))}
            {project.technologies.actuallyUsed.length > 3 && (
              <span className="text-[11px] font-mono px-1.5 py-0.5 text-content-muted">
                +{project.technologies.actuallyUsed.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer Strip */}
      <div className="pt-5 mt-5 border-t border-content-border flex items-center justify-between text-xs">
        <span className="font-mono text-content-muted text-[11px]">
          {project.timeline?.lastUpdated ? `Updated ${project.timeline.lastUpdated}` : 'Case Study Available'}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenCaseStudy(project.slug);
          }}
          className="inline-flex items-center gap-1 text-xs font-mono text-accent hover:text-accent-hover font-medium focus:outline-none focus-visible:underline"
        >
          <span>Read Case Study</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </Card>
  );
};
