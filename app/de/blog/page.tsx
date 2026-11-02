import Link from 'next/link';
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
    title: 'Blog',
    description: 'Entdecken Sie Einblicke, Best Practices und Anleitungen zu E-Signaturen, digitaler Transformation und Vertragsmanagement.',
};

export default function GermanBlogListingPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
            <BlogListing />
            <section className="container mx-auto max-w-4xl px-6 pb-16">
                <h2 className="mb-4 text-2xl font-bold text-gray-900">Weitere Beiträge</h2>
                <Link href="/de/blog/why-open-source-e-signatures-matter" className="inline-flex rounded-xl border border-gray-200 bg-white p-5 font-semibold text-purple-700 hover:border-purple-300 hover:bg-purple-50">
                    Warum Open-Source-E-Signaturen wichtig sind
                </Link>
            </section>
        </main>
    );
}
