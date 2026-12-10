import type { Metadata } from 'next'
import ArabicHeader from '@/components/ar/Header'
import ArabicFooter from '@/components/ar/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Space Sign - منصة التوقيع الإلكتروني الرقمي | توقيع آمن',
    template: '%s | Space Sign العربية'
  },
  description: 'Space Sign منصة لتحليل العقود بالذكاء الاصطناعي والتوقيع الإلكتروني. اكتشف المخاطر واحصل على رؤى حول البنود ووقّع بأمان ضمن مساحة عمل واحدة.',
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
    'توقيع ملزم قانونيًا',
  ],
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: 'https://space-sign.ai/ar',
    title: 'Space Sign - منصة التوقيع الإلكتروني الرقمي',
    description: 'حلول توقيع إلكتروني سريعة وآمنة وملزمة قانونيًا. بسّط سير عمل مستنداتك مع Space Sign.',
    siteName: 'Space Sign',
  },
}

export default function ArabicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div lang="ar" dir="rtl">
      <ArabicHeader />
      {children}
      <ArabicFooter />
    </div>
  )
}
