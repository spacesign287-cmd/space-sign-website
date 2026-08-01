'use client';

import Link from 'next/link';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import { blogPostsData } from '@/app/blog/blogData';

interface ReadNextProps {
  currentSlug: string;
  currentTags?: string[];
  currentCategory?: string;
}

export default function ReadNext({ currentSlug, currentTags = [], currentCategory }: ReadNextProps) {
  // Get all blog posts and calculate relevance scores
  const allPosts = Object.entries(blogPostsData)
    .filter(([slug]) => slug !== currentSlug)
    .map(([slug, post]) => {
      let score = 0;

      // Same category = 3 points
      if (currentCategory && post.category === currentCategory) {
        score += 3;
      }

      // Shared tags = 1 point each
      const sharedTags = post.tags.filter(tag => currentTags.includes(tag));
      score += sharedTags.length;

      return {
        slug,
        post,
        score
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (allPosts.length === 0) return null;

  return (
    <section className="mt-16 pt-12 border-t border-gray-200">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Read Next</h2>
        <p className="text-gray-600">Continue exploring related topics</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {allPosts.map(({ slug, post }) => (
          <Link
            key={slug}
            href={`/blog/${slug}`}
            className="group block rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-purple-300 hover:shadow-lg hover:-translate-y-1"
          >
            {post.image && (
              <div className="relative h-40 mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-purple-100 to-blue-100">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}

            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                {post.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Clock className="h-3 w-3" />
                {post.readTime}
              </span>
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
              {post.title}
            </h3>

            <p className="text-sm text-gray-600 mb-4 line-clamp-3">
              {post.description}
            </p>

            {post.tags.length > 0 && (
              <div className="flex items-center gap-2 mb-3">
                <Tag className="h-3 w-3 text-gray-400" />
                <div className="flex flex-wrap gap-1">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-xs text-gray-500">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 text-sm font-medium text-purple-600 group-hover:gap-3 transition-all">
              Read article
              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        ))}
      </div>

      {/* Links to key money pages */}
      <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200">
        <p className="text-sm font-medium text-gray-700 mb-3">Explore SpaceSign</p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/digital-signature-online"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-purple-200 text-purple-700 hover:bg-purple-50 transition-colors text-sm font-medium"
          >
            Digital Signature Online
            <ArrowRight className="h-3 w-3" />
          </Link>
          <Link
            href="/electronic-signature-software"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-purple-200 text-purple-700 hover:bg-purple-50 transition-colors text-sm font-medium"
          >
            Electronic Signature Software
            <ArrowRight className="h-3 w-3" />
          </Link>
          <Link
            href="/vs/docusign"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-purple-200 text-purple-700 hover:bg-purple-50 transition-colors text-sm font-medium"
          >
            SpaceSign vs DocuSign
            <ArrowRight className="h-3 w-3" />
          </Link>
          <Link
            href="/products/ai-document-intelligence"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-purple-200 text-purple-700 hover:bg-purple-50 transition-colors text-sm font-medium"
          >
            AI Document Intelligence
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}
