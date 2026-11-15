import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { skillsData } from '../../data/skills';
import { Code2, Cpu, Terminal, Sparkles, ChevronRight } from 'lucide-react';

const groupIcons: Record<string, React.ReactNode> = {
  programming: <Code2 className="w-5 h-5" />,
  ai: <Cpu className="w-5 h-5" />,
  'software-dev': <Terminal className="w-5 h-5" />,
  'currently-learning': <Sparkles className="w-5 h-5" />,
};

export const SkillsSection: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState(skillsData[0].id);
  const current = skillsData.find((g) => g.id === activeGroup) ?? skillsData[0];

  return (
    <section id="skills" className="relative py-24 md:py-32 border-t border-content-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 // TECHNICAL EXPERTISE & LEARNING"
          title="Technical Skills & Focus Areas"
          subtitle="Practical programming, local artificial intelligence experimentation, software development tools, and active algorithmic training."
        />

        {/* Group Tabs */}
        <div className="flex flex-wrap gap-3 mb-10" role="tablist" aria-label="Skill categories">
          {skillsData.map((group) => (
            <button
              key={group.id}
              role="tab"
              aria-selected={activeGroup === group.id}
              onClick={() => setActiveGroup(group.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs uppercase tracking-wider transition-all duration-200 border ${
                activeGroup === group.id
                  ? 'bg-accent/10 text-accent border-accent/30'
                  : 'bg-surface-card text-content-secondary border-content-border hover:border-content-borderStrong hover:text-content-primary'
              }`}
            >
              {groupIcons[group.id] || <Code2 className="w-5 h-5" />}
              <span className="hidden sm:inline">{group.title}</span>
              <span className="sm:hidden">{group.badge}</span>
              <span
                className={`ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${
                  activeGroup === group.id
                    ? 'bg-accent/20 text-accent'
                    : 'bg-surface-elevated text-content-muted'
                }`}
              >
                {group.skills.length}
              </span>
            </button>
          ))}
        </div>

        {/* Active Group Content */}
        <div role="tabpanel" aria-label={current.title}>
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Badge
                variant={current.id === 'currently-learning' ? 'amber' : 'accent'}
                size="md"
              >
                {current.badge}
              </Badge>
            </div>
            <p className="text-content-secondary text-sm md:text-base max-w-2xl leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {current.skills.map((skill) => (
              <Card key={skill.name} hoverEffect className="p-5 group">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0">
                    <ChevronRight
                      className={`w-4 h-4 ${
                        current.id === 'currently-learning'
                          ? 'text-amberAccent'
                          : 'text-accent'
                      } opacity-60 group-hover:opacity-100 transition-opacity`}
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-content-primary text-sm mb-1.5">
                      {skill.name}
                    </h4>
                    <p className="text-content-secondary text-xs leading-relaxed">
                      {skill.context}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Summary Bar */}
        <div className="mt-12 flex flex-wrap items-center gap-4 px-5 py-4 rounded-xl bg-surface-subtle border border-content-border">
          <span className="font-mono text-xs text-content-muted uppercase tracking-wider">
            Practical Capabilities:
          </span>
          {skillsData.map((g) => (
            <span key={g.id} className="font-mono text-xs text-content-secondary">
              {g.title}:{' '}
              <span className="text-content-primary font-semibold">
                {g.skills.length}
              </span>
            </span>
          ))}
          <span className="font-mono text-xs text-accent ml-auto">
            {skillsData.reduce((a, g) => a + g.skills.length, 0)} tracked areas
          </span>
        </div>
      </div>
    </section>
  );
};
