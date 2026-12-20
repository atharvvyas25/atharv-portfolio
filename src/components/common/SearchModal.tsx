'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowRight, CornerDownLeft, Sparkles } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import { querySearchIndex } from '@/lib/search';
import { SEARCHABLE_ITEMS, POPULAR_SEARCH_SUGGESTIONS, SearchItem } from '@/data/searchData';
import { IconResolver } from '@/components/common/IconResolver';
import { Badge } from '@/components/common/Badge';

export const SearchModal: React.FC = () => {
  const router = useRouter();
  const isSearchOpen = useUIStore((state) => state.isSearchOpen);
  const closeSearch = useUIStore((state) => state.closeSearch);
  const openSearch = useUIStore((state) => state.openSearch);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  // Global Keyboard Shortcut Listener (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isCmdOrCtrl = e.metaKey || e.ctrlKey;
      if (isCmdOrCtrl && e.key.toLowerCase() === 'k') {
        const activeElement = document.activeElement;
        const isEditable =
          activeElement &&
          (activeElement.tagName === 'INPUT' ||
            activeElement.tagName === 'TEXTAREA' ||
            activeElement.tagName === 'SELECT' ||
            (activeElement as HTMLElement).isContentEditable);

        if (!isEditable) {
          e.preventDefault();
          if (isSearchOpen) {
            closeSearch();
          } else {
            openSearch();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, openSearch, closeSearch]);

  // Body Scroll Locking & Auto Focus
  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setResults([]);
      setSelectedIndex(0);
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isSearchOpen]);

  // Update Search Results on Query Change
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }
    const searchResults = querySearchIndex(query);
    setResults(searchResults);
    setSelectedIndex(0);
  }, [query]);

  // Handle Result Selection & Navigation
  const handleSelectResult = useCallback(
    (href: string) => {
      closeSearch();
      router.push(href);
    },
    [closeSearch, router]
  );

  // Modal Keyboard Navigation (Escape, Up, Down, Enter)
  const handleModalKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSearch();
      return;
    }

    const currentList = query.trim() ? results : [];

    if (currentList.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % currentList.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + currentList.length) % currentList.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (currentList[selectedIndex]) {
        handleSelectResult(currentList[selectedIndex].href);
      }
    }
  };

  // Category Badge Helper
  const getCategoryBadgeVariant = (category: SearchItem['category']) => {
    switch (category) {
      case 'Project':
        return 'green';
      case 'Skill':
        return 'peach';
      case 'Page':
        return 'purple';
      case 'Topic':
        return 'blue';
      default:
        return 'purple';
    }
  };

  if (!isSearchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global portfolio search"
      className="fixed inset-0 z-50 flex items-start justify-center pt-4 sm:pt-16 px-3 sm:px-4"
      onKeyDown={handleModalKeyDown}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={closeSearch}
      />

      {/* Surface Dialog */}
      <div className="relative w-full max-w-2xl bg-white border border-neutral-200/90 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-150">
        {/* Search Header Bar */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-neutral-200/80 bg-app-bg/50">
          <Search className="w-5 h-5 text-brand-purple shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, skills, pages, topics..."
            className="flex-1 bg-transparent text-text-primary placeholder:text-text-muted text-base sm:text-lg outline-none font-medium"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="p-1 rounded-full text-text-muted hover:text-text-primary hover:bg-neutral-200/60 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-1 text-[11px] font-semibold text-text-muted bg-neutral-100 border border-neutral-200 rounded-md">
            ESC
          </kbd>
        </div>

        {/* Search Content Body */}
        <div ref={resultsContainerRef} className="flex-1 overflow-y-auto p-4 sm:p-5">
          {/* EMPTY QUERY: Popular Suggestions */}
          {!query.trim() && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-text-muted uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-brand-purple" />
                <span>Popular & Suggested Queries</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCH_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setQuery(suggestion)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-app-subtle text-text-primary hover:bg-brand-purple-light hover:text-brand-purple transition-all border border-neutral-200/60 active:scale-95"
                  >
                    <Search className="w-3 h-3 text-text-muted" />
                    <span>{suggestion}</span>
                  </button>
                ))}
              </div>

              {/* Quick Jump Links */}
              <div className="mt-3 pt-3 border-t border-neutral-100">
                <span className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-2">
                  Quick Navigation
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SEARCHABLE_ITEMS.filter((item) => item.category === 'Page').slice(0, 4).map((page) => (
                    <button
                      key={page.id}
                      type="button"
                      onClick={() => handleSelectResult(page.href)}
                      className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-100 hover:border-neutral-200 hover:bg-neutral-50 transition-all text-left group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-brand-purple-light text-brand-purple">
                          <IconResolver name={page.iconName} className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-medium text-text-primary group-hover:text-brand-purple transition-colors">
                          {page.title}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-text-muted group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* QUERY HAS RESULTS */}
          {query.trim() && results.length > 0 && (
            <div className="flex flex-col gap-2" role="listbox">
              <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1 px-1">
                {results.length} {results.length === 1 ? 'result' : 'results'} found
              </div>
              {results.map((item, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <div
                    key={item.id}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectResult(item.href)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`flex items-center justify-between p-3 rounded-xl transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-brand-purple-light/70 border-brand-purple/40 shadow-xs'
                        : 'bg-white border-neutral-100 hover:border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0 pr-2">
                      <div
                        className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                          isSelected ? 'bg-brand-purple text-white' : 'bg-app-subtle text-text-secondary'
                        }`}
                      >
                        <IconResolver name={item.iconName} className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-sm text-text-primary truncate">
                            {item.title}
                          </span>
                          <Badge
                            label={item.category}
                            variant={getCategoryBadgeVariant(item.category)}
                            size="sm"
                          />
                        </div>
                        <p className="text-xs text-text-muted truncate mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="hidden sm:flex items-center gap-1 text-xs text-brand-purple font-medium shrink-0 pl-2">
                        <span>Open</span>
                        <CornerDownLeft className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* QUERY HAS NO RESULTS */}
          {query.trim() && results.length === 0 && (
            <div className="flex flex-col items-center justify-center py-10 text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-text-muted">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-text-primary">
                No results found for &quot;{query}&quot;
              </h3>
              <p className="text-xs text-text-muted max-w-xs">
                Try searching for technologies like &quot;React&quot;, projects like &quot;Ledgerly&quot;, or pages like &quot;Skills&quot;.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-2 text-xs font-semibold text-brand-purple hover:underline"
              >
                Clear search query
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer Controls Bar */}
        <div className="hidden sm:flex items-center justify-between px-5 py-2.5 bg-neutral-50 border-t border-neutral-200/70 text-[11px] text-text-muted">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border border-neutral-200 rounded text-[10px] font-mono">↑↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border border-neutral-200 rounded text-[10px] font-mono">↵</kbd>
              Select
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border border-neutral-200 rounded text-[10px] font-mono">ESC</kbd>
              Close
            </span>
          </div>
          <span className="font-medium text-brand-purple">Atharv Portfolio Search</span>
        </div>
      </div>
    </div>
  );
};
