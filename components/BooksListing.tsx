import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { booksData } from "@/app/resources/books/booksData";

export default function BooksListing() {
  return (
    <div className="min-h-screen bg-white">
      <section className="border-b border-gray-200 bg-gray-50">
        <div className="container mx-auto max-w-5xl px-6 py-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700 mb-4">
            Resources / Books
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Books
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Practical textbooks, tutorials, and reference material for learning
            e-signature workflows, agreement automation, and SpaceSign.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="space-y-12">
            {booksData.map((book) => (
              <article
                key={book.id}
                className="flex flex-col md:flex-row gap-8 items-start"
              >
                <Link
                  href={`/resources/books/${book.slug}`}
                  className="shrink-0"
                >
                  <img
                    src={book.image}
                    alt={book.title}
                    loading="lazy"
                    className="w-40 h-56 object-cover rounded-lg shadow-md border border-gray-200"
                  />
                </Link>
                <div className="flex-1">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-1">
                    <Link
                      href={`/resources/books/${book.slug}`}
                      className="hover:text-purple-700 transition-colors"
                    >
                      {book.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-gray-500 mb-4">{book.author}</p>
                  <hr className="border-gray-200 mb-4" />
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {book.description}
                  </p>
                  <Link
                    href={`/resources/books/${book.slug}`}
                    className="inline-flex items-center gap-1 text-purple-700 font-medium hover:text-purple-900 transition-colors"
                  >
                    More info
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
