import React from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'brand' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  isExternal?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  isExternal = false,
  icon,
  iconPosition = 'right',
  fullWidth = false,
  className,
  children,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 active:scale-95 disabled:opacity-50 disabled:pointer-events-none';

  const variantStyles = {
    primary: 'bg-brand-dark hover:bg-neutral-800 text-white shadow-sm',
    secondary: 'bg-white hover:bg-neutral-50 text-text-primary border border-neutral-200 shadow-sm',
    brand: 'bg-brand-purple hover:bg-purple-700 text-white shadow-sm',
    ghost: 'bg-transparent hover:bg-app-subtle text-text-primary',
    outline: 'bg-transparent hover:bg-white/50 text-text-primary border border-neutral-300',
  };

  const sizeStyles = {
    sm: 'text-xs py-1.5 px-3.5 gap-1.5 h-8',
    md: 'text-sm py-2 px-5 gap-2 h-11',
    lg: 'text-base py-3 px-6 gap-2.5 h-12',
  };

  const combinedClasses = twMerge(
    clsx(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      fullWidth && 'w-full',
      className
    )
  );

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="inline-flex shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {content}
    </button>
  );
};
