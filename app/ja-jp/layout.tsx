import type { Metadata } from 'next'
import JapaneseHeader from '@/components/japanese/Header'
import JapaneseFooter from '@/components/japanese/Footer'

export const metadata: Metadata = {
    title: {
        default: 'Space Sign - デジタル電子署名プラットフォーム | 安全な電子署名',
        template: '%s | Space Sign 日本語'
    },
    description: 'Space SignはAI契約分析と電子署名プラットフォームです。リスクを検出し、条項の洞察を得て、1つのワークスペースで安全に署名できます。',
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
        '法的効力のある署名',
    ],
    openGraph: {
        type: 'website',
        locale: 'ja_JP',
        url: 'https://space-sign.ai/ja-jp',
        title: 'Space Sign - デジタル電子署名プラットフォーム',
        description: '迅速、安全、法的効力のある電子署名ソリューション。Space Signで文書ワークフローを簡素化しましょう。',
        siteName: 'Space Sign',
    },
}

export default function JapaneseLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div lang="ja-JP">
            <JapaneseHeader />
            {children}
            <JapaneseFooter />
        </div>
    )
}
