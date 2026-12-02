import Link from "next/link";
import { Building2, Heart, Scale, BarChart3, Briefcase, ArrowRight, Quote } from "lucide-react";
import { caseStudiesData } from "@/app/case-studies/caseStudiesData";

const industryIcon: Record<string, React.ComponentType<{ className?: string }>> = {
  Construction: Building2,
  Healthcare: Heart,
  Legal: Scale,
  "Financial Services": BarChart3,
  "Real Estate": Building2,
};

function initials(name: string) {
  return name
    .split(/[\s,&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export default function Clients() {
  const clients = Object.entries(caseStudiesData).map(([slug, cs]) => ({
    slug,
    name: cs.client,
    industry: cs.industry,
    quote: cs.quote,
    author: cs.quoteAuthor,
    role: cs.quoteRole,
  }));

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 py-20 lg:py-28">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>
        <div className="container relative z-10 mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
              <Briefcase className="h-4 w-4" />
              <span>Clients &amp; Testimonials</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Clients &amp; testimonials
            </h1>
            <p className="text-lg sm:text-xl text-purple-200 max-w-3xl mx-auto">
              Testimonials from SpaceSign clients around the world. Read why
              industry leaders have chosen SpaceSign for their document signing
              and contract intelligence needs. Across industries and at every
              level of scale, you will find SpaceSign clients leveraging digital
              workflows to help lead their field.
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 bg-white">
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <p className="text-gray-600 leading-relaxed">
            We are proud to partner with organizations across construction,
            healthcare, legal, financial services, and real estate. The stories
            below highlight how teams use SpaceSign to cut approval cycles,
            strengthen compliance, and reclaim time for high-value work.
          </p>
        </div>
      </section>

      {/* Client grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clients.map((client) => {
              const Icon = industryIcon[client.industry] ?? Briefcase;
              return (
                <article
                  key={client.slug}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-md">
                      {initials(client.name)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-tight">
                        {client.name}
                      </h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-1">
                        <Icon className="h-4 w-4" />
                        {client.industry}
                      </p>
                    </div>
                  </div>

                  {client.quote && (
                    <div className="flex-1">
                      <Quote className="h-6 w-6 text-purple-300 mb-2" />
                      <blockquote className="text-gray-700 italic leading-relaxed mb-4">
                        {client.quote}
                      </blockquote>
                      {client.author && (
                        <p className="text-sm font-semibold text-gray-900">
                          {client.author}
                        </p>
                      )}
                      {client.role && (
                        <p className="text-xs text-gray-500">{client.role}</p>
                      )}
                    </div>
                  )}

                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <Link
                      href={`/case-studies/${client.slug}`}
                      className="text-purple-600 text-sm font-medium hover:text-purple-700 flex items-center gap-1"
                    >
                      Read case study <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Video testimonials
            </h2>
            <p className="text-gray-600 mt-2">
              Hear directly from our customers.
            </p>
          </div>
          <div className="flex justify-center">
            <a
              href="https://www.youtube.com/@spacesign0/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full max-w-md aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
            >
              <div className="text-center text-white">
                <div className="mx-auto mb-3 h-16 w-16 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                  <svg
                    className="h-8 w-8"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="font-semibold">Watch on YouTube</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900">
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to achieve similar results?
          </h2>
          <p className="text-lg text-purple-200 mb-8 max-w-2xl mx-auto">
            Join organizations using SpaceSign to automate document workflows,
            reduce review time, and achieve full compliance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/request-a-demo"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              Book a Demo <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/pricing"
              className="px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
