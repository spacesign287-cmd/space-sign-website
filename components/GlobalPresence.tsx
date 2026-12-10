"use client";

import React, { useState } from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';

interface LocationPresence {
  id: string;
  countryKey: string;
  flag: string;
  address: string;
  labelKey: string;
  query: string;
  mapsUrl: string;
  phone?: string;
}

const locations: LocationPresence[] = [
  {
    id: 'usa',
    countryKey: 'USA',
    flag: '🇺🇸',
    address: '2500 Marconi Ave, Ste 101, Sacramento, CA 95821 USA',
    labelKey: 'Global Headquarters',
    query: '2500 Marconi Ave, Ste 101, Sacramento, CA 95821, USA',
    mapsUrl: 'https://maps.google.com/?q=2500+Marconi+Ave,+Ste+101,+Sacramento,+CA+95821',
    phone: '+1 646 421 5740',
  },
  {
    id: 'canada',
    countryKey: 'Canada',
    flag: '🇨🇦',
    address: 'Toronto, ON, Canada',
    labelKey: 'North America Regional Office',
    query: 'Toronto, ON, Canada',
    mapsUrl: 'https://maps.google.com/?q=Toronto,+ON,+Canada',
    phone: '+1 979 326 9493',
  },
  {
    id: 'singapore',
    countryKey: 'Singapore',
    flag: '🇸🇬',
    address: 'PMSPACE AI #04-39, 7 Soon Lee Street, Singapore 627608',
    labelKey: 'Regional Headquarters',
    query: '7 Soon Lee Street, Singapore 627608',
    mapsUrl: 'https://maps.google.com/?q=7+Soon+Lee+Street,+Singapore+627608',
    phone: '+65 86 111 900',
  },
  {
    id: 'uae',
    countryKey: 'Dubai/UAE',
    flag: '🇦🇪',
    address: 'Middle East Regional Office, Dubai, UAE',
    labelKey: 'Middle East Regional Office',
    query: 'Dubai, UAE',
    mapsUrl: 'https://maps.google.com/?q=Dubai,+UAE',
    phone: '+971 56 256 7509',
  },
  {
    id: 'saudi',
    countryKey: 'Saudi Arabia',
    flag: '🇸🇦',
    address: 'Riyadh, Saudi Arabia',
    labelKey: 'Saudi Arabia Office',
    query: 'Riyadh, Saudi Arabia',
    mapsUrl: 'https://maps.google.com/?q=Riyadh,+Saudi+Arabia',
    phone: '+966 56 208 1999',
  },
  {
    id: 'kuwait',
    countryKey: 'Kuwait',
    flag: '🇰🇼',
    address: 'Kuwait City, Kuwait',
    labelKey: 'Strategic Partner for Gulf Region',
    query: 'Kuwait City, Kuwait',
    mapsUrl: 'https://maps.google.com/?q=Kuwait+City,+Kuwait',
    phone: '+965 9724 3755',
  },
  {
    id: 'india',
    countryKey: 'India',
    flag: '🇮🇳',
    address: 'Technology and R&D Hub, India',
    labelKey: 'Technology and R&D',
    query: 'India',
    mapsUrl: 'https://maps.google.com/?q=India',
  },
  {
    id: 'hongkong',
    countryKey: 'Hong Kong',
    flag: '🇭🇰',
    address: '901, 9/F, Edward Wong Tower, 910 Cheung Sha Wan Road, Cheung Sha Wan, Hong Kong',
    labelKey: 'Hong Kong Office',
    query: 'Edward Wong Tower, 910 Cheung Sha Wan Road, Cheung Sha Wan, Hong Kong',
    mapsUrl: 'https://maps.google.com/?q=910+Cheung+Sha+Wan+Road,+Cheung+Sha+Wan,+Hong+Kong',
  },
];

