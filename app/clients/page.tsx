import Clients from "@/components/Clients";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Clients & Testimonials',
    description: 'Testimonials from SpaceSign clients around the world. Read why industry leaders have chosen SpaceSign for their document signing and contract intelligence needs.',
    alternates: {
        canonical: '/clients',
        languages: {
            'en': 'https://space-sign.ai/clients',
            'x-default': 'https://space-sign.ai/clients',
        },
    },
    openGraph: {
        title: 'Space Sign Clients & Testimonials',
        description: 'Testimonials from SpaceSign clients around the world.',
        type: 'website',
    },
};
export default function ClientsPage() {
    return (
        <EnglishWrapper>
            <main className="min-h-screen bg-gray-50">
                <Clients />
            </main>
        </EnglishWrapper>
    );
}
