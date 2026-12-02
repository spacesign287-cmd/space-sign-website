import Link from 'next/link';
import { ArrowRight, BookMarked, Clock, LifeBuoy, Sparkles } from 'lucide-react';
import HelpIcon from '@/components/help/HelpIcon';
import HelpSearch from '@/components/help/HelpSearch';
import { accentStyles, asAccent } from '@/components/help/help-theme';
import {
  getArticle,
  getAllHelpArticles,
  helpCollections,
  helpCollectionOrder,
  helpResourceLinks,
  popularArticles,
} from '@/data/help-center';

export default function HelpHub() {
  const searchItems = getAllHelpArticles();
  const popular = popularArticles
    .map((entry) => {
      const article = getArticle(entry.collection, entry.slug);
      if (!article) return null;
      return {
        ...article,
        collection: helpCollections[entry.collection],
        href: `/help/${entry.collection}/${entry.slug}`,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2c3e5f] via-[#4a3d6f] to-[#6b4c7f]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
        <div className="container relative mx-auto max-w-5xl px-4 pb-20 pt-32 text-center sm:px-6 md:pb-24 md:pt-40">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white/80 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            SpaceSign Help Center
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl">
            How can we help you?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            Documentation, tutorials, and guides for AI contract analysis, electronic
            signatures, and secure agreement workflows.
          </p>
          <div className="mx-auto mt-8 max-w-2xl">
            <HelpSearch items={searchItems} />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60">
            <Link href="/help/docs" className="inline-flex items-center gap-1.5 hover:text-white">
              <BookMarked className="h-4 w-4" /> {searchItems.length} articles
            </Link>
            <Link href="/faq" className="inline-flex items-center gap-1.5 hover:text-white">
              <Clock className="h-4 w-4" /> FAQ
            </Link>
            <Link
              href="/resources/support"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <LifeBuoy className="h-4 w-4" /> Contact support
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
                Browse the help center
              </h2>
              <p className="mt-2 text-gray-600">
                Start with the section that matches what you are trying to do.
              </p>
            </div>
            <Link
              href="/help/docs"
              className="inline-flex items-center gap-1 text-sm font-semibold text-purple-700 hover:underline"
            >
              View all docs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {helpCollectionOrder.map((key) => {
              const collection = helpCollections[key];
              const accent = accentStyles[asAccent(collection.accent)];
              return (
                <Link
                  key={key}
                  href={`/help/${key}`}
                  className={`group flex items-start gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${accent.hoverBorder}`}
                >
                  <span
                    className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl ${accent.iconWrap}`}
                  >
                    <HelpIcon name={collection.icon} className="h-7 w-7" />
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span
                        className={`text-lg font-bold text-gray-900 ${accent.hoverText}`}
                      >
                        {collection.title}
                      </span>
                      <ArrowRight className="h-4 w-4 text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-gray-500" />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-gray-600">
                      {collection.description}
                    </span>
                    <span className={`mt-3 block text-xs font-semibold ${accent.label}`}>
                      {collection.articles.length} articles
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-white/70 px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Popular articles</h2>
          <p className="mt-2 text-gray-600">The pages people open most often.</p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((entry) => {
              const accent = accentStyles[asAccent(entry.collection.accent)];
              return (
                <Link
                  key={entry.href}
                  href={entry.href}
                  className={`group rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md ${accent.hoverBorder}`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${accent.softBg} ${accent.label}`}
                  >
                    <HelpIcon name={entry.collection.icon} className="h-3.5 w-3.5" />
                    {entry.collection.shortTitle}
                  </span>
                  <span
                    className={`mt-3 block font-semibold text-gray-900 ${accent.hoverText}`}
                  >
                    {entry.title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-gray-600">
                    {entry.description}
                  </span>
                  <span className="mt-3 block text-xs text-gray-400">{entry.readTime}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">More ways to get help</h2>
          <p className="mt-2 text-gray-600">
            Beyond the documentation, these pages answer common questions and provide hands-on
            resources.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {helpResourceLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-purple-200 hover:shadow-md"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-600 group-hover:bg-purple-50 group-hover:text-purple-700">
                  <HelpIcon name={link.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold text-gray-900 group-hover:text-purple-700">
                    {link.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-gray-600">
                    {link.description}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6">
        <div className="container mx-auto max-w-5xl rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 to-blue-50 p-8 text-center sm:p-10">
          <LifeBuoy className="mx-auto h-8 w-8 text-purple-600" />
          <h2 className="mt-3 text-2xl font-bold text-gray-900">Still need help?</h2>
          <p className="mx-auto mt-2 max-w-xl text-gray-600">
            Our support team can answer account, billing, and technical questions. Priority
            support is available on paid plans.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="mailto:support@spaceaiapp.com"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg"
            >
              Email support <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/resources/support"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-900 hover:bg-gray-50"
            >
              Visit support center
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
