import React from 'react';
import { Search } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';

export interface SearchInputProps {
  placeholder?: string;
  onClick?: () => void;
  className?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  placeholder = 'Search projects, skills, or anything...',
  onClick,
  className = '',
}) => {
  const openSearch = useUIStore((state) => state.openSearch);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      openSearch();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Open search dialog"
      className={`group w-full max-w-md h-11 px-4 flex items-center justify-between rounded-full bg-white border border-neutral-200/90 shadow-xs hover:border-neutral-300 transition-all text-left ${className}`}
    >
      <div className="flex items-center gap-2.5 text-text-muted group-hover:text-text-secondary transition-colors truncate">
        <Search className="w-4 h-4 shrink-0 text-text-muted" />
        <span className="text-sm truncate">{placeholder}</span>
      </div>
      <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-[11px] font-medium text-text-muted bg-neutral-100 border border-neutral-200 rounded-md shrink-0">
        <span className="text-xs">⌘</span>K
      </kbd>
    </button>
  );
};
