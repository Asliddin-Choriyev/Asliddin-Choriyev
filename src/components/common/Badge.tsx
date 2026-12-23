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
    default: 'bg-[#0E1627] text-content-secondary border border-brandCyan/15',
    accent: 'bg-brandCobalt/20 text-brandIce border border-brandCyan/35',
    cyan: 'bg-brandCyan/10 text-brandCyan border border-brandCyan/25',
    amber: 'bg-amberAccent/[0.08] text-amberAccent border border-amberAccent/25',
    emerald: 'bg-emeraldAccent/[0.08] text-emeraldAccent border border-emeraldAccent/25',
    outline: 'bg-transparent text-content-muted border border-brandCyan/15',
    neutral: 'bg-surface-card text-content-secondary border border-brandCyan/12',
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
