import React from 'react';
import { useLanguage } from '../../i18n';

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
  const { t } = useLanguage();

  return (
    <div
      className="flex xl:inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[#0B1220]/90 border border-content-border w-full xl:w-auto max-w-full min-w-0"
      role="tablist"
      aria-label={t.projects.filterAria}
    >
      <button
        type="button"
        role="tab"
        aria-selected={selectedCategory === 'All'}
        onClick={() => onSelectCategory('All')}
        className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
          selectedCategory === 'All'
            ? 'brand-cta'
            : 'text-content-secondary hover:text-content-primary hover:bg-brandCobalt/12 border border-transparent'
        }`}
      >
        <span>{t.projects.allFilter}</span>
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
        const displayCategory = t.projects.categories[cat.name] || cat.name;

        return (
          <button
            type="button"
            key={cat.name}
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectCategory(cat.name)}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
              isSelected
                ? 'brand-cta'
                : 'text-content-secondary hover:text-content-primary hover:bg-brandCobalt/12 border border-transparent'
            }`}
          >
            <span>{displayCategory}</span>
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
