import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Mail, Phone } from 'lucide-react';

export interface OfficeData {
  country: string;
  flag: string;
  phones: string[];
  email: string;
  address?: string;
}

export const officesList: OfficeData[] = [
  {
    country: 'USA',
    flag: '🇺🇸',
    phones: ['+1 646 421 5740'],
    email: 'usa@pmspace.ai',
    address: '2500 MARCONI AVE, STE 101, SACRAMENTO, CA 95821 USA',
  },
  {
    country: 'Malaysia',
    flag: '🇲🇾',
    phones: ['+60 10 660 7357'],
    email: 'my@pmspace.ai',
  },
  {
    country: 'UAE',
    flag: '🇦🇪',
    phones: ['+971 56 256 7509'],
    email: 'uae@pmspace.ai',
    address: 'Middle East Regional Office, Dubai, UAE',
  },
  {
    country: 'Singapore',
    flag: '🇸🇬',
    phones: ['+65 86 111 900'],
    email: 'sg@pmspace.ai',
    address: '7 Soon Lee St, #04-39 ISPACE BUILDING, Singapore 627608',
  },
];

const localizedCountryNames: { [locale: string]: { [country: string]: string } } = {
  en: {
    USA: 'USA',
    Malaysia: 'Malaysia',
    UAE: 'UAE',
    Singapore: 'Singapore',
  },
  zh: {
    USA: '美国',
    Malaysia: '马来西亚',
    UAE: '阿联酋',
    Singapore: '新加坡',
  },
  de: {
    USA: 'USA',
    Malaysia: 'Malaysia',
    UAE: 'VAE',
    Singapore: 'Singapur',
  },
  ja: {
    USA: 'アメリカ',
    Malaysia: 'マレーシア',
    UAE: 'アラブ首長国連邦',
    Singapore: 'シンガポール',
  },
  ar: {
    USA: 'الولايات المتحدة',
    Malaysia: 'ماليزيا',
    UAE: 'الإمارات',
    Singapore: 'سنغافورة',
  },
};

interface PhoneSelectorProps {
  locale?: 'en' | 'zh' | 'de' | 'ja' | 'ar';
}

export default function PhoneSelector({ locale = 'en' }: PhoneSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeFlag, setActiveFlag] = useState('🇺🇸');
  const [activeNumber, setActiveNumber] = useState('+1 646 421 5740');
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize and load saved phone option safely after mount
  useEffect(() => {
    const savedFlag = localStorage.getItem('selected_phone_flag');
    const savedNumber = localStorage.getItem('selected_phone_number');
    if (savedFlag && savedNumber) {
      setActiveFlag(savedFlag);
      setActiveNumber(savedNumber);
    }
  }, []);

  // Handle click outside to close the dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (office: OfficeData, number: string) => {
    setActiveFlag(office.flag);
    setActiveNumber(number);
    localStorage.setItem('selected_phone_flag', office.flag);
    localStorage.setItem('selected_phone_number', number);
    setIsOpen(false);
  };

  const getCountryName = (country: string) => {
    return localizedCountryNames[locale]?.[country] || country;
  };

  return (
    <div ref={containerRef} className="relative flex items-center">
      <div className="flex items-center gap-2 text-white/70 transition-colors">
        {/* Envelope Icon */}
        <Mail className="w-4 h-4 text-white/60 flex-shrink-0" />

        {/* Clickable flag & number link */}
        <a
          href={`tel:${activeNumber.replace(/\s+/g, '')}`}
          className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
        >
          <span className="text-sm select-none leading-none">{activeFlag}</span>
          <span className="text-sm font-medium whitespace-nowrap leading-none">
            {activeNumber}
          </span>
        </a>

        {/* Caret */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 text-white/50 hover:text-white rounded transition-colors active:scale-95 cursor-pointer flex items-center justify-center"
          aria-label="Select office phone number"
        >
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Specialized Dropdown Card */}
      <div
        className={`absolute top-full right-0 mt-2.5 w-[320px] rounded-2xl bg-white border border-slate-100 shadow-2xl shadow-blue-500/10 z-50 overflow-hidden p-4 transition-all duration-200 origin-top-right ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 -translate-y-1.5 scale-95 pointer-events-none'
        }`}
      >
        <div className="flex flex-col">
          {officesList.map((office, rowIdx) => (
            <div
              key={office.country}
              className={`flex items-start justify-between gap-4 py-3.5 ${
                rowIdx === 0 ? 'pt-0' : 'border-t border-slate-100'
              } ${rowIdx === officesList.length - 1 ? 'pb-0' : ''}`}
            >
              {/* Left Column: Office Details */}
              <div className="flex flex-col text-left">
                {/* Flag + Uppercase Country name */}
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1 select-none">
                  {getCountryName(office.country)} {office.flag}
                </span>

                {/* Phone Numbers */}
                <div className="flex flex-col gap-1.5 mt-1.5">
                  {office.phones.map((phone, idx) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className={`text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors leading-none ${
                        idx === 0 ? 'underline decoration-blue-400/50 decoration-1 underline-offset-2' : ''
                      }`}
                      onClick={() => handleSelect(office, phone)}
                    >
                      {phone}
                    </a>
                  ))}
                </div>

                {/* Email (mailto link) */}
                <a
                  href={`mailto:${office.email}`}
                  className="text-xs text-slate-500 hover:text-violet-600 transition-colors mt-2 leading-none"
                  onClick={(e) => e.stopPropagation()}
                >
                  {office.email}
                </a>

                {/* Address (uppercase, light gray text) */}
                {office.address && (
                  <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-2 leading-relaxed max-w-[210px] font-medium">
                    {office.address.toUpperCase()}
                  </p>
                )}
              </div>

              {/* Right Column: Circular Light-Blue Phone Button */}
              <a
                href={`tel:${office.phones[0].replace(/\s+/g, '')}`}
                className="w-8 h-8 rounded-full bg-blue-50/70 hover:bg-blue-100 flex items-center justify-center text-blue-500 hover:text-blue-600 transition-all duration-200 active:scale-90 flex-shrink-0 mt-3"
                onClick={() => handleSelect(office, office.phones[0])}
              >
                <Phone className="w-3.5 h-3.5 fill-current" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
