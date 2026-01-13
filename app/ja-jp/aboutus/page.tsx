import JapaneseAboutUs from "@/components/japanese/aboutUs";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: '会社概要 | Space Sign',
    description: 'Space Signについて詳しく知る—ミッション、価値観、最高の電子署名ソリューションを提供するために尽力するチーム。',
    alternates: {
        canonical: '/ja-jp/aboutus',
    },
};
export default function JapaneseAboutUsPage() {
    return (
        <main className="min-h-screen grid-pattern-bg">
            <JapaneseAboutUs />
        </main>
    );
}
