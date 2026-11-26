import SocialMediaPlatforms from "@/components/SocialMediaPlatforms";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Official Social Media Platforms & Channels',
    description: 'Find official Space Sign social media handles, community channels, and verified public listings. Follow us on LinkedIn, Twitter, YouTube, and more today.',
    alternates: {
        canonical: '/social-media-platforms',
        languages: {
            'x-default': 'https://space-sign.ai/social-media-platforms',
        },
    },
    openGraph: {
        title: 'Official Social Media Platforms & Channels',
        description: 'Find all official Space Sign handles, communities, and confirmed public listings in one place.',
        type: 'website',
        url: '/social-media-platforms',
        images: [
            {
                url: '/images/icononly_transparent_nobuffer.png',
                width: 1200,
                height: 630,
                alt: 'SpaceSign AI Contract Analysis Platform',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Official Social Media Platforms & Channels',
        description: 'Find all official Space Sign handles, communities, and confirmed public listings in one place.',
        images: ['/images/icononly_transparent_nobuffer.png'],
        creator: '@spacesign',
    }
};

export default function SocialMediaPlatformsPage() {
    return (
        <EnglishWrapper>
            <main className="min-h-screen grid-pattern-bg">
                <SocialMediaPlatforms />
            </main>
        </EnglishWrapper>
    );
}
