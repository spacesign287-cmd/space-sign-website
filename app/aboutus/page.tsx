import AboutUs from "@/components/aboutUs";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us | Space Sign',
    description: 'Learn more about Space Sign, our mission, values, and the team dedicated to providing top-notch e-signature solutions.',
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