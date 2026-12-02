import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  Twitter,
} from "lucide-react";
import type { ReactNode } from "react";
import type { NewsPost } from "@/app/newsroom/newsroomData";

interface NewsroomPostProps {
  post: NewsPost;
  related: NewsPost[];
}

const typeStyles: Record<NewsPost["type"], string> = {
  "Press Release": "bg-blue-600 text-white",
  Product: "bg-violet-600 text-white",
  "Service Update": "bg-amber-500 text-white",
  Security: "bg-teal-600 text-white",
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index} className="font-semibold text-gray-900">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

function renderContent(content: string) {
  const lines = content.split("\n");
  const nodes: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      const text = line.slice(3);
      nodes.push(
        <h2
          key={`h2-${i}`}
          id={slugify(text)}
          className="mt-12 mb-4 scroll-mt-28 text-2xl font-bold text-gray-900"
        >
          {text}
        </h2>,
      );
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      nodes.push(
        <h3 key={`h3-${i}`} className="mt-8 mb-3 text-xl font-bold text-gray-900">
          {line.slice(4)}
        </h3>,
      );
      i++;
      continue;
    }

    if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        quoteLines.push(lines[i].replace(/^>\s*/, ""));
        i++;
      }
      nodes.push(
        <blockquote
          key={`quote-${i}`}
          className="my-8 rounded-r-xl border-l-4 border-blue-500 bg-blue-50/60 py-5 pl-6 pr-6 text-lg italic leading-relaxed text-gray-700"
        >
          {quoteLines.join(" ")}
        </blockquote>,
      );
      continue;
    }

    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      nodes.push(
        <ul key={`ul-${i}`} className="my-5 space-y-2 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-gray-700">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-600" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ""));
        i++;
      }
      nodes.push(
        <ol key={`ol-${i}`} className="my-5 list-decimal space-y-2 pl-6 text-gray-700">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    nodes.push(
      <p key={`p-${i}`} className="mb-5 leading-relaxed text-gray-700">
        {renderInline(line)}
      </p>,
    );
    i++;
  }

  return nodes;
}

export default function NewsroomPost({ post, related }: NewsroomPostProps) {
  const headings = post.content
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => {
      const text = line.slice(3);
      return { id: slugify(text), text };
    });

  const pageUrl = `https://space-sign.ai/newsroom/${post.slug}`;
  const shareText = encodeURIComponent(post.title);
  const shareUrl = encodeURIComponent(pageUrl);

  return (
    <div className="relative bg-white">
      {/* Header */}
      <section className="border-b border-blue-100 bg-gradient-to-b from-blue-50/70 to-white">
        <div className="container mx-auto max-w-5xl px-6 pb-10 pt-10 lg:pb-14 lg:pt-14">
          <Link
            href="/newsroom"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 transition-colors hover:text-blue-900"
          >
            <ArrowLeft className="h-4 w-4" />
            All news
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${typeStyles[post.type]}`}
            >
              {post.type}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              <time dateTime={post.dateISO}>{post.date}</time>
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
              <MapPin className="h-4 w-4" />
              {post.location}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-600">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Hero image */}
      <section className="border-b border-gray-100 bg-white">
        <div className="container mx-auto max-w-5xl px-6 py-8 lg:py-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-gray-100 bg-blue-50 shadow-sm">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              unoptimized
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-3 text-xs text-gray-500">{post.imageAlt}</p>
        </div>
      </section>

      {/* Body */}
      <section className="py-10 lg:py-14">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="lg:grid lg:grid-cols-[1fr_240px] lg:gap-12">
            <article className="max-w-none">{renderContent(post.content)}</article>

            <aside className="mt-12 lg:mt-0">
              <div className="sticky top-24 space-y-6">
                {headings.length > 0 && (
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-5">
                    <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-900">
                      On this page
                    </h4>
                    <nav className="space-y-2">
                      {headings.map((heading) => (
                        <a
                          key={heading.id}
                          href={`#${heading.id}`}
                          className="block text-sm text-gray-600 transition-colors hover:text-blue-700"
                        >
                          {heading.text}
                        </a>
                      ))}
                    </nav>
                  </div>
                )}

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-5">
                  <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-900">
                    Share
                  </h4>
                  <div className="flex gap-3">
                    <a
                      href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share on X"
                      className="rounded-lg border border-gray-200 bg-white p-2 transition-all hover:border-blue-300 hover:bg-blue-50"
                    >
                      <Twitter className="h-4 w-4 text-gray-600" />
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share on LinkedIn"
                      className="rounded-lg border border-gray-200 bg-white p-2 transition-all hover:border-blue-300 hover:bg-blue-50"
                    >
                      <Linkedin className="h-4 w-4 text-gray-600" />
                    </a>
                    <a
                      href={`mailto:?subject=${shareText}&body=${shareUrl}`}
                      aria-label="Share by email"
                      className="rounded-lg border border-gray-200 bg-white p-2 transition-all hover:border-blue-300 hover:bg-blue-50"
                    >
                      <Mail className="h-4 w-4 text-gray-600" />
                    </a>
                  </div>
                </div>

                <div
                  className="rounded-xl p-5 text-white"
                  style={{
                    backgroundColor: "#0a3d82",
                    backgroundImage:
                      "linear-gradient(135deg, #071f4d 0%, #0a3d82 100%)",
                  }}
                >
                  <Megaphone className="h-5 w-5 text-blue-200" />
                  <h4 className="mt-3 text-sm font-semibold">Media contact</h4>
                  <p className="mt-1 text-xs text-blue-100">
                    For interviews and press assets.
                  </p>
                  <a
                    href="mailto:press@space-sign.ai"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white underline-offset-4 hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    press@space-sign.ai
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16"
        style={{
          backgroundColor: "#0a3d82",
          backgroundImage:
            "linear-gradient(135deg, #071f4d 0%, #0a3d82 55%, #1d4ed8 100%)",
        }}
      >
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white">
            Experience the power of AI
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            Learn how SpaceSign can help your team analyse contracts, reduce risk,
            and collect signatures faster.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/request-a-demo"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-blue-700 shadow-lg transition-colors hover:bg-blue-50"
            >
              Book a demo
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-4 font-semibold text-white transition-colors hover:bg-white/10"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto max-w-5xl px-6">
            <h2 className="mb-8 text-2xl font-bold text-gray-900">
              More from the newsroom
            </h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/newsroom/${item.slug}`}
                  className="group rounded-xl border border-gray-200 p-5 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${typeStyles[item.type]}`}
                  >
                    {item.type}
                  </span>
                  <h3 className="mt-3 line-clamp-3 text-base font-semibold leading-snug text-gray-900 transition-colors group-hover:text-blue-700">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-gray-500">
                    <Calendar className="h-3 w-3" />
                    {item.date}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
