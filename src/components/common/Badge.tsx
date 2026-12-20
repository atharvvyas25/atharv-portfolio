import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface BadgeProps {
  label: string;
  variant?: 'green' | 'peach' | 'red' | 'blue' | 'purple' | 'dark' | 'outline';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'purple',
  size = 'md',
  icon,
  className,
}) => {
  const baseStyles = 'inline-flex items-center font-medium rounded-full tracking-wide transition-colors';

  const variantStyles = {
    green: 'bg-pastel-green-bg text-pastel-green-text',
    peach: 'bg-pastel-peach-bg text-pastel-peach-text',
    red: 'bg-pastel-red-bg text-pastel-red-text',
    blue: 'bg-pastel-blue-bg text-pastel-blue-text',
    purple: 'bg-brand-purple-light text-brand-purple',
    dark: 'bg-brand-dark text-white',
    outline: 'bg-transparent text-text-secondary border border-neutral-300',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 gap-1',
    md: 'text-xs px-3 py-1 gap-1.5',
  };

  return (
    <span className={twMerge(clsx(baseStyles, variantStyles[variant], sizeStyles[size], className))}>
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{label}</span>
    </span>
  );
};
