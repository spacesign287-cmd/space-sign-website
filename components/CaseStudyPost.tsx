'use client';

import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Tag, Share2, Twitter, Linkedin, Link2, ArrowRight, Building2, BarChart3, CheckCircle2 } from 'lucide-react';
import { JSX, useState } from 'react';

interface CaseStudyPostProps {
  post: {
    title: string;
    description: string;
    content: string;
    author: string;
    authorRole: string;
    date: string;
    datePublishedISO?: string;
    lastModified?: string;
    lastModifiedISO?: string;
    readTime: string;
    category: string;
    tags: string[];
    image?: string;
    client: string;
    industry: string;
    projectType?: string;
    location?: string;
    workPerformed?: string;
    deliverables?: string[];
    challenge: string;
    solution: string;
    results: { metric: string; value: string; description: string }[];
  };
  slug: string;
}

export default function CaseStudyPost({ post, slug }: CaseStudyPostProps) {
  const [copied, setCopied] = useState(false);

  // ISO dates matching the Article schema in app/case-studies/[slug]/page.tsx.
  const toISODate = (input: string | undefined, fallback: string): string => {
    if (!input) return fallback;
    if (/^\d{4}-\d{2}-\d{2}/.test(input)) return input.slice(0, 10);
    const d = new Date(input);
    if (!Number.isNaN(d.getTime())) return d.toISOString().slice(0, 10);
    return fallback;
  };
  const datePublishedISO = post.datePublishedISO || toISODate(post.date, '2026-01-01');
  const dateModifiedISO = post.lastModifiedISO || (post.lastModified ? toISODate(post.lastModified, datePublishedISO) : datePublishedISO);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = (platform: 'twitter' | 'linkedin') => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(post.title);

    if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${title}&url=${url}`, '_blank');
    } else {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
    }
  };

  const renderContent = (content: string) => {
    const elements: JSX.Element[] = [];
    const lines = content.split('\n');
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Skip empty lines
      if (!line.trim()) {
        i++;
        continue;
      }

      // Blockquote / Key Takeaways
      if (line.startsWith('>')) {
        let quoteLines: string[] = [];
        while (i < lines.length && lines[i].startsWith('>')) {
          quoteLines.push(lines[i].replace(/^>\s*/, ''));
          i++;
        }
        const quoteContent = quoteLines.join('\n');
        const takeaways = quoteContent.split('\n').filter(l => l.startsWith('- '));

        if (takeaways.length > 0) {
          elements.push(
            <div key={`takeaway-${i}`} className="bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500 rounded-r-xl p-6 my-8 not-prose">
              {quoteContent.split('\n').filter(l => l.startsWith('###')).map((heading, idx) => (
                <h3 key={idx} className="text-lg font-bold text-gray-900 mb-4">
                  {heading.replace(/^###\s*/, '')}
                </h3>
              ))}
              <ul className="space-y-3">
                {takeaways.map((t, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{t.replace(/^-\s*/, '')}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        } else {
          elements.push(
            <blockquote key={`quote-${i}`} className="border-l-4 border-purple-500 pl-6 my-8 italic text-gray-700 bg-purple-50/50 py-4 pr-6 rounded-r-xl not-prose">
              {quoteContent}
            </blockquote>
          );
        }
        continue;
      }

      // Headers
      if (line.startsWith('## ')) {
        elements.push(
          <h2 key={`h2-${i}`} className="text-2xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-24" id={line.slice(3).toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
            {line.slice(3)}
          </h2>
        );
        i++;
        continue;
      }

      if (line.startsWith('### ')) {
        elements.push(
          <h3 key={`h3-${i}`} className="text-xl font-bold text-gray-900 mt-8 mb-3">
            {line.slice(4)}
          </h3>
        );
        i++;
        continue;
      }

      // Bold text lines
      if (line.startsWith('- **')) {
        const match = line.match(/^- \*\*(.+?)\*\*\s*[—–-]\s*(.+)$/);
        if (match) {
          elements.push(
            <li key={`li-${i}`} className="flex items-start gap-2 mb-2 text-gray-700">
              <span className="font-bold text-gray-900">{match[1]}</span>
              <span className="text-gray-500 mx-1">—</span>
              <span>{match[2]}</span>
            </li>
          );
          i++;
          continue;
        }
      }

      // Numbered list items
      const numMatch = line.match(/^\d+\.\s+\*\*(.+?)\*\*[—–-]\s*(.+)$/);
      if (numMatch) {
        elements.push(
          <li key={`oli-${i}`} className="flex items-start gap-3 mb-3 text-gray-700">
            <span className="font-bold text-gray-900">{numMatch[1]}</span>
            <span className="text-gray-500 mx-1">—</span>
            <span>{numMatch[2]}</span>
          </li>
        );
        i++;
        continue;
      }

      // Regular list items
      if (line.startsWith('- ')) {
        elements.push(
          <li key={`li-${i}`} className="ml-4 mb-2 text-gray-700 list-disc">
            {renderInlineFormatting(line.slice(2))}
          </li>
        );
        i++;
        continue;
      }

      // Regular paragraphs
      elements.push(
        <p key={`p-${i}`} className="mb-4 text-gray-700 leading-relaxed">
          {renderInlineFormatting(line)}
        </p>
      );
      i++;
    }

    return elements;
  };

  const renderInlineFormatting = (text: string): JSX.Element | string => {
    // Bold text
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return (
      <>
        {parts.map((part, idx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={idx} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>;
          }
          // Handle inline code
          const codeParts = part.split(/(`[^`]+`)/g);
          return codeParts.map((codePart, codeIdx) => {
            if (codePart.startsWith('`') && codePart.endsWith('`')) {
              return <code key={`${idx}-${codeIdx}`} className="bg-gray-100 px-1.5 py-0.5 rounded text-sm text-purple-600 font-mono">{codePart.slice(1, -1)}</code>;
            }
            return <span key={`${idx}-${codeIdx}`}>{codePart}</span>;
          });
        })}
      </>
    );
  };

  // Build table of contents from content
  const headings = post.content.split('\n').filter(l => l.startsWith('## ')).map(l => ({
    id: l.slice(3).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    text: l.slice(3),
  }));

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 py-16 lg:py-24">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="container relative z-10 mx-auto max-w-4xl px-6">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-purple-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            All Case Studies
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-purple-200">
              {post.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-purple-200">
              {post.industry}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-lg text-purple-200 mb-8 max-w-3xl">
            {post.description}
          </p>

          <div className="flex flex-wrap items-center gap-6 text-sm text-purple-300">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              <span className="font-medium text-white">{post.client}</span>
            </div>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <time dateTime={datePublishedISO}>{post.date}</time>
              {post.lastModified && (
                <span className="ml-2 text-purple-200/80">
                  (updated <time dateTime={dateModifiedISO}>{post.lastModified}</time>)
                </span>
              )}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Key Results Bar — values below are rendered verbatim from post.results,
          so no metric exists in JSON-LD that isn't visible on the page. */}
      <section className="bg-white border-b border-gray-200 py-8">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {post.results.slice(0, 6).map((result) => (
              <div key={result.metric} className="text-center">
                <p className="text-2xl font-bold text-purple-600">{result.value}</p>
                <p className="text-sm text-gray-500 mt-1">{result.metric}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-6 text-center max-w-2xl mx-auto">
            Client-reported outcomes from the engagement described below. Figures reflect the client&apos;s internal measurement at time of publication and have not been independently audited.
          </p>
        </div>
      </section>

      {/* Project evidence facts — structured Challenge / Solution / Work / Deliverables */}
      <section className="bg-gray-50 border-b border-gray-200 py-8">
        <div className="container mx-auto max-w-4xl px-6">
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div>
              <dt className="font-semibold text-gray-900">Client</dt>
              <dd className="text-gray-700 mt-1">{post.client}</dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-900">Project type</dt>
              <dd className="text-gray-700 mt-1">{post.projectType || post.industry}</dd>
            </div>
            {post.location && (
              <div>
                <dt className="font-semibold text-gray-900">Location</dt>
                <dd className="text-gray-700 mt-1">{post.location}</dd>
              </div>
            )}
            <div>
              <dt className="font-semibold text-gray-900">Published</dt>
              <dd className="text-gray-700 mt-1">
                <time dateTime={datePublishedISO}>{post.date}</time>
                {post.lastModified ? (
                  <>
                    {' '}(updated <time dateTime={dateModifiedISO}>{post.lastModified}</time>)
                  </>
                ) : null}
              </dd>
            </div>
          </dl>
          {(post.workPerformed || (post.deliverables && post.deliverables.length > 0)) && (
            <div className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              {post.workPerformed && (
                <div>
                  <dt className="font-semibold text-gray-900">Work performed</dt>
                  <dd className="text-gray-700 mt-1 leading-relaxed">{post.workPerformed}</dd>
                </div>
              )}
              {post.deliverables && post.deliverables.length > 0 && (
                <div>
                  <dt className="font-semibold text-gray-900">Deliverables</dt>
                  <dd className="mt-1">
                    <ul className="list-disc ml-4 space-y-1 text-gray-700">
                      {post.deliverables.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
            </div>
          )}
          <div className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div>
              <dt className="font-semibold text-gray-900">Challenge</dt>
              <dd className="text-gray-700 mt-1 leading-relaxed line-clamp-none">{post.challenge.slice(0, 320)}{post.challenge.length > 320 ? '…' : ''}</dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-900">Solution</dt>
              <dd className="text-gray-700 mt-1 leading-relaxed">{post.solution.slice(0, 320)}{post.solution.length > 320 ? '…' : ''}</dd>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="lg:grid lg:grid-cols-[1fr_220px] lg:gap-12">
            {/* Main Content */}
            <article className="prose prose-lg prose-purple max-w-none">
              {renderContent(post.content)}
            </article>

            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-8">
                {/* Table of Contents */}
                {headings.length > 0 && (
                  <div className="bg-gray-50 rounded-xl p-5">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
                      On this page
                    </h4>
                    <nav className="space-y-2">
                      {headings.map((heading) => (
                        <a
                          key={heading.id}
                          href={`#${heading.id}`}
                          className="block text-sm text-gray-600 hover:text-purple-600 transition-colors py-1"
                        >
                          {heading.text}
                        </a>
                      ))}
                    </nav>
                  </div>
                )}

                {/* Share */}
                <div className="bg-gray-50 rounded-xl p-5">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
                    Share this case study
                  </h4>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleShare('twitter')}
                      className="p-2 rounded-lg bg-white border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all cursor-pointer"
                      aria-label="Share on Twitter"
                    >
                      <Twitter className="h-4 w-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleShare('linkedin')}
                      className="p-2 rounded-lg bg-white border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all cursor-pointer"
                      aria-label="Share on LinkedIn"
                    >
                      <Linkedin className="h-4 w-4 text-gray-600" />
                    </button>
                    <button
                      onClick={handleCopyLink}
                      className="p-2 rounded-lg bg-white border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all cursor-pointer"
                      aria-label="Copy link"
                    >
                      <Link2 className="h-4 w-4 text-gray-600" />
                    </button>
                  </div>
                  {copied && (
                    <p className="text-xs text-green-600 mt-2">Link copied!</p>
                  )}
                </div>

                {/* Tags */}
                <div className="bg-gray-50 rounded-xl p-5">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
                    Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-gray-200 text-gray-600 text-xs"
                      >
                        <Tag className="h-3 w-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900">
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Achieve Similar Results for Your Organization
          </h2>
          <p className="text-lg text-purple-200 mb-8 max-w-2xl mx-auto">
            See how SpaceSign can help your team automate document workflows,
            reduce review time, and achieve full compliance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/request-a-demo"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              Book a Demo
              <ArrowRight className="h-5 w-5" />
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

      {/* Author */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{post.author}</p>
                <p className="text-sm text-gray-500">{post.authorRole}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
