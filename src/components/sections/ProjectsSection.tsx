import React, { useState, useMemo } from 'react';
import { getSelectedProjects, getCategoriesWithCounts } from '../../collections/projects';
import { ProjectFilter } from '../projects/ProjectFilter';
import { ProjectCard } from '../projects/ProjectCard';
import { CaseStudyModal } from '../projects/CaseStudyModal';
import { SectionHeading } from '../common/SectionHeading';
import { useProjectRoute } from '../../hooks/useProjectRoute';
import { getLocalizedProject, useLanguage } from '../../i18n';
import { FolderGit2 } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const { locale, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const { activeSlug, activeProject, openProject, closeProject } = useProjectRoute();

  const rawSelectedProjects = useMemo(() => getSelectedProjects(), []);
  const selectedProjects = useMemo(
    () => rawSelectedProjects.map((p) => getLocalizedProject(p, locale)),
    [rawSelectedProjects, locale]
  );
  const selectedCategories = useMemo(() => getCategoriesWithCounts(), []);

  const localizedActiveProject = useMemo(
    () => (activeProject ? getLocalizedProject(activeProject, locale) : null),
    [activeProject, locale]
  );

  const filteredSelected = useMemo(() => {
    if (selectedCategory === 'All') return selectedProjects;
    return selectedProjects.filter((p) => p.primaryCategory === selectedCategory);
  }, [selectedProjects, selectedCategory]);

  const gridLayoutClass =
    filteredSelected.length === 1
      ? 'grid grid-cols-1 max-w-2xl'
      : filteredSelected.length === 2
        ? 'grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch'
        : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 items-stretch';

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="studio-container">
        <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-6 mb-10 md:mb-12">
          <SectionHeading
            index="01"
            title={t.projects.title}
            subtitle={t.projects.subtitle}
            className="!mb-0"
          />

          {selectedCategories.length > 1 && (
            <div className="w-full xl:w-auto min-w-0 max-w-full">
              <ProjectFilter
                categories={selectedCategories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                totalProjects={selectedProjects.length}
              />
            </div>
          )}
        </div>

        {filteredSelected.length > 0 ? (
          <div className={gridLayoutClass}>
            {filteredSelected.map((project, idx) => (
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
            <h3 className="text-base font-medium text-content-primary">
              {t.projects.noCategoryTitle}
            </h3>
            <p className="text-xs text-content-secondary max-w-sm mx-auto">
              {t.projects.noCategoryBody}
            </p>
          </div>
        )}

        <CaseStudyModal
          project={localizedActiveProject}
          isOpen={Boolean(activeSlug)}
          requestedSlug={activeSlug}
          onClose={closeProject}
        />
      </div>
    </section>
  );
};
