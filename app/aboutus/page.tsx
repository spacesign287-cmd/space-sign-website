import AboutUs from "@/components/aboutUs";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us | Space Sign',
    description: 'Learn more about Space Sign, our mission, values, and the team dedicated to providing top-notch e-signature solutions.',
    alternates: {
        canonical: '/aboutus',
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