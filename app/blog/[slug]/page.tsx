// import BlogPost from "@/components/BlogPost";
import BlogPost from '@/components/BlogPost';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import Link from 'next/link';
import type { Metadata } from 'next';
import { blogPostsData } from '../blogData';
import { getBlogLanguages } from '@/lib/hreflangMap';
import { authors } from '@/data/authors';

// This would typically come from a CMS or database



type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPostsData[slug];

  if (!post) {
    return {
      title: 'Blog Post Not Found | Space Sign',
    };
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${slug}`,
      languages: getBlogLanguages(slug),
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPostsData[slug];

  if (!post) {
    return (
      <EnglishWrapper>
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
            <p className="text-gray-600 mb-8">The blog post you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/blog" className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700">
              Back to Blog
            </Link>
          </div>
        </main>
      </EnglishWrapper>
    );
  }

  // Calculate word count for Article schema
  const wordCount = post.content.split(/\s+/).filter(word => word.length > 0).length;

  const toIsoDate = (value: string) => {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? value : parsed.toISOString().split('T')[0];
  };
  const imageUrl = post.image
    ? post.image.startsWith('http')
      ? post.image
      : `https://space-sign.ai${post.image.startsWith('/') ? '' : '/'}${post.image}`
    : 'https://space-sign.ai/images/icononly_transparent_nobuffer.png';
  const matchedAuthor = Object.values(authors).find((author) => author.name === post.author);
  const authorSlug =
    matchedAuthor?.slug ??
    post.author
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();

  // Only publish a Person author when the author has been owner-verified.
  // Otherwise attribute the article to the editorial team entity.
  const authorNode = matchedAuthor?.verified
    ? {
        '@type': 'Person',
        '@id': `https://space-sign.ai/author/${authorSlug}#person`,
        name: post.author,
        jobTitle: post.authorRole,
        url: `https://space-sign.ai/author/${authorSlug}`,
      }
    : { '@id': 'https://space-sign.ai/#editorial-team' };

  // Article JSON-LD schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `https://space-sign.ai/blog/${slug}#article`,
    "headline": post.title,
    "description": post.description,
    "image": imageUrl,
    "datePublished": toIsoDate(post.date),
    "dateModified": toIsoDate(post.lastModified || post.date),
    "author": authorNode,
    "publisher": {
      "@id": "https://space-sign.ai/#organization"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://space-sign.ai/blog/${slug}`
    },
    "isPartOf": {
      "@id": "https://space-sign.ai/#website"
    },
    "wordCount": wordCount,
    "keywords": post.keywords.join(', '),
    "articleSection": post.category,
    "inLanguage": "en",
    "articleBody": post.content.substring(0, 500) + "..."
  };

  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        {/* Breadcrumb Schema */}
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai/' },
            { name: 'Blog', url: 'https://space-sign.ai/blog' },
            { name: post.title, url: `https://space-sign.ai/blog/${slug}` }
          ]}
        />

        {/* Article Schema */}
        <script
          id="article-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema)
          }}
        />

        <BlogPost post={post} slug={slug} />
      </main>
    </EnglishWrapper>
  );
}

// Generate static params for known posts
export async function generateStaticParams() {
  return Object.keys(blogPostsData).map((slug) => ({
    slug,
  }));
}
