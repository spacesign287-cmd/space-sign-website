'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface LanguageOption {
  code: string;
  short: string;
  name: string;
  href: string;
}

const LANGUAGES: LanguageOption[] = [
  { code: 'en', short: 'EN', name: 'English', href: '/' },
  { code: 'de', short: 'DE', name: 'Deutsch', href: '/de' },
  { code: 'zh', short: 'CN', name: '中文', href: '/chinese' },
  { code: 'ja', short: 'JP', name: '日本語', href: '/ja-jp' },
  { code: 'ar', short: 'AR', name: 'العربية', href: '/ar' },
];

function getActiveCode(pathname: string | null): string {
  if (!pathname) return 'en';
  if (pathname === '/de' || pathname.startsWith('/de/')) return 'de';
  if (pathname === '/chinese' || pathname.startsWith('/chinese/')) return 'zh';
  if (pathname === '/ja-jp' || pathname.startsWith('/ja-jp/')) return 'ja';
  if (pathname === '/ar' || pathname.startsWith('/ar/')) return 'ar';
  return 'en';
}

export default function LanguageSelector() {
  const pathname = usePathname();
  const activeCode = getActiveCode(pathname);
  const activeLanguage =
    LANGUAGES.find((lang) => lang.code === activeCode) ?? LANGUAGES[0];
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const otherLanguages = LANGUAGES.filter((lang) => lang.code !== activeCode);

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={`Select language, current language ${activeLanguage.name}`}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#141313] text-sm font-bold text-white shadow-md transition-all duration-200 hover:scale-105 hover:bg-[#157a9d] active:scale-95 cursor-pointer"
      >
        {activeLanguage.short}
      </button>

      <div
        className={`absolute top-full right-0 mt-3 z-50 origin-top-right transition-all duration-200 ${
          isOpen
            ? 'pointer-events-auto scale-100 opacity-100 translate-y-0'
            : 'pointer-events-none scale-95 opacity-0 -translate-y-1.5'
        }`}
      >
        <nav
          aria-label="Language selector"
          className="flex flex-col items-center gap-2 rounded-[2.75rem] bg-white px-2.5 py-3 shadow-xl ring-1 ring-black/5"
        >
          {otherLanguages.map((lang) => (
            <Link
              key={lang.code}
              href={lang.href}
              aria-label={lang.name}
              title={lang.name}
              onClick={() => setIsOpen(false)}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gray-800 bg-white text-sm font-semibold text-gray-900 transition-all duration-200 hover:border-[#1a8db5] hover:text-[#1a8db5]"
            >
              {lang.short}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
