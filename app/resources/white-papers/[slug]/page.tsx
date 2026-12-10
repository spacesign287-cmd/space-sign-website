import Link from "next/link";
import EnglishWrapper from "@/components/EnglishWrapper";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { whitePapersData } from "../whitePapersData";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Network,
  ShieldCheck,
  Building2,
  GraduationCap,
  Workflow,
  Scale,
  TrendingUp,
  FileText,
  Bot,
  Clock,
  FileStack,
  Check,
  Download,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  network: Network,
  shield: ShieldCheck,
  building: Building2,
  graduation: GraduationCap,
  workflow: Workflow,
  scale: Scale,
  trending: TrendingUp,
  file: FileText,
  bot: Bot,
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const paper = whitePapersData.find((p) => p.slug === slug);

  if (!paper) {
    return { title: "White Paper Not Found | SpaceSign" };
  }

  return {
    title: `${paper.title} | SpaceSign`,
    description: paper.description,
    alternates: {
      canonical: `/resources/white-papers/${slug}`,
    },
    openGraph: {
      title: paper.title,
      description: paper.description,
      type: "article",
      url: `https://space-sign.ai/resources/white-papers/${slug}`,
      publishedTime: paper.date,
      authors: [paper.author],
    },
  };
}

export default async function WhitePaperPage({ params }: Props) {
  const { slug } = await params;
  const paper = whitePapersData.find((p) => p.slug === slug);

  if (!paper) {
    return (
      <EnglishWrapper>
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center px-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              White Paper Not Found
            </h1>
            <p className="text-gray-600 mb-8">
              The white paper you are looking for does not exist.
            </p>
            <Link
              href="/resources/white-papers"
              className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700"
            >
              Back to White Papers
            </Link>
          </div>
        </main>
      </EnglishWrapper>
    );
  }

  const Icon = iconMap[paper.icon] || FileText;
  const related = whitePapersData
    .filter((p) => p.slug !== paper.slug && p.category === paper.category)
    .slice(0, 3);
  const fallbackRelated = whitePapersData
    .filter((p) => p.slug !== paper.slug)
    .slice(0, 3);
  const relatedPapers = related.length > 0 ? related : fallbackRelated;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: paper.title,
    description: paper.description,
    author: { "@type": "Organization", name: paper.author },
    publisher: {
      "@type": "Organization",
      name: "SpaceSign",
      logo: {
        "@type": "ImageObject",
        url: "https://space-sign.ai/images/logo.jpg",
      },
    },
    datePublished: paper.date,
    mainEntityOfPage: `https://space-sign.ai/resources/white-papers/${paper.slug}`,
    articleSection: paper.category,
    numberOfPages: paper.pages,
  };

  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://space-sign.ai/" },
          { name: "Resources", url: "https://space-sign.ai/resources" },
          {
            name: "White papers",
            url: "https://space-sign.ai/resources/white-papers",
          },
          {
            name: paper.title,
            url: `https://space-sign.ai/resources/white-papers/${paper.slug}`,
          },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <main className="min-h-screen bg-white">
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-950 to-indigo-950 py-14 lg:py-20">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl" />
          </div>
          <div className="container relative z-10 mx-auto max-w-6xl px-6">
            <Link
              href="/resources/white-papers"
              className="inline-flex items-center gap-1 text-sm text-purple-200 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to White papers
            </Link>
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              <div className="flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm px-3 py-1 text-xs font-semibold uppercase tracking-wider text-purple-200 mb-5">
                  <FileStack className="h-3.5 w-3.5" />
                  {paper.category}
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
                  {paper.title}
                </h1>
                <p className="text-lg text-purple-200 max-w-2xl mb-6">
                  {paper.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-purple-200">
                  <span className="font-medium text-white">{paper.author}</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {paper.readingTime}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FileText className="h-4 w-4" />
                    {paper.pages} pages
                  </span>
                  <span>{paper.date}</span>
                </div>
              </div>
              <div className="w-full lg:w-72 shrink-0">
                <div
                  className={`relative aspect-[3/4] rounded-2xl bg-gradient-to-br ${paper.accent} p-6 shadow-2xl overflow-hidden`}
                >
                  <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/20" />
                  <div className="absolute -left-8 bottom-10 h-28 w-28 rounded-full bg-white/10 blur-xl" />
                  <div className="relative h-full flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
                        White paper
                      </span>
                      <Icon className="h-8 w-8 text-white/80" />
                    </div>
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-white/70 mb-2">
                        SpaceSign Research
                      </p>
                      <p className="text-white font-semibold leading-snug">
                        {paper.title}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="grid lg:grid-cols-[1fr_320px] gap-10">
              <article className="prose-custom">
                {paper.sections.map((section, index) => (
                  <div key={section.heading} className="mb-10 last:mb-0">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      {section.heading}
                    </h2>
                    {section.body.map((paragraph, i) => (
                      <p
                        key={`${index}-${i}`}
                        className="text-gray-700 leading-relaxed mb-4"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </article>

              <aside className="space-y-6">
                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-sm lg:sticky lg:top-24">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">
                    Key takeaways
                  </h2>
                  <ul className="space-y-3">
                    {paper.takeaways.map((takeaway) => (
                      <li key={takeaway} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="text-sm text-gray-700 leading-relaxed">
                          {takeaway}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/request-a-demo"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-700"
                  >
                    <Download className="h-4 w-4" />
                    Get the full paper
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {relatedPapers.length > 0 && (
          <section className="border-t border-gray-100 bg-gray-50 py-12 lg:py-16">
            <div className="container mx-auto max-w-6xl px-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Related white papers
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPapers.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/resources/white-papers/${item.slug}`}
                    className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                  >
                    <span className="self-start px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 mb-3">
                      {item.category}
                    </span>
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2 flex-1 mb-4">
                      {item.description}
                    </p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-purple-700">
                      More info
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </EnglishWrapper>
  );
}

export async function generateStaticParams() {
  return whitePapersData.map((paper) => ({ slug: paper.slug }));
}
