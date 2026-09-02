'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Linkedin, 
  Twitter, 
  Youtube, 
  Instagram, 
  Github, 
  Globe, 
  ArrowUpRight, 
  Compass, 
  CheckCircle2,
  Layers,
  Briefcase,
  Star,
  PenTool,
  Sparkles,
  Cpu,
  TrendingUp
} from 'lucide-react';

const socialPlatforms = [
  {
    name: 'LinkedIn',
    handle: 'Space Sign AI',
    description: 'Follow us for company news, product announcements, and professional e-signature insights.',
    url: 'https://www.linkedin.com/company/space-sign-ai/',
    cta: 'Connect',
    icon: Linkedin
  },
  {
    name: 'X (formerly Twitter)',
    handle: '@SpaceSign77',
    description: 'Get real-time updates, security announcements, and industry news.',
    url: 'https://x.com/spacesignai',
    cta: 'Follow',
    icon: Twitter
  },
  {
    name: 'YouTube',
    handle: '@spacesign-u4h',
    description: 'Watch product demos, tutorials, and deep-dives into our AI features.',
    url: 'https://www.youtube.com/@spacesign0/videos',
    cta: 'Watch',
    icon: Youtube
  },
  {
    name: 'Instagram',
    handle: '@spacesign77',
    description: 'Check out behind-the-scenes content, company culture, and visually engaging tips.',
    url: 'https://www.instagram.com/spacesign.ai/reels/',
    cta: 'Follow',
    icon: Instagram
  },
  {
    name: 'GitHub',
    handle: 'pmspaceai7-wq/space-sign',
    description: 'Explore our open-source codebase, integrations, and developer resources.',
    url: 'https://github.com/pmspaceai7-wq/space-sign',
    cta: 'Follow',
    icon: Github
  }
];

const communityPlatforms = [
  {
    name: 'SaaSHub',
    description: 'AI Contract Analysis & Electronic Signature Platform alternative listing and comparison page.',
    url: 'https://www.saashub.com/spacesign-ai',
    cta: 'See Listing',
    icon: Layers
  },
  {
    name: 'F6S',
    description: 'Startup ecosystem profile, developer community updates, and founder info.',
    url: 'https://www.f6s.com/spacesign.ai',
    cta: 'View Profile',
    icon: Briefcase
  },
  {
    name: 'Medium',
    description: 'Publishing profile for e-signature policy research and AI contract analysis updates.',
    url: 'https://medium.com/@space-sign',
    cta: 'Read Articles',
    icon: PenTool
  },
  {
    name: 'Uneed',
    description: 'Interactive product profiling, launch listings, and community tool curation.',
    url: 'https://www.uneed.best/profile/spacesign',
    cta: 'See Listing',
    icon: Sparkles
  },
  {
    name: 'TechBehemoths',
    description: 'Company information listing, service details, and provider credentials.',
    url: 'https://techbehemoths.com/company/space-sign-ai',
    cta: 'See Listing',
    icon: Cpu
  },
  {
    name: 'Gust',
    description: 'Investor relations, company registration profile, and startup directory data.',
    url: 'https://gust.com/companies/space-sign',
    cta: 'View Profile',
    icon: TrendingUp
  },
  {
    name: 'Hashnode',
    description: 'Developer blog, technical articles, and community discussions on e-signature technology.',
    url: 'https://hashnode.com/@spacesign',
    cta: 'Follow Us',
    icon: Globe
  },
  {
    name: 'ProvenExpert',
    description: 'Verified business profile with customer reviews, ratings, and service quality insights.',
    url: 'https://app.provenexpert.com/space-sign/',
    cta: 'View Profile',
    icon: Star
  },
  {
    name: 'SlideShare',
    description: 'Presentation slides, product demos, and educational content on e-signature technology.',
    url: 'https://www.slideshare.net/spacesign1?tab=about',
    cta: 'View Slides',
    icon: Compass
  }
];

export default function SocialMediaPlatforms(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 pt-28 pb-24 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
              <Globe className="h-4 w-4 text-purple-400" />
              <span className="text-sm font-semibold text-white">Social & Community Hub</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
              Social, community & discovery links
            </h1>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              All official Space Sign handles and confirmed public listings in one place. Placeholder-only destinations are hidden until a profile link is published.
            </p>

            {/* Stats row badges */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 border border-green-500/20 px-4 py-1.5 text-sm font-semibold text-green-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                14 Official Links Verified
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-sm font-semibold text-gray-300">
                More coming soon
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SOCIAL SECTION */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Social
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Connect with us on our active social media networks.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {socialPlatforms.map((platform, idx) => {
              const IconComponent = platform.icon;
              return (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ 
                    scale: 1.02,
                    y: -4,
                    transition: { duration: 0.2, ease: 'easeOut' }
                  }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-purple-500/50 dark:hover:border-purple-400/50 bg-white dark:bg-gray-900 p-6 shadow-sm hover:shadow-lg hover:shadow-purple-500/[0.03] transition-all duration-300"
                >
                  <div>
                    {/* Header: Icon + Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-900/50 group-hover:bg-gradient-to-br group-hover:from-purple-600 group-hover:to-blue-600 group-hover:text-white group-hover:border-transparent transition-all duration-300">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/10 px-2.5 py-0.5 text-xs font-semibold text-purple-600 dark:text-purple-400">
                        <CheckCircle2 className="h-3 w-3" />
                        OFFICIAL
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                      {platform.name}
                    </h3>
                    <p className="text-sm font-semibold text-gray-400 dark:text-gray-500 mt-0.5">
                      {platform.handle}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 mb-6 leading-relaxed">
                      {platform.description}
                    </p>
                  </div>

                  {/* CTA Link */}
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl py-3 px-4 font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-md shadow-purple-500/10 hover:shadow-purple-500/20 transition-all duration-300"
                  >
                    {platform.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMUNITY & DISCOVERY SECTION */}
      <section className="py-20 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Community & Discovery
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Community hubs, listings, and directories.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-0">
            {communityPlatforms.map((platform, idx) => {
              const IconComponent = platform.icon;
              return (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ 
                    scale: 1.02,
                    y: -4,
                    transition: { duration: 0.2, ease: 'easeOut' }
                  }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-purple-500/50 dark:hover:border-purple-400/50 bg-white dark:bg-gray-900 p-6 shadow-sm hover:shadow-lg hover:shadow-purple-500/[0.03] transition-all duration-300"
                >
                  <div>
                    {/* Header: Icon + Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-900/50 group-hover:bg-gradient-to-br group-hover:from-purple-600 group-hover:to-blue-600 group-hover:text-white group-hover:border-transparent transition-all duration-300">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/10 px-2.5 py-0.5 text-xs font-semibold text-purple-600 dark:text-purple-400">
                        <CheckCircle2 className="h-3 w-3" />
                        OFFICIAL
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                      {platform.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 mb-6 leading-relaxed">
                      {platform.description}
                    </p>
                  </div>

                  {/* CTA Link */}
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl py-3 px-4 font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-md shadow-purple-500/10 hover:shadow-purple-500/20 transition-all duration-300"
                  >
                    {platform.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
