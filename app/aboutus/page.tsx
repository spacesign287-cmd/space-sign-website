import AboutUs from "@/components/aboutUs";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us',
    description: 'Learn about Space Sign and our mission in AI e-signature and contract management. Meet the team building intelligent document workflows for every industry.',
    alternates: {
        canonical: '/aboutus',
        languages: {
            'en': 'https://space-sign.ai/aboutus',
            'de': 'https://space-sign.ai/de/aboutus',
            'ja': 'https://space-sign.ai/ja-jp/aboutus',
            'zh': 'https://space-sign.ai/chinese/aboutus',
            'x-default': 'https://space-sign.ai/aboutus',
        },
    },
};
export default function AboutUsPage() {
    return (
        <EnglishWrapper>
            <main className="min-h-screen grid-pattern-bg">
                <AboutUs />
            </main>
        </EnglishWrapper>
    );
}