import { Brain, Cloud, FileText, Globe, Lock, Share2, Sparkles, Zap } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast E-Signing',
      description:
        'Send or receive e-contracts instantly, with AI analysis running as you upload — no waiting for manual review to begin.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Cloud,
      title: 'Flexible Deployment Options',
      description:
        'Experience ultimate flexibility with our fully managed, enterprise-grade cloud solution designed for seamless scalability and control.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Sparkles,
      title: 'Beautiful & Intuitive Design',
      description:
        'We believe signing documents should be seamless and elegant. Our platform is beautifully designed, focusing on every user-experience detail.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Brain,
      title: 'Intelligent Workflow Automation',
      description:
        'Our document templates are built with smart rules and logic that replace hours of manual contract review with instant AI summaries, risk flags, and clause extraction — review what matters, skip what doesn\'t.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Share2,
      title: 'Effortless Secure Document Sharing',
      description:
        'Quickly generate a personalized, secure link to share your documents with clients, partners, or anyone you need, instantly.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Lock,
      title: 'Bank-Grade Encryption & Privacy',
      description:
        'Your documents are protected with military-grade encryption. We prioritize your privacy with zero-knowledge architecture and secure storage.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Globe,
      title: 'Global Compliance & Security',
      description:
        'Rest easy knowing your signed documents meet key international and regional compliance standards for legal validity and security.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: FileText,
      title: 'Centralized Document Management',
      description:
        'Keep track of every document, version, and signature history in one place with powerful search and organization tools.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
  ];

  return (
    <section
      id="features"
      className="relative py-12 md:py-20"
    >
      {/* Background gradient effect */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(140,69,255,0.03),transparent_50%)]"></div>

      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Header - SEO Optimized with H1/H2 and descriptive text */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
            Why is{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Space Sign
            </span>{' '}
            the Future of E-Signature?
          </h2>
          <p className="text-lg text-gray-600 sm:text-xl">
            Discover the powerful features that make Space Sign the most flexible, secure, and
            lightning-fast electronic signature platform for modern business.
          </p>
        </div>

        {/* Features Grid - 4 columns on large screens */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl border p-6 shadow-sm ${feature.borderColor} bg-gradient-to-br ${feature.gradient} ${feature.hoverBg} transform transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg`}
              >
                {/* Decorative gradient orb */}
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-200/20 to-blue-200/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"></div>

                <div className="relative">
                  <div
                    className={`${feature.iconColor} mb-4 transform transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-8 w-8" strokeWidth={2} />
                  </div>

                  <h3 className="mb-3 text-xl font-semibold text-gray-900">{feature.title}</h3>

                  <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}