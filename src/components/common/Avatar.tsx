import React from 'react';
import Image from 'next/image';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Atharv Vyas',
  initials = 'A',
  size = 'md',
  className,
}) => {
  const sizeStyles = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm font-semibold',
    lg: 'w-12 h-12 text-base font-bold',
  };

  const containerClasses = twMerge(
    clsx(
      'relative inline-flex items-center justify-center rounded-full bg-brand-dark text-white overflow-hidden shrink-0 shadow-xs ring-2 ring-white',
      sizeStyles[size],
      className
    )
  );

  if (src) {
    return (
      <div className={containerClasses}>
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    );
  }

  return <div className={containerClasses}>{initials}</div>;
};
