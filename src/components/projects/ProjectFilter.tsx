import React from 'react';

interface CategoryOption {
  name: string;
  count: number;
}

interface ProjectFilterProps {
  categories: CategoryOption[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  totalProjects: number;
}

export const ProjectFilter: React.FC<ProjectFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  totalProjects,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Filter projects by category">
      {/* "All" Option */}
      <button
        role="tab"
        aria-selected={selectedCategory === 'All'}
        onClick={() => onSelectCategory('All')}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          selectedCategory === 'All'
            ? 'bg-accent text-canvas font-semibold shadow-subtle-glow'
            : 'bg-surface-card hover:bg-surface-hover text-content-secondary hover:text-content-primary border border-content-border'
        }`}
      >
        <span>All Initiatives</span>
        <span
          className={`text-[10px] px-1.5 py-0.5 rounded-full ${
            selectedCategory === 'All' ? 'bg-canvas/20 text-canvas' : 'bg-surface-elevated text-content-muted'
          }`}
        >
          {totalProjects}
        </span>
      </button>

      {/* Dynamically derived categories */}
      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.name;

        return (
          <button
            key={cat.name}
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectCategory(cat.name)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              isSelected
                ? 'bg-accent text-canvas font-semibold shadow-subtle-glow'
                : 'bg-surface-card hover:bg-surface-hover text-content-secondary hover:text-content-primary border border-content-border'
            }`}
          >
            <span>{cat.name}</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                isSelected ? 'bg-canvas/20 text-canvas' : 'bg-surface-elevated text-content-muted'
              }`}
            >
              {cat.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
