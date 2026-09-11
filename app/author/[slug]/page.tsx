import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import AuthorProfile from '@/components/AuthorProfile';
import { authors } from '@/data/authors';

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(authors).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = authors[slug];
  if (!author) return {};

  return {
    title: `${author.name} — ${author.role} | SpaceSign`,
    description: author.bio.slice(0, 160),
    alternates: {
      canonical: `/author/${slug}`,
    },
    openGraph: {
      title: `${author.name} — ${author.role}`,
      description: author.bio,
      type: 'profile',
      siteName: 'SpaceSign',
    },
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = authors[slug];

  if (!author) {
    notFound();
  }

  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <AuthorProfile author={author} />
      </main>
    </EnglishWrapper>
  );
}
