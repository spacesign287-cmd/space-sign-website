import BlogListing from '@/components/german/BlogListing';

export const metadata = {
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
