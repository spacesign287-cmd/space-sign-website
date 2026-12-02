import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock, Mail, Megaphone, Newspaper } from "lucide-react";
import { featuredNews, newsPosts, otherNews, type NewsPost } from "@/app/newsroom/newsroomData";

const typeStyles: Record<NewsPost["type"], string> = {
  "Press Release": "bg-blue-600 text-white",
  Product: "bg-violet-600 text-white",
  "Service Update": "bg-amber-500 text-white",
  Security: "bg-teal-600 text-white",
};

function TypeBadge({ type }: { type: NewsPost["type"] }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide shadow-sm ${typeStyles[type]}`}
    >
      {type}
    </span>
  );
}

export default function Newsroom() {
  return (
    <div className="relative bg-white">
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b border-blue-100"
        style={{
          backgroundColor: "#0a3d82",
          backgroundImage:
            "linear-gradient(135deg, #071f4d 0%, #0a3d82 55%, #1668e8 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
          aria-hidden="true"
        />
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-blue-400/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" aria-hidden="true" />

        <div className="container relative z-10 mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-blue-100 backdrop-blur-sm">
            <Megaphone className="h-4 w-4" />
            <span>Press Room</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Newsroom
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-blue-100">
            News, updates, and announcements from SpaceSign — product releases,
            partnerships, security certifications, and service advisories.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-blue-200">
            <span className="inline-flex items-center gap-2">
              <Newspaper className="h-4 w-4" />
              {newsPosts.length} announcements
            </span>
            <a
              href="mailto:press@space-sign.ai"
              className="inline-flex items-center gap-2 text-blue-100 underline-offset-4 hover:underline"
            >
              <Mail className="h-4 w-4" />
              press@space-sign.ai
            </a>
          </div>
        </div>
      </section>

      {/* Featured story */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <Link
            href={`/newsroom/${featuredNews.slug}`}
            className="group block overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-900/10"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#eaf3ff] lg:aspect-auto lg:min-h-[420px]">
                <Image
                  src={featuredNews.image}
                  alt={featuredNews.imageAlt}
                  fill
                  unoptimized
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-contain"
                />
                <div className="absolute left-5 top-5">
                  <TypeBadge type={featuredNews.type} />
                </div>
              </div>

              <div className="flex flex-col justify-center p-8 lg:p-12">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    <time dateTime={featuredNews.dateISO}>{featuredNews.date}</time>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {featuredNews.readTime}
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold leading-snug text-gray-900 transition-colors group-hover:text-blue-700 sm:text-3xl lg:text-4xl">
                  {featuredNews.title}
                </h2>

                <p className="mt-5 line-clamp-3 text-gray-600 leading-relaxed">
                  {featuredNews.excerpt}
                </p>

                <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors group-hover:bg-blue-700">
                  Read the announcement
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* More news */}
      <section className="pb-16 lg:pb-20">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Latest updates</h2>
              <p className="mt-1 text-gray-500">
                Product news, partnerships, and service information.
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {otherNews.map((item) => (
              <Link
                key={item.slug}
                href={`/newsroom/${item.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-50">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4">
                    <TypeBadge type={item.type} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Calendar className="h-3.5 w-3.5" />
                    <time dateTime={item.dateISO}>{item.date}</time>
                  </div>

                  <h3 className="mt-3 line-clamp-3 text-lg font-semibold leading-snug text-gray-900 transition-colors group-hover:text-blue-700">
                    {item.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 flex-1 text-sm text-gray-600 leading-relaxed">
                    {item.excerpt}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Media contact */}
      <section className="pb-20">
        <div className="container mx-auto max-w-7xl px-6">
          <div
            className="flex flex-col items-start justify-between gap-8 rounded-2xl px-8 py-12 lg:flex-row lg:items-center lg:px-12"
            style={{
              backgroundColor: "#0a3d82",
              backgroundImage:
                "linear-gradient(135deg, #071f4d 0%, #0a3d82 55%, #1d4ed8 100%)",
            }}
          >
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Media &amp; press inquiries
              </h2>
              <p className="mt-3 max-w-2xl text-blue-100">
                For interviews, brand assets, or press briefings, reach our
                communications team.
              </p>
            </div>

            <a
              href="mailto:press@space-sign.ai"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-lg transition-colors duration-300 hover:bg-blue-50"
            >
              <Mail className="h-4 w-4" />
              press@space-sign.ai
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
