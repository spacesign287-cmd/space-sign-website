import JapaneseDemoRequest from '@/components/japanese/DemoRequestForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/request-a-demo',
        languages: {
            'en': 'https://space-sign.ai/request-a-demo',
            'de': 'https://space-sign.ai/de/request-a-demo',
            'ja': 'https://space-sign.ai/ja-jp/request-a-demo',
            'zh': 'https://space-sign.ai/chinese/request-a-demo',
            'x-default': 'https://space-sign.ai/request-a-demo',
        },
    },
    title: 'デモ予約 | Space Sign',
    description:
        'Space Signのパーソナライズされたデモを予約して、電子署名プラットフォームを直接ご覧ください。ドキュメントワークフローを簡素化する方法をご紹介します。',
    };

export default function JapaneseRequestDemoPage() {
    return (
        <main className="min-h-screen grid-pattern-bg">
            <JapaneseDemoRequest />
        </main>
    );
}
