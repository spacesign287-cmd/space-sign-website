import AboutUs from "@/components/aboutUs";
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
        <main className="min-h-screen grid-pattern-bg">
            <AboutUs />
        </main>
    );
}