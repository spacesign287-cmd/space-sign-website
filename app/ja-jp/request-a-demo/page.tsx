import JapaneseDemoRequest from '@/components/japanese/DemoRequestForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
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
