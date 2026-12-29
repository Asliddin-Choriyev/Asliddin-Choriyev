import React from 'react';

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  serifAccent?: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  eyebrow,
  title,
  serifAccent,
  subtitle,
  alignment = 'left',
  className = '',
}) => {
  const isCentered = alignment === 'center';

  return (
    <div
      className={`min-w-0 mb-10 md:mb-14 ${
        isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'
      } ${className}`}
    >
      {(index || eyebrow) && (
        <div
          className={`inline-flex items-center gap-2.5 font-mono text-[11px] text-content-muted tracking-[0.14em] uppercase mb-2.5 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          {index && <span className="text-brandCyan font-medium">{index}</span>}
          {index && <span className="w-5 h-px bg-brandCyan/35" aria-hidden="true" />}
          {eyebrow && <span className="text-content-secondary">{eyebrow}</span>}
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-[2.15rem] font-semibold tracking-[-0.03em] text-content-primary leading-[1.15]">
        {title}
        {serifAccent ? (
          <>
            {' '}
            <span className="font-serif italic font-normal brand-serif-accent tracking-normal text-[1.12em]">
              {serifAccent}
            </span>
          </>
        ) : null}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-[15px] text-content-secondary leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
