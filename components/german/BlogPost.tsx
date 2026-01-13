'use client';

import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Tag, Share2, Twitter, Linkedin, Link2, ArrowRight, BookOpen, User } from 'lucide-react';
import { useState } from 'react';

interface BlogPostProps {
  post: {
    title: string;
    description: string;
    content: string;
    author: string;
    authorRole: string;
    date: string;
    readTime: string;
    category: string;
    tags: string[];
    image?: string;
  };
  slug: string;
}

// Related posts data (would come from CMS in production)
const relatedPosts = [
  {
    slug: 'self-hosting-guide-docker',
    title: 'Vollständiger Leitfaden: Self-Hosting Ihrer E-Signatur-Plattform mit Docker',
    category: 'Tutorials',
    readTime: '15 Min. Lesezeit',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
  },
  {
    slug: 'eidas-esign-compliance-2026',
    title: 'eIDAS & ESIGN Compliance 2026: Was Sie wissen müssen',
    category: 'Compliance',
    readTime: '10 Min. Lesezeit',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
  },
  {
    slug: 'docusign-alternative-comparison',
    title: 'Space Sign vs DocuSign vs Adobe Sign: 2026 Vergleich',
    category: 'Vergleich',
    readTime: '14 Min. Lesezeit',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  },
];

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

  // Simple markdown-like rendering (in production, use a proper markdown parser)
  const renderContent = (content: string) => {
    return content
      .split('\n')
      .map((line, index) => {
        // Headers
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-4xl font-bold text-gray-900 mb-6 mt-8">{line.slice(2)}</h1>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-2xl font-bold text-gray-900 mb-4 mt-8">{line.slice(3)}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-xl font-semibold text-gray-900 mb-3 mt-6">{line.slice(4)}</h3>;
        }
        // Bold text
        if (line.includes('**')) {
          const parts = line.split(/\*\*(.*?)\*\*/g);
          return (
            <p key={index} className="text-gray-700 leading-relaxed mb-4">
              {parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="font-semibold text-gray-900">{part}</strong> : part)}
            </p>
          );
        }
        // Lists
        if (line.startsWith('- ')) {
          return (
            <li key={index} className="text-gray-700 leading-relaxed ml-6 mb-2 list-disc">
              {line.slice(2)}
            </li>
          );
        }
        // Horizontal rule
        if (line.startsWith('---')) {
          return <hr key={index} className="my-8 border-gray-200" />;
        }
        // Italics (links in markdown)
        if (line.includes('*') && !line.includes('**')) {
          return <p key={index} className="text-gray-600 italic mb-4">{line.replace(/\*/g, '')}</p>;
        }
        // Regular paragraphs
        if (line.trim()) {
          return <p key={index} className="text-gray-700 leading-relaxed mb-4">{line}</p>;
        }
        return null;
      })
      .filter(Boolean);
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Sicherheit': 'bg-red-100 text-red-700',
      'Security': 'bg-red-100 text-red-700',
      'KI & Technologie': 'bg-purple-100 text-purple-700',
      'AI & Technology': 'bg-purple-100 text-purple-700',
      'Tutorials': 'bg-blue-100 text-blue-700',
      'Compliance': 'bg-green-100 text-green-700',
      'Vergleich': 'bg-orange-100 text-orange-700',
      'Comparison': 'bg-orange-100 text-orange-700',
      'Entwickler': 'bg-indigo-100 text-indigo-700',
      'Developer': 'bg-indigo-100 text-indigo-700',
      'Branche': 'bg-pink-100 text-pink-700',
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
        
        <div className="container relative z-10 mx-auto max-w-4xl px-6">
          {/* Back to blogs Link */}
          <Link  
            href="/de/blog" 
            className="inline-flex items-center gap-2 pr-5 text-purple-200 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Zurück zum Blog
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
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto max-w-4xl px-6 py-12">
        <div className="grid lg:grid-cols-[1fr_200px] gap-12">
          {/* Main Content */}
          <div className="prose prose-lg max-w-none">
            {renderContent(post.content)}
          </div>
          
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-8">
              {/* Share */}
              <div className="bg-gray-50 rounded-xl p-5">
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Teilen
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
                    {copied ? 'Kopiert!' : 'Link kopieren'}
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
                      href={`/de/blog?tag=${encodeURIComponent(tag)}`}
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
            Bereit, Space Sign auszuprobieren?
          </h2>
          <p className="text-lg text-purple-100 mb-8">
            Erleben Sie die Leistungsfähigkeit von Open-Source, KI-gestützten E-Signaturen.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="https://sign.spaceaiapp.com/signin"
              className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-full hover:bg-gray-100 transition-colors shadow-lg"
            >
              Kostenlose Testversion starten
            </Link>
            <Link
              href="/de/request-a-demo"
              className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
            >
              Demo anfordern
            </Link>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            <BookOpen className="h-6 w-6" />
            Verwandte Artikel
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost) => (
              <Link key={relatedPost.slug} href={`/de/blog/${relatedPost.slug}`} className="group">
                <article className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                  {/* Image */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  </div>
                  <div className="p-5">
                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 mb-3">
                      {relatedPost.category}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="h-4 w-4" />
                      {relatedPost.readTime}
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              href="/de/blog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-full hover:bg-purple-700 transition-colors"
            >
              Alle Artikel anzeigen
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
