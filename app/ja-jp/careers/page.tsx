import type { Metadata } from 'next';
import JapaneseCareers from '@/components/japanese/careers';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/careers',
        languages: {
            'en': 'https://space-sign.ai/careers',
            'de': 'https://space-sign.ai/de/careers',
            'ja': 'https://space-sign.ai/ja-jp/careers',
            'zh': 'https://space-sign.ai/chinese/careers',
            'x-default': 'https://space-sign.ai/careers',
        },
    },
    title: '採用情報 | Space Sign - チームに参加しませんか',
    description: 'Space Signでのキャリアを始めましょう。セキュリティスペシャリスト、フルスタックエンジニア、データエンジニア、DevOpsエンジニア、プロダクトデザイナーを募集中。募集ポジションを探索して、革新的なチームに参加してください。',
    keywords: '採用, 求人, セキュリティスペシャリスト, MERN開発, Python開発, データエンジニア, DevOps, プロダクトデザイナー, テック求人, space sign採用',
    };

export default function JapaneseCareersPage() {
    return <JapaneseCareers />;
}
