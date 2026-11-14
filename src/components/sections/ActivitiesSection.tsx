import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { activitiesData } from '../../data/activities';
import { certificatesData } from '../../data/certificates';
import { Calendar, Building2, Award, ExternalLink } from 'lucide-react';

const activityStatusVariant = (status: string) => {
  if (status === 'Active') return 'emerald' as const;
  return 'amber' as const;
};

const categoryVariant = (cat: string) => {
  switch (cat) {
    case 'University': return 'accent' as const;
    case 'Hackathon': return 'cyan' as const;
    default: return 'default' as const;
  }
};

export const ActivitiesSection: React.FC = () => {
  return (
    <section id="activities" className="relative py-24 md:py-32 border-t border-content-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 // Engagement & Growth"
          title="Activities & Certifications"
          subtitle="Extracurricular involvement, professional development, and verified learning beyond the core curriculum."
        />

        {/* Activities */}
        <div className="mb-16">
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-6 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Activities & Initiatives
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activitiesData.map((activity) => (
              <Card key={activity.id} hoverEffect className="p-6 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant={categoryVariant(activity.category)} size="sm" dot>
                    {activity.category}
                  </Badge>
                  <Badge variant={activityStatusVariant(activity.status)} size="sm">
                    {activity.status}
                  </Badge>
                </div>

                <h4 className="font-semibold text-content-primary text-base mb-2 leading-tight">
                  {activity.title}
                </h4>

                <div className="flex items-center gap-2 text-xs text-content-muted font-mono mb-3">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{activity.organization}</span>
                </div>

                <p className="text-content-secondary text-sm leading-relaxed mb-4 flex-grow">
                  {activity.description}
                </p>

                <div className="flex items-center gap-2 text-xs text-content-muted font-mono pt-3 border-t border-content-border">
                  <Calendar className="w-3 h-3" />
                  <span>{activity.period}</span>
                </div>

                {activity.placeholderNote && (
                  <p className="mt-3 text-xs text-content-muted italic leading-relaxed">
                    {activity.placeholderNote}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Certificates */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-6 flex items-center gap-2">
            <Award className="w-4 h-4" />
            Certifications & Verified Learning
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {certificatesData.map((cert) => (
              <Card key={cert.id} hoverEffect className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant={cert.verified ? 'emerald' : 'default'} size="sm" dot>
                    {cert.verified ? 'Verified' : 'Pending'}
                  </Badge>
                  <span className="font-mono text-xs text-content-muted">{cert.date}</span>
                </div>

                <h4 className="font-semibold text-content-primary text-base mb-1.5 leading-tight">
                  {cert.title}
                </h4>

                <p className="text-xs text-content-muted font-mono mb-3">
                  {cert.issuer}
                </p>

                <p className="text-content-secondary text-sm leading-relaxed">
                  {cert.description}
                </p>

                {cert.credentialUrl && cert.credentialUrl !== '#' && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-accent hover:text-accent-hover transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    View Credential
                  </a>
                )}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
