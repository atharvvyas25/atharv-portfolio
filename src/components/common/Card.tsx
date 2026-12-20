import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'subtle' | 'interactive' | 'pastel';
  radius?: 'md' | 'lg' | 'xl';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  as?: React.ElementType;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  radius = 'xl',
  padding = 'md',
  as: Component = 'div',
  className,
  children,
  ...props
}) => {
  const baseStyles = 'bg-white border border-neutral-200/60 transition-all duration-200';

  const variantStyles = {
    default: 'shadow-card',
    subtle: 'bg-app-subtle border-transparent',
    interactive: 'shadow-card hover:shadow-md hover:-translate-y-0.5 cursor-pointer',
    pastel: 'border-transparent shadow-xs',
  };

  const radiusStyles = {
    md: 'rounded-md', // 12px
    lg: 'rounded-lg', // 16px
    xl: 'rounded-xl', // 24px
  };

  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-5 md:p-6',
    lg: 'p-6 md:p-8',
  };

  return (
    <Component
      className={twMerge(
        clsx(
          baseStyles,
          variantStyles[variant],
          radiusStyles[radius],
          paddingStyles[padding],
          className
        )
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
