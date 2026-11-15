import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { insightsData } from '../../data/insights';
import { BookOpen, Clock, Tag, ChevronDown, ChevronUp } from 'lucide-react';

const categoryVariant = (cat: string) => {
  switch (cat) {
    case 'Business Strategy': return 'amber' as const;
    case 'AI & Technology': return 'cyan' as const;
    case 'Product Thinking': return 'accent' as const;
    default: return 'default' as const;
  }
};

export const InsightsSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="insights" className="relative py-24 md:py-32 border-t border-content-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 // Reflections & Analysis"
          title="Development Journal"
          subtitle="Written reflections on technology decisions, programming challenges, and lessons learned through hands-on project work."
        />

        <div className="space-y-6">
          {insightsData.map((article) => {
            const isExpanded = expandedId === article.id;

            return (
              <Card key={article.id} hoverEffect={!isExpanded} className="overflow-hidden">
                <button
                  onClick={() => toggle(article.id)}
                  className="w-full text-left p-6 md:p-8"
                  aria-expanded={isExpanded}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-grow">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <Badge variant={categoryVariant(article.category)} size="sm" dot>
                          {article.category}
                        </Badge>
                        <span className="flex items-center gap-1.5 font-mono text-xs text-content-muted">
                          <Clock className="w-3 h-3" />
                          {article.readTime}
                        </span>
                        <span className="font-mono text-xs text-content-muted">
                          {article.date}
                        </span>
                      </div>

                      <h3 className="text-lg md:text-xl font-semibold text-content-primary mb-2 leading-snug">
                        {article.title}
                      </h3>

                      <p className="text-content-secondary text-sm md:text-base leading-relaxed max-w-3xl">
                        {article.summary}
                      </p>
                    </div>

                    <div className="flex-shrink-0 self-center">
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-accent" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-content-muted" />
                      )}
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-6 md:px-8 pb-6 md:pb-8 border-t border-content-border">
                    <div className="pt-6 space-y-4 max-w-3xl">
                      {article.content.map((paragraph, i) => (
                        <p key={i} className="text-content-secondary text-sm md:text-base leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {article.tags.length > 0 && (
                      <div className="mt-6 flex flex-wrap items-center gap-2">
                        <Tag className="w-3.5 h-3.5 text-content-muted" />
                        {article.tags.map((tag) => (
                          <Badge key={tag} variant="outline" size="sm" isMono={false}>
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        <div className="mt-10 flex items-center gap-3 px-5 py-4 rounded-xl bg-surface-subtle border border-content-border">
          <BookOpen className="w-4 h-4 text-content-muted" />
          <span className="font-mono text-xs text-content-muted">
            {insightsData.length} reflections published &mdash; more entries added as projects develop.
          </span>
        </div>
      </div>
    </section>
  );
};
