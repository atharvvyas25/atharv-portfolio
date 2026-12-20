import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  ariaLabel: string;
  variant?: 'default' | 'ghost' | 'brand' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  hasNotificationDot?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  ariaLabel,
  variant = 'default',
  size = 'md',
  hasNotificationDot = false,
  className,
  ...props
}) => {
  const baseStyles = 'relative inline-flex items-center justify-center rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-1 active:scale-95';

  const variantStyles = {
    default: 'bg-white hover:bg-neutral-100 text-text-primary border border-neutral-200/80 shadow-xs',
    ghost: 'bg-transparent hover:bg-neutral-200/60 text-text-primary',
    brand: 'bg-brand-purple hover:bg-purple-700 text-white shadow-xs',
    dark: 'bg-brand-dark hover:bg-neutral-800 text-white shadow-xs',
  };

  const sizeStyles = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
  };

  return (
    <button
      aria-label={ariaLabel}
      className={twMerge(clsx(baseStyles, variantStyles[variant], sizeStyles[size], className))}
      {...props}
    >
      {icon}
      {hasNotificationDot && (
        <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
      )}
    </button>
  );
};
