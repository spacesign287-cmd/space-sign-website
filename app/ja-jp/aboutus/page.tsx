import JapaneseAboutUs from "@/components/japanese/aboutUs";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/aboutus',
        languages: {
            'en': 'https://space-sign.ai/aboutus',
            'de': 'https://space-sign.ai/de/aboutus',
            'ja': 'https://space-sign.ai/ja-jp/aboutus',
            'zh': 'https://space-sign.ai/chinese/aboutus',
            'x-default': 'https://space-sign.ai/aboutus',
        },
    },
    title: '会社概要 | Space Sign',
    description: 'Space Signについて詳しく知る—ミッション、価値観、最高の電子署名ソリューションを提供するために尽力するチーム。',
    };
export default function JapaneseAboutUsPage() {
    return (
        <main className="min-h-screen grid-pattern-bg">
            <JapaneseAboutUs />
        </main>
    );
}
