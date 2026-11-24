import Link from 'next/link';
import type { Metadata } from 'next';
import { blogPostsData } from '@/app/blog/blogData';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search SpaceSign articles, guides, and resources on AI contract analysis, e-signatures, and document workflows.',
  alternates: {
    canonical: '/search',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? '').trim();
  const needle = query.toLowerCase();

  const results = needle
    ? Object.entries(blogPostsData)
        .filter(([, post]) => {
          const haystack = [
            post.title,
            post.description,
            post.category,
            ...post.keywords,
            ...post.tags,
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(needle);
        })
        .map(([slug, post]) => ({
          slug,
          title: post.title,
          description: post.description,
          category: post.category,
          date: post.date,
          readTime: post.readTime,
        }))
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    : [];

  return (
    <main className="min-h-screen bg-white">
      <section className="pt-28 pb-10 md:pt-32 md:pb-14 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Search SpaceSign</h1>
          <form action="/search" method="get" role="search" className="flex gap-2">
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Search articles, guides, and resources"
              aria-label="Search"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
            <button
              type="submit"
              className="rounded-lg bg-purple-600 px-6 py-2.5 font-semibold text-white hover:bg-purple-700"
            >
              Search
            </button>
          </form>
          {query && (
            <p className="mt-4 text-sm text-gray-600">
              {results.length} {results.length === 1 ? 'result' : 'results'} for &ldquo;{query}&rdquo;
            </p>
          )}
        </div>
      </section>

      {query && (
        <section className="py-8">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6">
            {results.length > 0 ? (
              <div className="space-y-6">
                {results.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="block rounded-xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-purple-600">
                      {post.category}
                    </span>
                    <h2 className="mt-2 text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">{post.description}</p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                      <time dateTime={post.date}>{post.date}</time>
                      <span>{post.readTime}</span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">
                No results found for &ldquo;{query}&rdquo;. Try a different term, or browse the{' '}
                <Link href="/blog" className="font-semibold text-purple-600 hover:text-purple-700">
                  blog
                </Link>
                .
              </p>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
