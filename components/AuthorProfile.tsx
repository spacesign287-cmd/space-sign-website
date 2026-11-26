import Link from 'next/link';
import { ArrowLeft, Award, BookOpen, ExternalLink } from 'lucide-react';
import { Author } from '@/data/authors';
import { blogPostsData } from '@/app/blog/blogData';

interface AuthorProfileProps {
  author: Author;
}

export default function AuthorProfile({ author }: AuthorProfileProps) {
  const authorArticles = Object.entries(blogPostsData)
    .filter(([, post]) => post.author === author.name)
    .map(([slug, post]) => ({
      slug,
      title: post.title,
      description: post.description,
      date: post.date,
      readTime: post.readTime,
      category: post.category,
      image: post.image,
    }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const isTeam = /team/i.test(author.name);

  // Only emit Person schema for owner-verified individuals. Team/editorial
  // profiles are represented as an Organization entity. Unverified named
  // authors emit no schema to avoid publishing fabricated people.
  const personSchema =
    !isTeam && !author.verified
      ? null
      : {
          '@context': 'https://schema.org',
          '@type': isTeam ? 'Organization' : 'Person',
          '@id': `https://space-sign.ai/author/${author.slug}#person`,
          name: author.name,
          jobTitle: author.role,
          url: `https://space-sign.ai/author/${author.slug}`,
          mainEntityOfPage: `https://space-sign.ai/author/${author.slug}`,
          worksFor: {
            '@id': 'https://space-sign.ai/#organization',
          },
          description: author.bio,
          knowsAbout: author.expertise,
          ...(author.avatar && { image: author.avatar }),
          ...(author.linkedin && { sameAs: [author.linkedin] }),
        };

  return (
    <>
      {personSchema && (
        <script
          id={`author-schema-${author.slug}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      )}
      <div className="min-h-screen bg-white">
        {/* Header */}
        <section className="pt-28 pb-12 md:pt-32 md:pb-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-purple-600 transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>

            <div className="flex flex-col sm:flex-row items-start gap-6">
              {/* Avatar */}
              <div className="shrink-0 w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white text-3xl font-bold">
                {author.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </div>

              <div className="flex-1">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                  {author.name}
                </h1>
                <p className="text-lg text-purple-600 font-semibold mb-3">
                  {author.role}
                </p>
                <p className="text-gray-600 leading-relaxed max-w-2xl">
                  {author.bio}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Credentials & Expertise */}
        <section className="py-12 border-t border-gray-100">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Credentials */}
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                  <Award className="h-5 w-5 text-purple-600" />
                  Credentials
                </h2>
                <div className="flex flex-wrap gap-2">
                  {author.credentials.split(', ').map((cred) => (
                    <span
                      key={cred}
                      className="inline-flex items-center rounded-full bg-purple-50 border border-purple-100 px-3 py-1 text-sm font-medium text-purple-700"
                    >
                      {cred}
                    </span>
                  ))}
                </div>
              </div>

              {/* Expertise */}
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                  <BookOpen className="h-5 w-5 text-purple-600" />
                  Areas of Expertise
                </h2>
                <div className="flex flex-wrap gap-2">
                  {author.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-sm font-medium text-blue-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* LinkedIn */}
            {author.linkedin && (
              <div className="mt-8">
                <a
                  href={author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  View LinkedIn Profile
                </a>
              </div>
            )}
          </div>
        </section>

        {/* Published Articles */}
        {authorArticles.length > 0 && (
          <section className="py-12 bg-gray-50 border-t border-gray-100">
            <div className="container mx-auto max-w-4xl px-4 sm:px-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                Articles by {author.name}
                <span className="ml-2 text-base font-normal text-gray-500">
                  ({authorArticles.length} {authorArticles.length === 1 ? 'article' : 'articles'})
                </span>
              </h2>
              <div className="space-y-6">
                {authorArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/blog/${article.slug}`}
                    className="block bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <span className="inline-block text-xs font-semibold text-purple-600 uppercase tracking-wide mb-2">
                          {article.category}
                        </span>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-purple-600 transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {article.description}
                        </p>
                        <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                          <time dateTime={article.date}>{article.date}</time>
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
