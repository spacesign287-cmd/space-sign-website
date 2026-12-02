import NewsroomPost from "@/components/NewsroomPost";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import EnglishWrapper from "@/components/EnglishWrapper";
import Link from "next/link";
import type { Metadata } from "next";
import { getNewsPost, newsPosts } from "../newsroomData";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsPost(slug);

  if (!post) {
    return {
      title: "Announcement Not Found | SpaceSign",
    };
  }

  return {
    title: `${post.title} | SpaceSign Newsroom`,
    description: post.excerpt,
    keywords: [
      post.type,
      "SpaceSign news",
      "SpaceSign press release",
      "AI contract analysis",
      "electronic signature",
      "agreement automation",
    ],
    alternates: {
      canonical: `/newsroom/${slug}`,
      languages: {
        en: `https://space-sign.ai/newsroom/${slug}`,
        "x-default": `https://space-sign.ai/newsroom/${slug}`,
      },
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.dateISO,
      url: `https://space-sign.ai/newsroom/${slug}`,
      images: [
        {
          url: post.image,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function NewsroomArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getNewsPost(slug);

  if (!post) {
    return (
      <EnglishWrapper>
        <main className="flex min-h-screen items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-gray-900">
              Announcement Not Found
            </h1>
            <p className="mb-8 text-gray-600">
              The announcement you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link
              href="/newsroom"
              className="rounded-full bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
            >
              Back to Newsroom
            </Link>
          </div>
        </main>
      </EnglishWrapper>
    );
  }

  const related = newsPosts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const imageUrl = post.image.startsWith("http")
    ? post.image
    : `https://space-sign.ai${post.image}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `https://space-sign.ai/newsroom/${slug}#article`,
    headline: post.title,
    description: post.excerpt,
    image: [imageUrl],
    datePublished: post.dateISO,
    dateModified: post.dateISO,
    articleSection: post.type,
    inLanguage: "en",
    author: {
      "@type": "Organization",
      "@id": "https://space-sign.ai/#organization",
      name: "SpaceSign",
      url: "https://space-sign.ai",
    },
    publisher: {
      "@id": "https://space-sign.ai/#organization",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://space-sign.ai/newsroom/${slug}`,
    },
    isPartOf: {
      "@id": "https://space-sign.ai/#website",
    },
  };

  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <BreadcrumbSchema
          items={[
            { name: "Home", url: "https://space-sign.ai/" },
            { name: "Newsroom", url: "https://space-sign.ai/newsroom" },
            {
              name: post.title,
              url: `https://space-sign.ai/newsroom/${slug}`,
            },
          ]}
        />

        <script
          id="newsroom-article-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />

        <NewsroomPost post={post} related={related} />
      </main>
    </EnglishWrapper>
  );
}

export async function generateStaticParams() {
  return newsPosts.map((post) => ({
    slug: post.slug,
  }));
}
