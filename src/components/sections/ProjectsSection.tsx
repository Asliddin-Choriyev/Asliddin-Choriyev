import React, { useState, useMemo } from 'react';
import { getAllProjects, getCategoriesWithCounts } from '../../collections/projects';
import { ProjectFilter } from '../projects/ProjectFilter';
import { ProjectCard } from '../projects/ProjectCard';
import { CaseStudyModal } from '../projects/CaseStudyModal';
import { SectionHeading } from '../common/SectionHeading';
import { useProjectRoute } from '../../hooks/useProjectRoute';
import { FolderGit2 } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { activeSlug, activeProject, openProject, closeProject } = useProjectRoute();

  const allProjects = useMemo(() => getAllProjects(), []);
  const categories = useMemo(() => getCategoriesWithCounts(), []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return allProjects;
    return allProjects.filter((p) => p.primaryCategory === selectedCategory);
  }, [allProjects, selectedCategory]);

  const gridLayoutClass =
    filteredProjects.length === 1
      ? 'grid grid-cols-1 max-w-2xl'
      : filteredProjects.length === 2
        ? 'grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch'
        : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 items-stretch';

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="studio-container">
        <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-6 mb-10 md:mb-12">
          <SectionHeading
            index="01"
            eyebrow="Selected Work"
            title="Independent projects &"
            serifAccent="working systems."
            subtitle="Cross-platform React Native mobile apps, asynchronous Python Telegram bots, FastAPI analytical tools, and React web builds."
            className="!mb-0"
          />

          {categories.length > 1 && (
            <div className="shrink-0">
              <ProjectFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                totalProjects={allProjects.length}
              />
            </div>
          )}
        </div>

        {filteredProjects.length > 0 ? (
          <div className={gridLayoutClass}>
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onOpenCaseStudy={openProject}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 rounded-2xl specular-surface text-center space-y-3">
            <FolderGit2 className="w-7 h-7 text-content-muted mx-auto" aria-hidden="true" />
            <h4 className="text-base font-medium text-content-primary">
              No projects in this category
            </h4>
            <p className="text-xs text-content-secondary max-w-sm mx-auto">
              Select another filter above to view all published builds.
            </p>
          </div>
        )}

        <CaseStudyModal
          project={activeProject}
          isOpen={Boolean(activeSlug)}
          requestedSlug={activeSlug}
          onClose={closeProject}
        />
      </div>
    </section>
  );
};
