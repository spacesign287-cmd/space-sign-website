import ArabicFeatures from '@/components/ar/FeaturesSection'
import ArabicFeaturesShowcase from '@/components/ar/FeaturesShowcase'
import ArabicHero from '@/components/ar/Hero'
import ArabicIntegrations from '@/components/ar/Integrations'
import ArabicIntegrationSignature from '@/components/ar/IntegrationSignature'
import ArabicFAQ from '@/components/ar/SpaceSignFAQ'
import ArabicAILayerShowcase from '@/components/ar/AILayerShowcase'
import ArabicBrandFAQ from '@/components/ar/BrandFAQ'
import type { Metadata } from 'next'
import GlobalPresence from '@/components/GlobalPresence'
import EnterpriseTrustBar from '@/components/EnterpriseTrustBar'

export const metadata: Metadata = {
    alternates: {
        canonical: '/ar',
        languages: {
            'en': 'https://space-sign.ai',
            'de': 'https://space-sign.ai/de',
            'ja': 'https://space-sign.ai/ja-jp',
            'zh': 'https://space-sign.ai/chinese',
            'ar': 'https://space-sign.ai/ar',
            'x-default': 'https://space-sign.ai',
        },
    },
  title: 'أفضل برنامج توقيع إلكتروني للمؤسسات | SpaceSign',
  description: 'برنامج التوقيع الرقمي الرائد للمؤسسات. توقيع آمن للعقود عبر الإنترنت. ابدأ تجربتك المجانية لأفضل منصة توقيع إلكتروني الآن.',
  openGraph: {
    title: 'أفضل برنامج توقيع إلكتروني للمؤسسات | SpaceSign',
    description: 'برنامج التوقيع الرقمي الرائد للمؤسسات. توقيع آمن للعقود عبر الإنترنت.',
    type: 'website',
    siteName: 'SpaceSign',
    locale: 'ar_SA',
    url: 'https://space-sign.ai/ar',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 1200,
        height: 630,
        alt: 'SpaceSign برنامج التوقيع الإلكتروني للمؤسسات',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'أفضل برنامج توقيع إلكتروني للمؤسسات | SpaceSign',
    description: 'برنامج التوقيع الرقمي الرائد للمؤسسات. توقيع آمن للعقود عبر الإنترنت.',
    images: ['/images/icononly_transparent_nobuffer.png'],
    creator: '@spacesign',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  keywords: [
    'التوقيع الإلكتروني',
    'التوقيع الرقمي',
    'التوقيع عبر الإنترنت',
    'توقيع المستندات',
    'توقيع العقود',
    'Space Sign',
    'توقيع آمن',
    'منصة التوقيع الرقمي',
    'برامج التوقيع الإلكتروني',
    'توقيع بلا ورق',
    'التوقيع عن بُعد',
    'تجربة توقيع إلكتروني مجانية',
  ],
}

export default function ArabicHome() {
  return (
    <main className="overflow-x-hidden">
      <section className="grid-pattern-bg min-h-screen flex flex-col items-center justify-center px-4">
        <ArabicHero/>
        <ArabicBrandFAQ/>
        <ArabicFeaturesShowcase/>
        <ArabicFeatures/>
        <ArabicIntegrationSignature/>
        <ArabicAILayerShowcase
          title="ذكاء SpacE-Sign AI في خدمة كل اتفاقية"
          description="المحادثة مع المستندات وتحليل البنود والمتابعة التفاعلية وإبراز البحث في المستودع أصبحت مدمجة الآن في SpaceSign، لتتيح للفرق الانتقال من الرفع إلى الحصول على الإجابات في ثوانٍ."
          bullets={[
            'اقتباس آمن لكل رسالة مع مراجع جاهزة للتدقيق.',
            'اكتشف العقبات عبر رؤى مخاطر تلقائية قبل التسليم.',
            'ابدأ تجربة الذكاء الاصطناعي مباشرة من أي غرفة صفقات أو قالب.',
          ]}
          align="left"
        />
        <ArabicIntegrations/>
        {/* Enterprise Deployment, Support & Security */}
        <EnterpriseTrustBar locale="ar" />

        {/* Global Presence Section */}
        <GlobalPresence locale="ar" />
        <ArabicFAQ/>
      </section>
    </main>
  )
}
