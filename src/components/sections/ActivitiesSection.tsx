import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { activitiesData } from '../../data/activities';
import { certificatesData } from '../../data/certificates';
import { Calendar, Building2, Award, ExternalLink, Trophy, HeartHandshake, CheckCircle2 } from 'lucide-react';

const activityStatusVariant = (status: string) => {
  if (status === 'Completed') return 'cyan' as const;
  if (status === 'Active') return 'emerald' as const;
  return 'amber' as const;
};

const categoryVariant = (cat: string) => {
  switch (cat) {
    case 'Competitive Programming':
      return 'cyan' as const;
    case 'Volunteering':
      return 'emerald' as const;
    case 'University':
      return 'accent' as const;
    default:
      return 'default' as const;
  }
};

export const ActivitiesSection: React.FC = () => {
  return (
    <section id="activities" className="relative py-24 md:py-32 border-t border-content-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 // Extracurricular & Competitions"
          title="Activities, Competitions & Certifications"
          subtitle="Collegiate programming contests, university volunteering, and verified academic credentials."
        />

        {/* Activities & Competitions */}
        <div className="mb-16">
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-6 flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            Competitions & Extracurricular Activities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activitiesData.map((activity) => (
              <Card key={activity.id} hoverEffect className="p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant={categoryVariant(activity.category)} size="sm" dot>
                      {activity.category}
                    </Badge>
                    <Badge variant={activityStatusVariant(activity.status)} size="sm">
                      {activity.status}
                    </Badge>
                  </div>

                  <h4 className="font-semibold text-content-primary text-base leading-snug">
                    {activity.title}
                  </h4>

                  <div className="flex items-center gap-2 text-xs text-content-muted font-mono">
                    {activity.category === 'Volunteering' ? (
                      <HeartHandshake className="w-3.5 h-3.5 text-emeraldAccent shrink-0" />
                    ) : activity.category === 'Competitive Programming' ? (
                      <Trophy className="w-3.5 h-3.5 text-cyanAccent shrink-0" />
                    ) : (
                      <Building2 className="w-3.5 h-3.5 text-accent shrink-0" />
                    )}
                    <span>{activity.organization}</span>
                  </div>

                  <p className="text-content-secondary text-sm leading-relaxed">
                    {activity.description}
                  </p>

                  {/* Highlights list */}
                  {activity.highlights && activity.highlights.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-content-muted">
                        Key Experience:
                      </span>
                      {activity.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-content-secondary">
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-content-muted font-mono pt-4 mt-4 border-t border-content-border">
                  <Calendar className="w-3 h-3" />
                  <span>{activity.period}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications & Qualifications */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-6 flex items-center gap-2">
            <Award className="w-4 h-4" />
            Certifications & Verified Qualifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

                <p className="text-xs text-accent font-mono mb-3">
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
