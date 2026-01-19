// import BlogPost from "@/components/BlogPost";
import BlogPost from '@/components/BlogPost';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';
import { blogPostsData } from '../blogData';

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
    title: `${post.title} | Space Sign Blog`,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${slug}`,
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
            <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
            <a href="/blog" className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700">
              Back to Blog
            </a>
          </div>
        </main>
      </EnglishWrapper>
    );
  }

  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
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