const translations: {
  [locale: string]: {
    title: string;
    description: string;
    countries: { [key: string]: string };
    labels: { [key: string]: string };
    openInMaps: string;
    viewLocation: string;
    office: string;
  };
} = {
  en: {
    title: 'Global Presence',
    description: 'Leverage our expertise in various locations to deliver tailored construction solutions for your unique needs.',
    countries: {
      USA: 'USA',
      Canada: 'Canada',
      Singapore: 'Singapore',
      'Dubai/UAE': 'Dubai/UAE',
      'Saudi Arabia': 'Saudi Arabia',
      Kuwait: 'Kuwait',
      India: 'India',
      'Hong Kong': 'Hong Kong',
    },
    labels: {
      'Global Headquarters': 'Global Headquarters',
      'North America Regional Office': 'North America Regional Office',
      'Regional Headquarters': 'Regional Headquarters',
      'Middle East Regional Office': 'Middle East Regional Office',
      'Saudi Arabia Office': 'Saudi Arabia Office',
      'Strategic Partner for Gulf Region': 'Strategic Partner for Gulf Region',
      'Technology and R&D': 'Technology and R&D',
      'Hong Kong Office': 'Hong Kong Office',
    },
    openInMaps: 'Open in Maps',
    viewLocation: 'View location in Google Maps',
    office: 'Office',
  },
  zh: {
    title: '全球业务',
    description: '利用我们在各个地区的专业知识，为您的独特需求提供定制化的建设解决方案。',
    countries: {
      USA: '美国',
      Canada: '加拿大',
      Singapore: '新加坡',
      'Dubai/UAE': '迪拜/阿联酋',
      'Saudi Arabia': '沙特阿拉伯',
      Kuwait: '科威特',
      India: '印度',
      'Hong Kong': '香港',
    },
    labels: {
      'Global Headquarters': '全球总部',
      'North America Regional Office': '北美区域办公室',
      'Regional Headquarters': '区域总部',
      'Middle East Regional Office': '中东区域办公室',
      'Saudi Arabia Office': '沙特办公室',
      'Strategic Partner for Gulf Region': '湾区战略合作伙伴',
      'Technology and R&D': '技术研发中心',
      'Hong Kong Office': '香港办公室',
    },
    openInMaps: '在地图中打开',
    viewLocation: '在 Google 地图中查看位置',
    office: '办公室',
  },
  de: {
    title: 'Globale Präsenz',
    description: 'Nutzen Sie unsere Expertise an verschiedenen Standorten, um maßgeschneiderte Baulösungen für Ihre individuellen Anforderungen zu liefern.',
    countries: {
      USA: 'USA',
      Canada: 'Kanada',
      Singapore: 'Singapur',
      'Dubai/UAE': 'Dubai/VAE',
      'Saudi Arabia': 'Saudi-Arabien',
      Kuwait: 'Kuwait',
      India: 'Indien',
      'Hong Kong': 'Hongkong',
    },
    labels: {
      'Global Headquarters': 'Globales Hauptquartier',
      'North America Regional Office': 'Nordamerika Regionalbüro',
      'Regional Headquarters': 'Regionales Hauptquartier',
      'Middle East Regional Office': 'Regionalbüro Naher Osten',
      'Saudi Arabia Office': 'Büro Saudi-Arabien',
      'Strategic Partner for Gulf Region': 'Strategischer Partner für Golfregion',
      'Technology and R&D': 'Technologie und Forschung',
      'Hong Kong Office': 'Hongkong Büro',
    },
    openInMaps: 'In Maps öffnen',
    viewLocation: 'Standort in Google Maps anzeigen',
    office: 'Büro',
  },
  ja: {
    title: 'グローバル拠点',
    description: '各拠点の専門知識を活用し、お客様の独自のニーズに合わせた最適な建設ソリューションを提供します。',
    countries: {
      USA: 'アメリカ',
      Canada: 'カナダ',
      Singapore: 'シンガポール',
      'Dubai/UAE': 'ドバイ/アラブ首長国連邦',
      'Saudi Arabia': 'サウジアラビア',
      Kuwait: 'クウェート',
      India: 'インド',
      'Hong Kong': '香港',
    },
    labels: {
      'Global Headquarters': 'グローバル本社',
      'North America Regional Office': '北米地域オフィス',
      'Regional Headquarters': '地域本社',
      'Middle East Regional Office': '中東地域オフィス',
      'Saudi Arabia Office': 'サウジアラビアオフィス',
      'Strategic Partner for Gulf Region': '湾岸地域戦略的パートナー',
      'Technology and R&D': '技術研究開発拠点',
      'Hong Kong Office': '香港オフィス',
    },
    openInMaps: 'Google マップで開く',
    viewLocation: 'Google マップで場所を表示',
    office: 'オフィス',
  },
  ar: {
    title: 'الحضور العالمي',
    description: 'استفد من خبرتنا في مواقع متعددة لتقديم حلول مخصّصة لاحتياجاتك الفريدة.',
    countries: {
      USA: 'الولايات المتحدة',
      Canada: 'كندا',
      Singapore: 'سنغافورة',
      'Dubai/UAE': 'دبي/الإمارات',
      'Saudi Arabia': 'المملكة العربية السعودية',
      Kuwait: 'الكويت',
      India: 'الهند',
      'Hong Kong': 'هونغ كونغ',
    },
    labels: {
      'Global Headquarters': 'المقر العالمي',
      'North America Regional Office': 'المكتب الإقليمي لأمريكا الشمالية',
      'Regional Headquarters': 'المقر الإقليمي',
      'Middle East Regional Office': 'المكتب الإقليمي للشرق الأوسط',
      'Saudi Arabia Office': 'مكتب المملكة العربية السعودية',
      'Strategic Partner for Gulf Region': 'شريك استراتيجي لمنطقة الخليج',
      'Technology and R&D': 'التقنية والبحث والتطوير',
      'Hong Kong Office': 'مكتب هونغ كونغ',
    },
    openInMaps: 'افتح في الخرائط',
    viewLocation: 'عرض الموقع في خرائط Google',
    office: 'مكتب',
  },
};

