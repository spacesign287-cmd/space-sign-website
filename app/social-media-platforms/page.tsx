import SocialMediaPlatforms from "@/components/SocialMediaPlatforms";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Official Social Media Platforms & Channels | Space Sign',
    description: 'Find all official Space Sign handles, communities, and confirmed public listings in one place.',
    alternates: {
        canonical: '/social-media-platforms',
        languages: {
            'en': 'https://space-sign.ai/social-media-platforms',
            'de': 'https://space-sign.ai/de/social-media-platforms',
            'ja': 'https://space-sign.ai/ja-jp/social-media-platforms',
            'zh': 'https://space-sign.ai/chinese/social-media-platforms',
            'x-default': 'https://space-sign.ai/social-media-platforms',
        },
    },
    openGraph: {
        title: 'Official Social Media Platforms & Channels | Space Sign',
        description: 'Find all official Space Sign handles, communities, and confirmed public listings in one place.',
        type: 'website',
        url: '/social-media-platforms',
        images: [
            {
                url: '/images/spacesign-og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'SpaceSign AI Contract Analysis Platform',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Official Social Media Platforms & Channels | Space Sign',
        description: 'Find all official Space Sign handles, communities, and confirmed public listings in one place.',
        images: ['/images/spacesign-twitter-card.jpg'],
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
