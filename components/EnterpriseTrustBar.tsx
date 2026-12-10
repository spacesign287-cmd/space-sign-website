import { Database, Fingerprint, Headphones, Settings } from 'lucide-react';

type Locale = 'en' | 'zh' | 'de' | 'ja' | 'ar';

interface TrustItem {
  icon: typeof Database;
  title: string;
  description: string;
}

const translations: Record<Locale, TrustItem[]> = {
  en: [
    {
      icon: Database,
      title: 'Local Data Servers',
      description: 'Customer data is locally hosted in KSA, UAE, USA, Singapore & India.',
    },
    {
      icon: Settings,
      title: 'On-premise Setup',
      description: 'Take control of your data with enterprise on-premise setup.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Get 24/7 localised support for any platform related queries.',
    },
    {
      icon: Fingerprint,
      title: 'Top-notch Security',
      description: 'SpaceSign is audited and certified by industry leading standards.',
    },
  ],
  de: [
    {
      icon: Database,
      title: 'Lokale Datenserver',
      description: 'Kundendaten werden lokal in KSA, VAE, USA, Singapur und Indien gehostet.',
    },
    {
      icon: Settings,
      title: 'On-Premise-Setup',
      description: 'Übernehmen Sie die Kontrolle über Ihre Daten mit einem Enterprise-On-Premise-Setup.',
    },
    {
      icon: Headphones,
      title: '24/7-Support',
      description: 'Rund um die Uhr lokalisierter Support für alle Fragen zur Plattform.',
    },
    {
      icon: Fingerprint,
      title: 'Erstklassige Sicherheit',
      description: 'SpaceSign ist nach branchenführenden Standards geprüft und zertifiziert.',
    },
  ],
  zh: [
    {
      icon: Database,
      title: '本地数据服务器',
      description: '客户数据本地托管于沙特阿拉伯、阿联酋、美国、新加坡和印度。',
    },
    {
      icon: Settings,
      title: '本地部署方案',
      description: '通过企业级本地部署，全面掌控您的数据。',
    },
    {
      icon: Headphones,
      title: '24/7 全天候支持',
      description: '针对平台相关问题，提供全天候本地化支持。',
    },
    {
      icon: Fingerprint,
      title: '顶级安全防护',
      description: 'SpaceSign 已通过行业领先标准的审核与认证。',
    },
  ],
  ja: [
    {
      icon: Database,
      title: 'ローカルデータサーバー',
      description: '顧客データはサウジアラビア、UAE、米国、シンガポール、インドでローカルにホストされています。',
    },
    {
      icon: Settings,
      title: 'オンプレミス導入',
      description: 'エンタープライズ向けオンプレミス導入でデータを完全に管理できます。',
    },
    {
      icon: Headphones,
      title: '24/7 サポート',
      description: 'プラットフォームに関するあらゆるお問い合わせに、24時間365日ローカライズされたサポートを提供します。',
    },
    {
      icon: Fingerprint,
      title: '最高水準のセキュリティ',
      description: 'SpaceSign は業界をリードする標準に基づく監査と認証を受けています。',
    },
  ],
  ar: [
    {
      icon: Database,
      title: 'خوادم بيانات محلية',
      description: 'تُستضاف بيانات العملاء محليًا في المملكة العربية السعودية والإمارات والولايات المتحدة وسنغافورة والهند.',
    },
    {
      icon: Settings,
      title: 'نشر داخلي',
      description: 'تحكّم كامل في بياناتك من خلال نشر داخلي على مستوى المؤسسات.',
    },
    {
      icon: Headphones,
      title: 'دعم على مدار الساعة',
      description: 'احصل على دعم محلي على مدار الساعة طوال أيام الأسبوع لأي استفسار متعلق بالمنصة.',
    },
    {
      icon: Fingerprint,
      title: 'أمان من الطراز الأول',
      description: 'تخضع SpaceSign للتدقيق والاعتماد وفق معايير رائدة في القطاع.',
    },
  ],
};

interface EnterpriseTrustBarProps {
  locale?: Locale;
}

export default function EnterpriseTrustBar({ locale = 'en' }: EnterpriseTrustBarProps) {
  const items = translations[locale] || translations.en;

  return (
    <section
      aria-label="Enterprise deployment, support and security"
      className="w-full py-14 md:py-20"
    >
      <div className="container mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col items-center text-center">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white ring-1 ring-sky-100 shadow-[0_10px_30px_-12px_rgba(37,99,235,0.35)] transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-50 to-blue-100/80">
                    <Icon className="h-6 w-6 text-blue-700" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                </div>
                <h3 className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 bg-clip-text text-xl font-bold text-transparent">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