interface GlobalPresenceProps {
  locale?: 'en' | 'zh' | 'de' | 'ja' | 'ar';
}

export default function GlobalPresence({ locale = 'en' }: GlobalPresenceProps) {
  const [activeLoc, setActiveLoc] = useState<LocationPresence>(locations[0]);
  const t = translations[locale] || translations.en;

  const getCountryName = (countryKey: string) => {
    return t.countries[countryKey] || countryKey;
  };

  const getLabelName = (labelKey: string) => {
    return t.labels[labelKey] || labelKey;
  };

  return (
    <section className="relative w-full bg-[#080B11] py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Sidebar & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Sidebar (Lists Locations) */}
          <div className="lg:col-span-4 flex flex-col justify-start gap-2 w-full max-h-[600px] overflow-y-auto pr-1 custom-scrollbar">
            {locations.map((loc) => {
              const isActive = activeLoc.id === loc.id;
              return (
                <button
                  key={loc.id}
                  onClick={() => setActiveLoc(loc)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-left border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 border-transparent text-white shadow-lg shadow-violet-500/15 scale-[1.01]'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white hover:border-white/20'
                  }`}
                >
                  <span className="text-xl select-none leading-none">{loc.flag}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-xs leading-tight">{getCountryName(loc.countryKey)}</p>
                    <p className={`text-[10px] mt-0.5 truncate ${isActive ? 'text-violet-100/90' : 'text-slate-500'}`}>
                      {getLabelName(loc.labelKey)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Map Section (Right Side) */}
          <div className="lg:col-span-8 min-h-[450px] md:min-h-[520px] lg:min-h-[580px] relative rounded-3xl overflow-hidden border border-white/10 bg-slate-950 flex flex-col shadow-2xl">
            {/* Open in Maps Link (Top Left) */}
            <a
              href={activeLoc.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 left-4 z-20 bg-slate-900/90 hover:bg-slate-850 text-white px-3.5 py-2 rounded-xl border border-white/10 text-xs font-bold backdrop-blur-md flex items-center gap-1.5 shadow-xl active:scale-95 transition-all cursor-pointer"
            >
              <span>{t.openInMaps}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Embedded Satellite Map */}
            <div className="flex-1 w-full h-full relative">
              <iframe
                title={`Location of ${activeLoc.countryKey}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  activeLoc.query
                )}&t=k&z=17&output=embed`}
                className="w-full h-full border-0 brightness-[0.85] contrast-[1.05]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Info Card (Bottom Right) */}
            <div className="absolute bottom-4 right-4 z-20 bg-slate-950/95 border border-white/10 rounded-2xl p-4.5 max-w-[280px] md:max-w-[310px] shadow-2xl backdrop-blur-md flex flex-col gap-2.5">
              <div className="flex items-center gap-1.5">
                <span className="text-lg leading-none select-none">{activeLoc.flag}</span>
                <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">
                  {getCountryName(activeLoc.countryKey)} {t.office}
                </span>
              </div>
              
              <div className="flex flex-col gap-1.5">
                <h4 className="text-sm font-bold text-white leading-tight">
                  {getLabelName(activeLoc.labelKey)}
                </h4>
                
                <p className="text-xs text-slate-400 leading-normal flex items-start gap-1">
                  <MapPin className="w-3.5 h-3.5 text-violet-400 mt-0.5 flex-shrink-0" />
                  <span>{activeLoc.address}</span>
                </p>

                {activeLoc.phone && (
                  <a
                    href={`tel:${activeLoc.phone.replace(/\s+/g, '')}`}
                    className="text-xs text-slate-400 hover:text-violet-400 transition-colors flex items-center gap-1 mt-0.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
                    <span className="font-semibold">{activeLoc.phone}</span>
                  </a>
                )}
              </div>
              
              <a
                href={activeLoc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-violet-400 hover:text-violet-300 transition-colors flex items-center gap-1 mt-1 cursor-pointer"
              >
                <span>{t.viewLocation}</span>
                <span className="leading-none">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
