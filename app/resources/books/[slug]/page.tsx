import Link from "next/link";
import Image from "next/image";
import EnglishWrapper from "@/components/EnglishWrapper";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { booksData } from "../booksData";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = booksData.find((b) => b.slug === slug);

  if (!book) {
    return { title: "Book Not Found | SpaceSign" };
  }

  return {
    title: `${book.title} | SpaceSign`,
    description: book.description,
    alternates: {
      canonical: `/resources/books/${slug}`,
    },
    openGraph: {
      title: book.title,
      description: book.description,
      type: "book",
      url: `https://space-sign.ai/resources/books/${slug}`,
    },
  };
}

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const book = booksData.find((b) => b.slug === slug);

  if (!book) {
    return (
      <EnglishWrapper>
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Book Not Found
            </h1>
            <p className="text-gray-600 mb-8">
              The book you are looking for does not exist.
            </p>
            <Link
              href="/resources/books"
              className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700"
            >
              Back to Books
            </Link>
          </div>
        </main>
      </EnglishWrapper>
    );
  }

  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://space-sign.ai/" },
          { name: "Resources", url: "https://space-sign.ai/resources" },
          { name: "Books", url: "https://space-sign.ai/resources/books" },
          {
            name: book.title,
            url: `https://space-sign.ai/resources/books/${slug}`,
          },
        ]}
      />
      <main className="min-h-screen bg-white">
        <section className="container mx-auto max-w-5xl px-6 py-12">
          <Link
            href="/resources/books"
            className="text-sm text-purple-700 hover:text-purple-900 mb-6 inline-flex items-center gap-1"
          >
            Back to Books
          </Link>
          <div className="flex flex-col md:flex-row gap-8 mt-4">
            <div className="shrink-0">
              <Image
                src={book.image}
                alt={book.title}
                width={200}
                height={280}
                className="rounded-lg shadow-md border border-gray-200 object-cover"
              />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                {book.title}
              </h1>
              <p className="text-gray-500 mb-6">{book.author}</p>
              <p className="text-gray-700 leading-relaxed">{book.description}</p>
            </div>
          </div>
        </section>
      </main>
    </EnglishWrapper>
  );
}

export async function generateStaticParams() {
  return booksData.map((book) => ({ slug: book.slug }));
}
