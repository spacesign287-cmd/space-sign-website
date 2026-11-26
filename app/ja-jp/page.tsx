import JapaneseHero from '@/components/japanese/Hero'
import type { Metadata } from 'next'
import GlobalPresence from '@/components/GlobalPresence'
import EnterpriseTrustBar from '@/components/EnterpriseTrustBar'

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp',
        languages: {
            'en': 'https://space-sign.ai',
            'de': 'https://space-sign.ai/de',
            'ja': 'https://space-sign.ai/ja-jp',
            'zh': 'https://space-sign.ai/chinese',
            'x-default': 'https://space-sign.ai',
        },
    },
    title: '最高の法人向け電子署名ソフトウェア | SpaceSign',
    description: '業界をリードする法人向けデジタル署名ソフトウェア。安全なオンライン契約署名。最高の電子署名プラットフォームを今すぐ無料でお試しください。',
    openGraph: {
        title: '最高の法人向け電子署名ソフトウェア | SpaceSign',
        description: '業界をリードする法人向けデジタル署名ソフトウェア。安全なオンライン契約署名。',
        type: 'website',
        siteName: 'SpaceSign',
        locale: 'ja_JP',
        url: 'https://space-sign.ai/ja-jp',
        images: [
          {
            url: '/images/icononly_transparent_nobuffer.png',
            width: 1200,
            height: 630,
            alt: 'SpaceSign 法人向け電子署名ソフトウェア',
          },
        ],
    },
    twitter: {
      card: 'summary_large_image',
      title: '最高の法人向け電子署名ソフトウェア | SpaceSign',
      description: '業界をリードする法人向けデジタル署名ソフトウェア。安全なオンライン契約署名。',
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
        '電子署名',
        'デジタル署名',
        'オンライン署名',
        '文書署名',
        '契約署名',
        'Space Sign',
        '安全な署名',
        'デジタル署名プラットフォーム',
        '電子印鑑ソフトウェア',
        'ペーパーレス署名',
        'リモート署名',
        '無料電子署名トライアル',
    ],
}

export default function JapaneseHome() {
    return (
        <main className="overflow-x-hidden">
            <section className="grid-pattern-bg min-h-screen flex flex-col items-center justify-center px-4">
                <JapaneseHero />
                <EnterpriseTrustBar locale="ja" />
                <GlobalPresence locale="ja" />
            </section>
        </main>
    )
}
