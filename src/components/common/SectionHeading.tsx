import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  alignment = 'left',
  className = '',
}) => {
  const isCentered = alignment === 'center';

  return (
    <div className={`mb-12 md:mb-16 ${isCentered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}>
      {eyebrow && (
        <div className={`inline-flex items-center gap-2 font-mono text-xs text-accent tracking-widest uppercase mb-3 ${isCentered ? 'justify-center' : ''}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-content-primary">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-content-secondary leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
};
