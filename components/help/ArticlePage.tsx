import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Info, LifeBuoy } from 'lucide-react';
import HelpIcon from '@/components/help/HelpIcon';
import { accentStyles, asAccent } from '@/components/help/help-theme';
import {
  helpCollections,
  helpCollectionOrder,
  type HelpArticle,
  type HelpCollection,
} from '@/data/help-center';

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export default function ArticlePage({
  collection,
  article,
  previous,
  next,
}: {
  collection: HelpCollection;
  article: HelpArticle;
  previous?: HelpArticle;
  next?: HelpArticle;
}) {
  const accent = accentStyles[asAccent(collection.accent)];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2c3e5f] via-[#4a3d6f] to-[#6b4c7f]">
        <div className="container relative mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 md:pt-36">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
            <Link href="/help" className="hover:text-white">
              Help Center
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={`/help/${collection.key}`} className="hover:text-white">
              {collection.title}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white/90">{article.title}</span>
          </nav>
          <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white/60">
            <HelpIcon name={collection.icon} className="h-4 w-4" />
            {collection.title}
            <span className="text-white/30">|</span>
            <span className="normal-case tracking-normal">{article.readTime}</span>
          </div>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight text-white md:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 max-w-2xl text-white/70">{article.description}</p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6">
        <div className="container mx-auto grid max-w-6xl gap-10 lg:grid-cols-[260px_1fr]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                In this section
              </h2>
              <div className="mt-3 space-y-1">
                {collection.articles.map((item) => {
                  const isActive = item.slug === article.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/help/${collection.key}/${item.slug}`}
                      className={`block rounded-lg px-3 py-2 text-sm transition ${
                        isActive
                          ? 'bg-purple-50 font-semibold text-purple-700'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      {item.title}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                Other sections
              </h2>
              <div className="mt-3 space-y-1">
                {helpCollectionOrder
                  .filter((key) => key !== collection.key)
                  .map((key) => {
                    const item = helpCollections[key];
                    return (
                      <Link
                        key={key}
                        href={`/help/${key}`}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                      >
                        <HelpIcon name={item.icon} className="h-4 w-4" />
                        {item.shortTitle}
                      </Link>
                    );
                  })}
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-8 flex items-center justify-between gap-4 rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-500">
              <span>Updated {article.updated}</span>
              <span className={`font-semibold ${accent.label}`}>{article.readTime}</span>
            </div>

            <article className="space-y-10">
              {article.sections.map((section, index) => (
                <div key={section.heading} id={slugify(section.heading)} className="scroll-mt-28">
                  <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
                    {section.heading}
                  </h2>
                  {section.body?.map((paragraph) => (
                    <p key={paragraph} className="mt-3 leading-relaxed text-gray-600">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-4 space-y-2">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-gray-600">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 flex-shrink-0 ${accent.label}`}
                          />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.steps && (
                    <ol className="mt-4 space-y-3">
                      {section.steps.map((step, stepIndex) => (
                        <li key={step} className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${accent.softBg} ${accent.label}`}
                          >
                            {stepIndex + 1}
                          </span>
                          <span className="leading-relaxed text-gray-600">{step}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                  {section.note && (
                    <div className="mt-4 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
                      <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-600" />
                      <p className="text-sm leading-relaxed text-amber-900">{section.note}</p>
                    </div>
                  )}
                  {index === article.sections.length - 1 && null}
                </div>
              ))}
            </article>

            <div className="mt-12 grid gap-3 border-t border-gray-100 pt-8 sm:grid-cols-2">
              {previous ? (
                <Link
                  href={`/help/${collection.key}/${previous.slug}`}
                  className="group flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:border-purple-200 hover:shadow-md"
                >
                  <ArrowLeft className="mt-0.5 h-4 w-4 flex-shrink-0 text-gray-400 group-hover:text-purple-600" />
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wide text-gray-400">
                      Previous
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-gray-900 group-hover:text-purple-700">
                      {previous.title}
                    </span>
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/help/${collection.key}/${next.slug}`}
                  className="group flex items-start justify-end gap-3 rounded-xl border border-gray-100 bg-white p-4 text-right shadow-sm transition hover:border-purple-200 hover:shadow-md"
                >
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wide text-gray-400">
                      Next
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-gray-900 group-hover:text-purple-700">
                      {next.title}
                    </span>
                  </span>
                  <ArrowRight className="mt-0.5 h-4 w-4 flex-shrink-0 text-gray-400 group-hover:text-purple-600" />
                </Link>
              ) : (
                <span />
              )}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-purple-100 bg-purple-50 p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <LifeBuoy className="mt-0.5 h-6 w-6 flex-shrink-0 text-purple-700" />
                <div>
                  <p className="font-semibold text-gray-900">Was this article helpful?</p>
                  <p className="mt-1 text-sm text-gray-600">
                    Tell our team what is missing so we can improve this page.
                  </p>
                </div>
              </div>
              <a
                href="mailto:support@spaceaiapp.com?subject=Help%20center%20feedback"
                className="inline-flex flex-shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow"
              >
                Send feedback <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
