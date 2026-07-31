'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, BookOpen, Clock } from 'lucide-react';
import { blogPostsData } from '@/app/blog/blogData';

interface MinimalPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  lastModified?: string;
  image: string;
  category: string;
  readTime: string;
}

export default function BlogPreview() {
  // Convert object to array of minimal entries, explicitly ignoring post.content to avoid bundle weight
  const minimalPosts: MinimalPost[] = Object.entries(blogPostsData).map(([slug, post]) => {
    // Strip " | SpaceSign" or " | " SEO suffix from the title
    const cleanTitle = post.title.split(' | ')[0];

    // Truncate description to ~120 characters with ellipsis if longer
    const truncatedDescription = 
      post.description.length > 120 
        ? `${post.description.substring(0, 120)}...` 
        : post.description;

    return {
      slug,
      title: cleanTitle,
      description: truncatedDescription,
      date: post.date,
      lastModified: post.lastModified,
      image: post.image,
      category: post.category,
      readTime: post.readTime,
    };
  });

  // Sort by date (or lastModified if available) descending (most recent first)
  const sortedPosts = minimalPosts.sort((a, b) => {
    const timeA = new Date(a.lastModified || a.date).getTime();
    const timeB = new Date(b.lastModified || b.date).getTime();
    if (isNaN(timeA)) return 1;
    if (isNaN(timeB)) return -1;
    return timeB - timeA;
  });

  // Take the top 3 entries
  const latestPosts = sortedPosts.slice(0, 3);

  // If blogPostsData is empty, do not render this section at all
  if (latestPosts.length === 0) {
    return null;
  }

  return (
    <section id="blog-preview" className="relative py-16 md:py-24 border-t border-gray-100 bg-gradient-to-b from-white to-gray-50/50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(140,69,255,0.02),transparent_50%)]"></div>

      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 px-4 py-2 text-sm font-semibold text-purple-700 border border-purple-200/50 mb-4">
            <BookOpen className="h-4 w-4" />
            From the Blog
          </span>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
            Latest Insights &{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Guides
            </span>
          </h2>
          <p className="text-lg text-gray-600 sm:text-xl">
            Read articles and guidelines on e-signatures, document automation compliance, and contract risk detection.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-purple-300 hover:shadow-lg hover:-translate-y-1 transform transition-all duration-300"
            >
              <div>
                {/* Visual Cover image */}
                {post.image ? (
                  <div className="relative h-48 mb-5 rounded-xl overflow-hidden bg-gradient-to-br from-purple-50 to-blue-50">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : null}

                {/* Categories, Publish Date, and Read Time metadata */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-purple-100/80 text-purple-700">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-gray-500 font-medium">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1 text-gray-500 font-medium">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2 leading-snug">
                  {post.title}
                </h3>

                <p className="text-sm leading-relaxed text-gray-600 mb-6">
                  {post.description}
                </p>
              </div>

              {/* Action read more */}
              <div className="flex items-center gap-2 text-sm font-semibold text-purple-600 group-hover:gap-3 transition-all mt-4">
                Read more
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>

        {/* View All Posts Button */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3.5 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            View all posts
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
