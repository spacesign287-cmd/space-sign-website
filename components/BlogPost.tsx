'use client';

import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Tag, Share2, Twitter, Linkedin, Link2, ArrowRight, BookOpen, User, RefreshCw, Camera, Users, MessageSquare, Rocket, Scale, Globe, FileText } from 'lucide-react';
import { JSX, useState } from 'react';
import BlogTOC from './BlogTOC';
import ReadNext from './ReadNext';
import CodeBlock from './CodeBlock';

interface BlogPostProps {
  post: {
    title: string;
    description: string;
    content: string;
    author: string;
    authorRole: string;
    date: string;
    lastModified?: string;
    readTime: string;
    category: string;
    tags: string[];
    image?: string;
  };
  slug: string;
}

export default function BlogPost({ post, slug }: BlogPostProps) {
  const [copied, setCopied] = useState(false);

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

  // Enhanced markdown rendering with code block support
  const renderContent = (content: string) => {
    const elements: JSX.Element[] = [];
    const lines = content.split('\n');
    let i = 0;
    let inCodeBlock = false;
    let codeLines: string[] = [];
    let codeLanguage = '';

    while (i < lines.length) {
      const line = lines[i];

      // Code block start
      if (line.startsWith('```')) {
        if (!inCodeBlock) {
          // Starting code block
          inCodeBlock = true;
          codeLanguage = line.slice(3).trim() || 'text';
          codeLines = [];
        } else {
          // Ending code block
          inCodeBlock = false;
          elements.push(
            <CodeBlock
              key={`code-${i}`}
              code={codeLines.join('\n')}
              language={codeLanguage}
            />
          );
          codeLines = [];
          codeLanguage = '';
        }
        i++;
        continue;
      }

      // Inside code block
      if (inCodeBlock) {
        codeLines.push(line);
        i++;
        continue;
      }

      // Definition block
      if (line.startsWith(':::definition')) {
        let defLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].startsWith(':::')) {
          if (lines[i].trim()) defLines.push(lines[i].trim());
          i++;
        }
        const defText = defLines.join(' ');
        elements.push(
          <div key={`def-${i}`} className="bg-blue-50 border-l-4 border-blue-500 rounded-r-xl p-6 my-8 not-prose">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wide mb-3">Definition</span>
            <p className="text-gray-800 leading-relaxed text-base">{processInlineFormatting(defText)}</p>
          </div>
        );
        i++;
        continue;
      }

      // Stat block
      if (line.startsWith(':::stat')) {
        let statLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].startsWith(':::')) {
          if (lines[i].trim()) statLines.push(lines[i].trim());
          i++;
        }
        const statText = statLines.join(' ');
        const statMatch = statText.match(/^"([^"]+)"\s*([—–-]|—)\s*(.+)$/);
        elements.push(
          <div key={`stat-${i}`} className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6 my-8 not-prose">
            <p className="text-2xl font-bold text-green-700 mb-1">
              {statMatch ? statMatch[1] : statText}
            </p>
            {statMatch && (
              <p className="text-sm text-gray-500 font-medium">— {processInlineFormatting(statMatch[3])}</p>
            )}
          </div>
        );
        i++;
        continue;
      }

      // Tip block
      if (line.startsWith(':::tip')) {
        let tipLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].startsWith(':::')) {
          if (lines[i].trim()) tipLines.push(lines[i].trim());
          i++;
        }
        const tipText = tipLines.join(' ');
        elements.push(
          <div key={`tip-${i}`} className="bg-amber-50 border-l-4 border-amber-400 rounded-r-xl p-6 my-8 not-prose">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wide mb-3">Tip</span>
            <p className="text-gray-800 leading-relaxed text-base">{processInlineFormatting(tipText)}</p>
          </div>
        );
        i++;
        continue;
      }

      // FAQ block
      if (line.startsWith(':::faq')) {
        let faqLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].startsWith(':::')) {
          if (lines[i].trim()) faqLines.push(lines[i].trim());
          i++;
        }
        const faqItems: { q: string; a: string }[] = [];
        let currentQ = '';
        let currentA = '';
        for (const fLine of faqLines) {
          if (fLine.startsWith('**Q:**')) {
            if (currentQ) {
              faqItems.push({ q: currentQ, a: currentA });
              currentA = '';
            }
            currentQ = fLine.replace('**Q:**', '').trim();
          } else if (fLine.startsWith('**A:**')) {
            currentA = fLine.replace('**A:**', '').trim();
          } else if (currentA) {
            currentA += ' ' + fLine;
          }
        }
        if (currentQ) faqItems.push({ q: currentQ, a: currentA });

        elements.push(
          <div key={`faq-${i}`} className="bg-gray-50 rounded-xl p-6 my-8 not-prose space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Frequently Asked Questions</h3>
            {faqItems.map((item, idx) => (
              <div key={idx} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                <p className="font-semibold text-gray-900 mb-1">{item.q}</p>
                <p className="text-gray-600 text-sm">{processInlineFormatting(item.a)}</p>
              </div>
            ))}
          </div>
        );
        i++;
        continue;
      }

      // Grid block
      if (line.startsWith(':::grid')) {
        let gridLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].startsWith(':::')) {
          gridLines.push(lines[i]);
          i++;
        }
        
        const cards: { title: string; subtitle: string; bullets: string[] }[] = [];
        let currentCard: { title: string; subtitle: string; bullets: string[] } | null = null;
        
        for (const gLine of gridLines) {
          const trimmed = gLine.trim();
          if (!trimmed) continue;
          
          if (trimmed.startsWith('[')) {
            const match = trimmed.match(/^\[([^\]]+)\]\s*(.*)$/);
            if (match) {
              if (currentCard) cards.push(currentCard);
              currentCard = {
                title: match[1],
                subtitle: match[2],
                bullets: []
              };
            }
          } else if (trimmed.startsWith('- ') && currentCard) {
            currentCard.bullets.push(trimmed.slice(2));
          }
        }
        if (currentCard) cards.push(currentCard);
        
        elements.push(
          <div key={`grid-${i}`} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8 not-prose">
            {cards.map((card, idx) => {
              let Icon = Globe;
              let iconColor = "text-purple-600";
              let cardBg = "from-purple-50 to-purple-100/50 hover:bg-purple-50/50";
              let borderColor = "border-purple-200/60";
              
              if (card.title.includes("Capture")) {
                Icon = Camera;
                iconColor = "text-blue-600";
                cardBg = "from-blue-50 to-blue-100/50 hover:bg-blue-50/50";
                borderColor = "border-blue-200/60";
              } else if (card.title.includes("Sign")) {
                Icon = FileText;
                iconColor = "text-green-600";
                cardBg = "from-green-50 to-green-100/50 hover:bg-green-50/50";
                borderColor = "border-green-200/60";
              } else if (card.title.includes("HR")) {
                Icon = Users;
                iconColor = "text-orange-600";
                cardBg = "from-orange-50 to-orange-100/50 hover:bg-orange-50/50";
                borderColor = "border-orange-200/60";
              } else if (card.title.includes("CRM")) {
                Icon = MessageSquare;
                iconColor = "text-purple-600";
                cardBg = "from-purple-50 to-purple-100/50 hover:bg-purple-50/50";
                borderColor = "border-purple-200/60";
              } else if (card.title.includes("Lizit")) {
                Icon = Scale;
                iconColor = "text-indigo-600";
                cardBg = "from-indigo-50 to-indigo-100/50 hover:bg-indigo-50/50";
                borderColor = "border-indigo-200/60";
              } else if (card.title.includes("Nexus")) {
                Icon = Rocket;
                iconColor = "text-pink-600";
                cardBg = "from-pink-50 to-pink-100/50 hover:bg-pink-50/50";
                borderColor = "border-pink-200/60";
              }
              
              return (
                <div
                  key={idx}
                  className={`group relative overflow-hidden rounded-2xl border ${borderColor} p-6 shadow-sm bg-gradient-to-br ${cardBg} transform transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg`}
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-200/20 to-blue-200/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"></div>
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg bg-white/85 border ${borderColor} ${iconColor} transform transition-transform duration-300 group-hover:scale-110`}>
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      </div>
                      <h4 className="text-lg font-bold text-gray-900">{card.title}</h4>
                    </div>
                    <p className="text-sm font-semibold text-gray-700 mb-3">{card.subtitle}</p>
                    <ul className="space-y-1.5">
                      {card.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="text-xs text-gray-600 flex items-start gap-1.5 leading-relaxed">
                          <span className="text-purple-500 mt-1">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        );
        i++;
        continue;
      }

      // Headers with IDs
      if (line.startsWith('# ')) {
        elements.push(<h1 key={i} className="text-4xl font-bold text-gray-900 mb-6 mt-8">{line.slice(2)}</h1>);
      } else if (line.startsWith('## ')) {
        const text = line.slice(3).trim();
        const id = `heading-${i}-${text.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        elements.push(<h2 key={i} id={id} className="scroll-mt-24 text-2xl font-bold text-gray-900 mb-4 mt-8">{text}</h2>);
      } else if (line.startsWith('### ')) {
        const text = line.slice(4).trim();
        const id = `heading-${i}-${text.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        elements.push(<h3 key={i} id={id} className="scroll-mt-24 text-xl font-semibold text-gray-900 mb-3 mt-6">{text}</h3>);
      }
      // Blockquote (grouping consecutive lines starting with "> ")
      else if (line.startsWith('> ')) {
        let blockquoteLines: string[] = [];
        while (i < lines.length && lines[i].startsWith('> ')) {
          blockquoteLines.push(lines[i].slice(2));
          i++;
        }
        i--; // Adjust index back since loop increments it
        
        elements.push(
          <blockquote key={`quote-${i}`} className="border-l-4 border-purple-500 pl-4 py-3 my-6 text-gray-700 bg-purple-50 rounded-r-lg space-y-2">
            {blockquoteLines.map((bLine, bIdx) => {
              const trimmed = bLine.trim();
              if (trimmed.startsWith('### ')) {
                return <h3 key={bIdx} className="text-lg font-bold text-purple-900 mb-2">{trimmed.slice(4)}</h3>;
              }
              const listMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
              if (listMatch) {
                return (
                  <div key={bIdx} className="flex gap-2 pl-2">
                    <span className="font-semibold text-purple-700">{listMatch[1]}.</span>
                    <span className="text-gray-700">{processInlineFormatting(listMatch[2])}</span>
                  </div>
                );
              }
              return <p key={bIdx} className="leading-relaxed">{processInlineFormatting(bLine)}</p>;
            })}
          </blockquote>
        );
      }
      // Horizontal rule
      else if (line.startsWith('---')) {
        elements.push(<hr key={i} className="my-8 border-gray-200" />);
      }
      // Unordered Lists
      else if (line.startsWith('- ')) {
        elements.push(
          <li key={i} className="text-gray-700 leading-relaxed ml-6 mb-2 list-disc">
            {processInlineFormatting(line.slice(2))}
          </li>
        );
      }
      // Ordered Lists
      else if (line.match(/^\d+\.\s+/)) {
        const match = line.match(/^(\d+)\.\s+(.*)$/);
        const text = match ? match[2] : line;
        elements.push(
          <li key={i} className="text-gray-700 leading-relaxed ml-6 mb-2 list-decimal" style={{ listStyleType: 'decimal' }}>
            {processInlineFormatting(text)}
          </li>
        );
      }
      // Regular paragraphs with inline formatting
      else if (line.trim()) {
        elements.push(
          <p key={i} className="text-gray-700 leading-relaxed mb-4">
            {processInlineFormatting(line)}
          </p>
        );
      }

      i++;
    }

    return elements;
  };

  // Process inline formatting (bold, italic, inline code, links)
  const processInlineFormatting = (text: string) => {
    const elements: (string | JSX.Element)[] = [];
    let remaining = text;
    let keyIndex = 0;

    while (remaining.length > 0) {
      // Inline code `code`
      const inlineCodeMatch = remaining.match(/`([^`]+)`/);
      if (inlineCodeMatch && inlineCodeMatch.index !== undefined) {
        // Add text before match
        if (inlineCodeMatch.index > 0) {
          elements.push(remaining.substring(0, inlineCodeMatch.index));
        }
        // Add inline code
        elements.push(
          <code
            key={`inline-${keyIndex++}`}
            className="px-2 py-0.5 bg-gray-100 text-purple-700 rounded font-mono text-sm border border-gray-200"
          >
            {inlineCodeMatch[1]}
          </code>
        );
        remaining = remaining.substring(inlineCodeMatch.index + inlineCodeMatch[0].length);
        continue;
      }

      // Bold **text**
      const boldMatch = remaining.match(/\*\*([^*]+)\*\*/);
      if (boldMatch && boldMatch.index !== undefined) {
        if (boldMatch.index > 0) {
          elements.push(remaining.substring(0, boldMatch.index));
        }
        elements.push(
          <strong key={`bold-${keyIndex++}`} className="font-semibold text-gray-900">
            {boldMatch[1]}
          </strong>
        );
        remaining = remaining.substring(boldMatch.index + boldMatch[0].length);
        continue;
      }

      // Links [text](url)
      const linkMatch = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/);
      if (linkMatch && linkMatch.index !== undefined) {
        if (linkMatch.index > 0) {
          elements.push(remaining.substring(0, linkMatch.index));
        }
        elements.push(
          <a
            key={`link-${keyIndex++}`}
            href={linkMatch[2]}
            className="text-purple-600 hover:text-purple-700 underline font-medium"
            target="_blank"
            rel="noopener noreferrer"
          >
            {linkMatch[1]}
          </a>
        );
        remaining = remaining.substring(linkMatch.index + linkMatch[0].length);
        continue;
      }

      // No more matches, add remaining text
      elements.push(remaining);
      break;
    }

    return elements;
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Security': 'bg-red-100 text-red-700',
      'AI & Technology': 'bg-purple-100 text-purple-700',
      'Tutorials': 'bg-blue-100 text-blue-700',
      'Compliance': 'bg-green-100 text-green-700',
      'Comparison': 'bg-orange-100 text-orange-700',
      'Developer': 'bg-indigo-100 text-indigo-700',
      'Industry': 'bg-pink-100 text-pink-700',
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  return (
    <article>
      {/* Hero Section */}
      <header className="relative py-16 lg:py-24 overflow-hidden">
        {/* Background Image */}
        {post.image && (
          <div className="absolute inset-0">
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-purple-900/90 via-purple-800/85 to-blue-900/90"></div>
          </div>
        )}
        {!post.image && (
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900"></div>
        )}

        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container relative z-10 mx-auto max-w-6xl mt-10 px-6">
          {/* Back to blogs Link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 pr-5 text-purple-200 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          {/* Category */}
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(post.category)} mb-6`}>
            {post.category}
          </span>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Description */}
          <p className="text-xl text-purple-200 mb-8 leading-relaxed">
            {post.description}
          </p>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-purple-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-white">{post.author}</p>
                <p className="text-sm text-purple-300">{post.authorRole}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
              {post.lastModified && (
                <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-500/20 text-green-200 border border-green-400/30">
                  <RefreshCw className="h-3 w-3" />
                  Updated {post.lastModified}
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto max-w-6xl px-6 py-12">
        <div className="grid lg:grid-cols-[1fr_300px] gap-12">
          {/* Main Content */}
          <div className="prose prose-lg max-w-none">
            {renderContent(post.content)}
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="space-y-6">
              {/* Table of Contents */}
              <BlogTOC content={post.content} />

              {/* Share */}
              <div className="sticky top-24 bg-gray-50 rounded-xl p-5">
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Share
                </h4>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleShare('twitter')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors text-sm"
                  >
                    <Twitter className="h-4 w-4" />
                    Twitter
                  </button>
                  <button
                    onClick={() => handleShare('linkedin')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors text-sm"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </button>
                  <button
                    onClick={handleCopyLink}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors text-sm"
                  >
                    <Link2 className="h-4 w-4" />
                    {copied ? 'Copied!' : 'Copy Link'}
                  </button>
                </div>
              </div>

              {/* Tags */}
              <div className="bg-gray-50 rounded-xl p-5">
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  Tags
                </h4>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/blog?tag=${encodeURIComponent(tag)}`}
                      className="px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-600 text-xs hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700 transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 py-16">
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Try Space Sign?
          </h2>
          <p className="text-lg text-purple-100 mb-8">
            Experience the power of enterprise-grade, AI-powered e-signatures.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="https://sign.spaceaiapp.com/signin"
              className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-full hover:bg-gray-100 transition-colors shadow-lg"
            >
              Start Free Trial
            </Link>
            <Link
              href="/request-a-demo"
              className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
            >
              Request Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Read Next - Related Posts */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-6">
          <ReadNext
            currentSlug={slug}
            currentTags={post.tags}
            currentCategory={post.category}
          />
        </div>
      </section>
    </article>
  );
}
