'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import type { HelpSearchItem } from '@/data/help-center';

export default function HelpSearch({
  items,
  placeholder = 'Search the help center...',
  variant = 'hero',
}: {
  items: HelpSearchItem[];
  placeholder?: string;
  variant?: 'hero' | 'inline';
}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/);
    return items
      .map((item) => {
        const haystack = [item.title, item.description, item.collection, ...item.keywords]
          .join(' ')
          .toLowerCase();
        const score = terms.reduce((total, term) => {
          if (item.title.toLowerCase().includes(term)) return total + 3;
          if (haystack.includes(term)) return total + 1;
          return total;
        }, 0);
        return { item, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((entry) => entry.item);
  }, [items, query]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (event.key === '/' && !isTyping) {
        event.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (!results.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + results.length) % results.length);
    }
    if (event.key === 'Enter') {
      const result = results[activeIndex];
      if (result) {
        window.location.href = result.href;
      }
    }
  };

  const showResults = open && query.trim().length > 0;

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        className={`flex items-center gap-3 rounded-xl border bg-white px-4 shadow-sm transition ${
          variant === 'hero'
            ? 'border-white/20 shadow-lg'
            : 'border-gray-200'
        } ${showResults ? 'ring-2 ring-purple-200' : ''}`}
      >
        <Search className="h-5 w-5 flex-shrink-0 text-gray-400" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search the SpaceSign help center"
          className="w-full bg-transparent py-3.5 text-sm text-gray-900 outline-none placeholder:text-gray-400"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <kbd className="hidden rounded border border-gray-200 px-1.5 py-0.5 text-[10px] font-semibold text-gray-400 sm:block">
            /
          </kbd>
        )}
      </div>

      {showResults && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-2xl">
          {results.length > 0 ? (
            <ul className="max-h-[22rem] overflow-y-auto">
              {results.map((result, index) => (
                <li key={result.href}>
                  <Link
                    href={result.href}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`flex items-start justify-between gap-3 border-b border-gray-50 px-4 py-3 transition last:border-b-0 ${
                      index === activeIndex ? 'bg-purple-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <span>
                      <span className="block text-sm font-semibold text-gray-900">
                        {result.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-gray-500">
                        {result.description}
                      </span>
                    </span>
                    <span className="mt-0.5 whitespace-nowrap text-xs font-medium text-purple-600">
                      {result.collection}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-6 text-sm text-gray-600">
              No results for &ldquo;{query}&rdquo;. Try a different term or{' '}
              <Link href="/resources/support" className="font-medium text-purple-700 hover:underline">
                contact support
              </Link>
              .
            </div>
          )}
          <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 px-4 py-2 text-xs text-gray-500">
            <span>
              {results.length > 0
                ? `${results.length} result${results.length === 1 ? '' : 's'}`
                : 'No matching articles'}
            </span>
            <Link
              href="/help/docs"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1 font-medium text-purple-700 hover:underline"
            >
              Browse all docs <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
