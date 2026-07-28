import BlogListing from "@/components/BlogListing";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Blog | Space Sign - E-Signature Insights & Best Practices',
    description: 'Explore expert insights on e-signatures, AI contract analysis, document automation, and compliance. Tips, guides, and industry news to transform your agreement workflows.',
    keywords: [
        'e-signature blog',
        'digital signature tips',
        'document automation',
        'electronic signature guide',
        'contract management',
        'compliance best practices',
        'AI document signing',
        'self-hosted e-signature',
        'open source signing platform'
    ],
    alternates: {
        canonical: '/blog',
        languages: {
            'en': 'https://space-sign.ai/blog',
            'de': 'https://space-sign.ai/de/blog',
            'ja': 'https://space-sign.ai/ja-jp/blog',
            'zh': 'https://space-sign.ai/chinese/blog',
            'x-default': 'https://space-sign.ai/blog',
        },
    },
    openGraph: {
        title: 'Space Sign Blog - E-Signature Insights & Best Practices',
        description: 'Expert insights on digital signatures, AI-powered document workflows, and compliance best practices.',
        type: 'website',
    },
};
//blog  page

export default function BlogPage() {
    return (
        <EnglishWrapper>
            <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
                <BlogListing />
            </main>
        </EnglishWrapper>
    );
}
