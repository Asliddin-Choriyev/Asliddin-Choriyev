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

  // All published projects from the content collection
  const allProjects = useMemo(() => getAllProjects(), []);

  // Dynamically derived category pills with project counts
  const categories = useMemo(() => getCategoriesWithCounts(), []);

  // Filtered project list
  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return allProjects;
    return allProjects.filter((p) => p.primaryCategory === selectedCategory);
  }, [allProjects, selectedCategory]);

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-content-border/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 // INITIATIVES & EXPLORATION"
          title="Projects & Practical Initiatives"
          subtitle="An extensible portfolio of practical experiments, software prototypes, and business analysis concepts. Each initiative reflects genuine learning, architectural decisions, and current progress."
        />

        {/* Dynamic Category Filter Bar */}
        <ProjectFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          totalProjects={allProjects.length}
        />

        {/* Dynamic Project Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={openProject}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 rounded-2xl bg-surface-card border border-content-border text-center space-y-3">
            <FolderGit2 className="w-8 h-8 text-content-muted mx-auto" />
            <h4 className="text-base font-semibold text-content-primary">
              No initiatives in this category yet
            </h4>
            <p className="text-xs text-content-secondary max-w-sm mx-auto">
              This category has no published entries yet. Check back as new academic and technical work is documented.
            </p>
          </div>
        )}

        {/* Dynamic Case Study Modal Overlay */}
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
