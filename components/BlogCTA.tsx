'use client';

import { ArrowRight, Download, Mail } from 'lucide-react';
import { useState } from 'react';

interface BlogCTAProps {
  variant?: 'demo' | 'trial' | 'download' | 'newsletter';
  title?: string;
  description?: string;
  downloadAsset?: string;
}

export default function BlogCTA({
  variant = 'trial',
  title,
  description,
  downloadAsset
}: BlogCTAProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, integrate with your email marketing platform
    console.log('Email submitted:', email);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const ctaContent = {
    demo: {
      title: title || 'See SpaceSign in Action',
      description: description || 'Schedule a personalized demo to see how AI-powered contract analysis can transform your workflow.',
      buttonText: 'Book a Demo',
      buttonLink: '/request-a-demo',
      icon: ArrowRight,
      bg: 'from-purple-600 to-blue-600',
    },
    trial: {
      title: title || 'Start Your Free Trial Today',
      description: description || 'Experience AI-powered electronic signatures with unlimited document signing. No credit card required.',
      buttonText: 'Start Free Trial',
      buttonLink: 'https://sign.spaceaiapp.com/signin',
      icon: ArrowRight,
      bg: 'from-blue-600 to-purple-600',
    },
    download: {
      title: title || `Download ${downloadAsset || 'Free Template'}`,
      description: description || 'Get our exclusive template and streamline your contract workflow today.',
      buttonText: 'Download Now',
      buttonLink: '#',
      icon: Download,
      bg: 'from-green-600 to-teal-600',
    },
    newsletter: {
      title: title || 'Get Weekly Contract Intelligence Insights',
      description: description || 'Join 10,000+ professionals receiving actionable contract automation tips.',
      buttonText: 'Subscribe',
      buttonLink: '#',
      icon: Mail,
      bg: 'from-indigo-600 to-purple-600',
    },
  };

  const content = ctaContent[variant];
  const Icon = content.icon;

  if (variant === 'newsletter') {
    return (
      <div className="my-12 rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 p-8 shadow-lg">
        <div className="mx-auto max-w-2xl text-center">
          <Mail className="mx-auto h-12 w-12 text-purple-600 mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-3">{content.title}</h3>
          <p className="text-gray-600 mb-6">{content.description}</p>

          {submitted ? (
            <div className="rounded-lg bg-green-50 border border-green-200 p-4">
              <p className="text-green-800 font-medium">✓ Thanks for subscribing! Check your inbox.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address"
                autoComplete="email"
                required
                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-base focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white transition-all hover:from-purple-700 hover:to-blue-700 hover:scale-105"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`my-12 rounded-2xl bg-gradient-to-r ${content.bg} p-8 shadow-xl`}>
      <div className="mx-auto max-w-3xl text-center text-white">
        <h3 className="text-3xl font-bold mb-4">{content.title}</h3>
        <p className="text-lg text-white/90 mb-6">{content.description}</p>

        <a
          href={content.buttonLink}
          className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-bold text-gray-900 transition-all hover:scale-105 hover:shadow-2xl"
          target={variant === 'trial' ? '_blank' : undefined}
          rel={variant === 'trial' ? 'noopener noreferrer' : undefined}
        >
          {content.buttonText}
          <Icon className="h-5 w-5" />
        </a>

        {variant === 'trial' && (
          <p className="mt-4 text-sm text-white/80">
            ✓ No credit card required  •  ✓ Unlimited documents  •  ✓ AI contract analysis included
          </p>
        )}
      </div>
    </div>
  );
}
