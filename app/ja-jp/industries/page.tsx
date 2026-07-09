import type { Metadata } from 'next';
import IndustriesList from '@/components/IndustriesList';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/industries',
        languages: {
            'en': 'https://space-sign.ai/industries',
            'de': 'https://space-sign.ai/de/industries',
            'ja': 'https://space-sign.ai/ja-jp/industries',
            'zh': 'https://space-sign.ai/chinese/industries',
            'x-default': 'https://space-sign.ai/industries',
        },
    },
    title: '対象業界 | Space Sign',
    description:
        'Space Signがヘルスケアから不動産まで、各業界に合わせたカスタム電子署名ソリューションを提供する方法をご覧ください。',
    };

const industriesItems = [
    {
        name: '会計・税務',
        href: '/ja-jp/industries/accounting-and-tax',
        slug: 'accounting-and-tax',
        description: '時間を節約し、コンプライアンス要件をサポート。',
    },
    {
        name: '建設',
        href: '/ja-jp/industries/construction',
        slug: 'construction',
        description: 'デジタル契約ワークフローを構築。',
    },
    {
        name: '教育',
        href: '/ja-jp/industries/education',
        slug: 'education',
        description: '学生と職員の書類作業を加速。',
    },
    {
        name: '政府',
        href: '/ja-jp/industries/government',
        slug: 'government',
        description: '政府体験を再構築。',
    },
    {
        name: 'ヘルスケア',
        href: '/ja-jp/industries/healthcare',
        slug: 'healthcare',
        description: 'ケア全体でシームレスな患者体験を提供。',
    },
    {
        name: 'IT・運用',
        href: '/ja-jp/industries/it-operations',
        slug: 'it-operations',
        description: 'テクノロジー投資で会社を将来に備える。',
    },
    {
        name: '法務',
        href: '/ja-jp/industries/legal',
        slug: 'legal',
        description: 'シームレスなデジタル契約で組織を強化。',
    },
    {
        name: 'ライフサイエンス',
        href: '/ja-jp/industries/life-sciences',
        slug: 'life-sciences',
        description: 'コンプライアンス義務を満たしながらより効率的に運営。',
    },
    {
        name: '非営利団体',
        href: '/ja-jp/industries/nonprofit',
        slug: 'nonprofit',
        description: '自動化されたプロセスでインパクトを加速。',
    },
    {
        name: '不動産',
        href: '/ja-jp/industries/real-estate',
        slug: 'real-estate',
        description: 'すべての不動産取引を一か所で管理。',
    },
    {
        name: '運輸',
        href: '/ja-jp/industries/transportation',
        slug: 'transportation',
        description: '物流と運営を簡素化。',
    },
    {
        name: 'インフラ',
        href: '/ja-jp/industries/infrastructure',
        slug: 'infrastructure',
        description: 'インフラプロジェクトを効率的に構築・管理。',
    },
    {
        name: '防衛',
        href: '/ja-jp/industries/defense',
        slug: 'defense',
        description: '防衛業務を安全に効率化。',
    },
    {
        name: '海運',
        href: '/ja-jp/industries/marine',
        slug: 'marine',
        description: 'デジタルソリューションで海事業務をナビゲート。',
    },
    {
        name: '石油・ガス',
        href: '/ja-jp/industries/oil-and-gas',
        slug: 'oil-and-gas',
        description: 'エネルギー業界の業務を最適化。',
    },
    {
        name: 'ホスピタリティ',
        href: '/ja-jp/industries/hospitality',
        slug: 'hospitality',
        description: 'シームレスなワークフローでゲスト体験を向上。',
    },
    {
        name: '保険',
        href: '/ja-jp/industries/insurance',
        slug: 'insurance',
        description: 'デジタル契約で保険業界を変革。',
    },
    {
        name: '調達',
        href: '/ja-jp/industries/procurement',
        slug: 'procurement',
        description: 'ソースから支払いまでのプロセスを変革。',
    },
];

export default function JapaneseIndustriesPage() {
    return (
        <main className="min-h-screen grid-pattern-bg">
            <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 pt-24 pb-12 md:pt-32 md:pb-20">
                {/* タイトル */}
                <div className="mx-auto mb-16 max-w-3xl text-center">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2">
                        <svg className="h-4 w-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <span className="text-sm font-semibold text-purple-600">業界ソリューション</span>
                    </div>
                    <h1 className="mb-4 text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                        <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                            あらゆる業界
                        </span>
                        のソリューション
                    </h1>
                    <p className="text-lg text-gray-600">
                        Space Signは、お客様の業界固有の課題とコンプライアンス要件に対応するために構築されています。契約を簡素化する方法をご覧ください。
                    </p>
                </div>

                <IndustriesList industries={industriesItems} />
            </div>
        </main>
    );
}
