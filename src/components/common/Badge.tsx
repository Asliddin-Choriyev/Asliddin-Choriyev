import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'cyan' | 'amber' | 'emerald' | 'outline' | 'neutral';
  size?: 'sm' | 'md';
  isMono?: boolean;
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  isMono = true,
  className = '',
  dot = false,
}) => {
  const baseStyles = 'inline-flex items-center rounded-full font-normal tracking-tight transition-colors';

  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 gap-1.5',
    md: 'text-xs px-3 py-1 gap-2',
  };

  const fontStyle = isMono ? 'font-mono' : 'font-sans';

  const variantStyles = {
    default: 'bg-white/[0.04] text-content-secondary border border-white/[0.08]',
    accent: 'bg-white/[0.08] text-content-primary border border-white/[0.14]',
    cyan: 'bg-white/[0.04] text-content-secondary border border-white/[0.08]',
    amber: 'bg-amberAccent/[0.06] text-amberAccent/90 border border-amberAccent/20',
    emerald: 'bg-emeraldAccent/[0.06] text-emeraldAccent border border-emeraldAccent/20',
    outline: 'bg-transparent text-content-muted border border-white/[0.09]',
    neutral: 'bg-surface-card text-content-secondary border border-white/[0.08]',
  };

  const dotColors = {
    default: 'bg-content-muted',
    accent: 'bg-content-primary',
    cyan: 'bg-cyanAccent',
    amber: 'bg-amberAccent',
    emerald: 'bg-emeraldAccent',
    outline: 'bg-content-muted',
    neutral: 'bg-content-secondary',
  };

  return (
    <span className={`${baseStyles} ${sizeStyles[size]} ${fontStyle} ${variantStyles[variant]} ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
};
