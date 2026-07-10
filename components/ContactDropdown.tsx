import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export interface Office {
  country: string;
  flag: string;
  phones: string[];
  email: string;
  address?: string;
}

export const officesData: Office[] = [
  {
    country: 'USA',
    flag: '🇺🇸',
    phones: ['+1 646 421 5740', '+1 979 326 9493'],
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
    address: '7 Soon Lee St, #04-39 ISPACE BUILDING, Singapore',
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
};

interface ContactDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  locale?: 'en' | 'zh' | 'de' | 'ja';
}

export default function ContactDropdown({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
  locale = 'en',
}: ContactDropdownProps) {
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const getCountryName = (country: string) => {
    return localizedCountryNames[locale]?.[country] || country;
  };

  return (
    <div
      ref={dropdownRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`absolute top-full right-0 mt-2 w-[840px] rounded-2xl bg-white border border-slate-100 shadow-2xl shadow-blue-500/10 z-50 overflow-hidden transition-all duration-200 origin-top-right ${
        isOpen
          ? 'opacity-100 scale-100 pointer-events-auto'
          : 'opacity-0 scale-95 pointer-events-none'
      }`}
    >
      <div className="grid grid-cols-4 gap-6 p-6">
        {officesData.map((office) => (
          <div
            key={office.country}
            className="flex flex-col gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors duration-200 text-left"
          >
            <div className="flex flex-col gap-2">
              <span className="text-3xl filter drop-shadow-sm select-none">{office.flag}</span>
              <h4 className="text-base font-bold text-slate-800 tracking-tight">
                {getCountryName(office.country)}
              </h4>
            </div>

            <div className="flex flex-col gap-3">
              {/* Phone Numbers */}
              <div className="flex flex-col gap-1.5">
                {office.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 text-sm text-slate-600 hover:text-violet-600 transition-colors font-medium break-all"
                  >
                    <Phone className="w-3.5 h-3.5 text-violet-500 flex-shrink-0" />
                    <span>{phone}</span>
                  </a>
                ))}
              </div>

              {/* Email */}
              <a
                href={`mailto:${office.email}`}
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-violet-600 transition-colors font-medium break-all"
              >
                <Mail className="w-3.5 h-3.5 text-violet-500 flex-shrink-0" />
                <span>{office.email}</span>
              </a>

              {/* Address */}
              {office.address && (
                <div className="flex items-start gap-2 text-xs text-slate-500 mt-1 leading-relaxed border-t border-slate-100 pt-3">
                  <MapPin className="w-3.5 h-3.5 text-violet-500 flex-shrink-0 mt-0.5" />
                  <span>{office.address}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
