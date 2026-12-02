import Link from 'next/link';
import { ArrowRight, ChevronRight, LifeBuoy } from 'lucide-react';
import HelpIcon from '@/components/help/HelpIcon';
import HelpSearch from '@/components/help/HelpSearch';
import { accentStyles, asAccent } from '@/components/help/help-theme';
import {
  helpCollections,
  helpCollectionOrder,
  type HelpCollection,
  type HelpSearchItem,
} from '@/data/help-center';

export default function CollectionIndex({ collection }: { collection: HelpCollection }) {
  const accent = accentStyles[asAccent(collection.accent)];
  const searchItems: HelpSearchItem[] = collection.articles.map((article) => ({
    title: article.title,
    description: article.description,
    href: `/help/${collection.key}/${article.slug}`,
    collection: collection.title,
    collectionKey: collection.key,
    keywords: article.keywords,
  }));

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
        <div className="container relative mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 md:pt-36">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/60">
            <Link href="/help" className="hover:text-white">
              Help Center
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white/90">{collection.title}</span>
          </nav>
          <div className="mt-6 flex items-start gap-4">
            <span
              className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20`}
            >
              <HelpIcon name={collection.icon} className="h-7 w-7" />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold leading-tight text-white md:text-4xl">
                {collection.title}
              </h1>
              <p className="mt-2 max-w-2xl text-white/70">{collection.description}</p>
            </div>
          </div>
          <div className="mt-8 max-w-xl">
            <HelpSearch items={searchItems} placeholder={`Search ${collection.title.toLowerCase()}...`} />
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6">
        <div className="container mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_260px]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
              {collection.articles.length} articles
            </p>
            <div className="space-y-3">
              {collection.articles.map((article, index) => (
                <Link
                  key={article.slug}
                  href={`/help/${collection.key}/${article.slug}`}
                  className={`group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md ${accent.hoverBorder}`}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-sm font-bold ${accent.softBg} ${accent.label}`}
                  >
                    {index + 1}
                  </span>
                  <span className="flex-1">
                    <span
                      className={`block font-semibold text-gray-900 ${accent.hoverText}`}
                    >
                      {article.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-gray-600">
                      {article.description}
                    </span>
                    <span className="mt-2 block text-xs text-gray-400">{article.readTime}</span>
                  </span>
                  <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-gray-500" />
                </Link>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                Help sections
              </h2>
              <div className="mt-3 space-y-1">
                {helpCollectionOrder.map((key) => {
                  const item = helpCollections[key];
                  const isActive = key === collection.key;
                  return (
                    <Link
                      key={key}
                      href={`/help/${key}`}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition ${
                        isActive
                          ? 'bg-purple-50 font-semibold text-purple-700'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <HelpIcon name={item.icon} className="h-4 w-4" />
                        {item.shortTitle}
                      </span>
                      <span className="text-xs text-gray-400">{item.articles.length}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-purple-100 bg-purple-50 p-5">
              <LifeBuoy className="h-6 w-6 text-purple-700" />
              <p className="mt-2 font-semibold text-gray-900">Need more help?</p>
              <p className="mt-1 text-sm text-gray-600">
                Contact support for account, billing, and technical questions.
              </p>
              <Link
                href="/resources/support"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-purple-700 hover:underline"
              >
                Go to support <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
