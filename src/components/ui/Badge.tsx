import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'burgundy' | 'default';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: "bg-bg-card text-text-secondary border border-white/10",
    gold: "bg-gold-500/10 text-gold-400 border border-gold-500/20",
    burgundy: "bg-burgundy-900/50 text-red-300 border border-burgundy-600/30"
  };

  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide", variants[variant], className)}>
      {children}
    </span>
  );
}