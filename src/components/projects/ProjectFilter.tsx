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
    <div
      className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[#0B1220]/90 border border-content-border"
      role="tablist"
      aria-label="Filter projects by category"
    >
      <button
        type="button"
        role="tab"
        aria-selected={selectedCategory === 'All'}
        onClick={() => onSelectCategory('All')}
        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
          selectedCategory === 'All'
            ? 'brand-cta'
            : 'text-content-secondary hover:text-content-primary hover:bg-brandCobalt/12 border border-transparent'
        }`}
      >
        <span>All</span>
        <span
          className={`font-mono text-[10px] ${
            selectedCategory === 'All' ? 'text-brandIce/85' : 'text-content-muted'
          }`}
        >
          {totalProjects}
        </span>
      </button>

      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.name;

        return (
          <button
            type="button"
            key={cat.name}
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectCategory(cat.name)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
              isSelected
                ? 'brand-cta'
                : 'text-content-secondary hover:text-content-primary hover:bg-brandCobalt/12 border border-transparent'
            }`}
          >
            <span>{cat.name}</span>
            <span
              className={`font-mono text-[10px] ${
                isSelected ? 'text-brandIce/85' : 'text-content-muted'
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
