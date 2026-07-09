import BlogListing from '@/components/german/BlogListing';

export const metadata = {
    alternates: {
        canonical: '/de/blog',
        languages: {
            'en': 'https://space-sign.ai/blog',
            'de': 'https://space-sign.ai/de/blog',
            'ja': 'https://space-sign.ai/ja-jp/blog',
            'zh': 'https://space-sign.ai/chinese/blog',
            'x-default': 'https://space-sign.ai/blog',
        },
    },
    title: 'Blog | Space Sign',
    description: 'Entdecken Sie Einblicke, Best Practices und Anleitungen zu E-Signaturen, digitaler Transformation und Vertragsmanagement.',
};

export default function GermanBlogListingPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
            <BlogListing />
        </main>
    );
}
