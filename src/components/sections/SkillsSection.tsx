import React, { useMemo } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { SkillGroup, SkillProficiency } from '../../types';
import { useLanguage } from '../../i18n';
import { Layout, Terminal, Cpu, GitBranch, BookOpen, Sparkles } from 'lucide-react';

const competencyIcons: Record<string, React.ElementType> = {
  frontend: Layout,
  python: Terminal,
  algorithms: Cpu,
  tools: GitBranch,
  'doc-assisted': BookOpen,
};

const getLevelBadgeStyle = (level: SkillProficiency): string => {
  switch (level) {
    case 'Independent Development':
      return 'bg-brandCyan/12 border-brandCyan/35 text-brandCyan';
    case 'Development Tools':
      return 'bg-emeraldAccent/10 border-emeraldAccent/30 text-emeraldAccent';
    case 'Documentation-Assisted':
      return 'bg-brandCobalt/20 border-brandBlue/40 text-brandIce';
    case 'Foundational Knowledge':
      return 'bg-[#09101E] border-white/15 text-content-secondary';
  }
};

const getLevelDotStyle = (level: SkillProficiency): string => {
  switch (level) {
    case 'Independent Development':
      return 'bg-brandCyan';
    case 'Development Tools':
      return 'bg-emeraldAccent';
    case 'Documentation-Assisted':
      return 'bg-brandBlue';
    case 'Foundational Knowledge':
      return 'bg-content-muted';
  }
};

export const SkillsSection: React.FC = () => {
  const { t } = useLanguage();
  const groups = t.skills.groups;
  const aiApproach = t.skills.aiApproach;

  const activeLevels = useMemo(() => {
    const seen = new Set<SkillProficiency>();
    groups.forEach((group) => seen.add(group.level));
    return Array.from(seen);
  }, [groups]);

  const independentGroups = useMemo(
    () => groups.filter((group) => group.level !== 'Documentation-Assisted'),
    [groups]
  );

  const docAssistedGroups = useMemo(
    () => groups.filter((group) => group.level === 'Documentation-Assisted'),
    [groups]
  );

  const renderCompetencyCard = (group: SkillGroup, fullWidth = false) => {
    const Icon = competencyIcons[group.id] || Terminal;
    const isDocAssisted = group.level === 'Documentation-Assisted';

    return (
      <div
        key={group.id}
        className={`min-w-0 max-w-full rounded-2xl p-5 sm:p-7 flex flex-col justify-between space-y-4 ${
          isDocAssisted
            ? 'bg-[#0A1120] border border-brandBlue/28 shadow-[inset_0_1px_0_rgba(56,189,248,0.1)]'
            : 'specular-surface brand-top-beam'
        } ${fullWidth ? 'w-full' : ''}`}
      >
        <div className="space-y-4 min-w-0">
          <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-content-border min-w-0">
            <div className="space-y-2 min-w-0">
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-content-primary break-words">
                {group.title}
              </h3>

              <span
                className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${getLevelBadgeStyle(
                  group.level
                )}`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${getLevelDotStyle(group.level)}`}
                  aria-hidden="true"
                />
                <span>{t.skills.levelLabels[group.level]}</span>
              </span>
            </div>

            <div className="w-9 h-9 rounded-xl bg-brandCobalt/15 border border-brandCyan/25 flex items-center justify-center text-brandCyan shrink-0">
              <Icon className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            {group.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-3 py-1 rounded-lg bg-[#070D1A] border border-brandCyan/20 text-content-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="text-[13.5px] sm:text-sm text-content-secondary leading-[1.68] break-words">
            {group.description}
          </p>

          {group.notes && group.notes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 min-w-0">
              {group.notes.map((note) => (
                <div
                  key={note.label}
                  className="min-w-0 p-3.5 rounded-xl bg-[#070D1A] border border-brandCyan/14 space-y-1"
                >
                  <span className="block font-mono text-xs font-medium text-brandIce">
                    {note.label}
                  </span>
                  <p className="text-xs text-content-secondary leading-relaxed break-words">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section id="skills" className="py-16 md:py-24 border-t border-content-border">
      <div className="studio-container">
        <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-6 mb-10 md:mb-12">
          <SectionHeading
            index="02"
            title={t.skills.title}
            subtitle={t.skills.subtitle}
            className="!mb-0"
          />

          <div
            className="w-full xl:w-auto max-w-full min-w-0 rounded-2xl bg-[#0A111F] border border-content-border px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs"
            aria-label={t.skills.keyAria}
          >
            {activeLevels.map((lvl) => (
              <div key={lvl} className="inline-flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${getLevelDotStyle(lvl)}`}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] text-content-primary">
                  {t.skills.levelLabels[lvl]}
                </span>
                <span className="text-content-muted hidden sm:inline">
                  &mdash; {t.skills.levelDescriptions[lvl]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5 sm:space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {independentGroups.map((group) => renderCompetencyCard(group))}
          </div>

          {docAssistedGroups.map((group) => renderCompetencyCard(group, true))}

          {/* Visually Distinct AI-Assisted Development Approach Subsection */}
          <div className="min-w-0 max-w-full rounded-2xl bg-gradient-to-r from-[#091224] via-[#0B162C] to-[#091224] border border-brandCyan/22 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
            <div className="w-10 h-10 rounded-xl bg-brandCobalt/20 border border-brandCyan/30 flex items-center justify-center text-brandCyan shrink-0">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="space-y-1.5 min-w-0">
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-brandCyan/90">
                {aiApproach.tag}
              </span>
              <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-content-primary">
                {aiApproach.title}
              </h3>
              <p className="text-[13.5px] sm:text-sm text-content-secondary leading-[1.68] max-w-4xl">
                {aiApproach.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
