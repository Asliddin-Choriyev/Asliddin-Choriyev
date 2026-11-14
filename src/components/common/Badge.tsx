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
  const baseStyles = 'inline-flex items-center rounded-full font-medium tracking-wide uppercase transition-colors';
  
  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 gap-1.5',
    md: 'text-xs px-3 py-1 gap-2',
  };

  const fontStyle = isMono ? 'font-mono' : 'font-sans';

  const variantStyles = {
    default: 'bg-surface-elevated text-content-secondary border border-content-border',
    accent: 'bg-accent/10 text-accent border border-accent/25',
    cyan: 'bg-cyanAccent/10 text-cyanAccent border border-cyanAccent/25',
    amber: 'bg-amberAccent/10 text-amberAccent border border-amberAccent/25',
    emerald: 'bg-emeraldAccent/10 text-emeraldAccent border border-emeraldAccent/25',
    outline: 'bg-transparent text-content-secondary border border-content-border',
    neutral: 'bg-surface-card text-content-primary border border-content-border',
  };

  const dotColors = {
    default: 'bg-content-muted',
    accent: 'bg-accent',
    cyan: 'bg-cyanAccent',
    amber: 'bg-amberAccent',
    emerald: 'bg-emeraldAccent',
    outline: 'bg-content-secondary',
    neutral: 'bg-content-primary',
  };

  return (
    <span className={`${baseStyles} ${sizeStyles[size]} ${fontStyle} ${variantStyles[variant]} ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
};
