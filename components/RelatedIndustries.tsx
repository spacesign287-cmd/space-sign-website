'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Home,
  Building2,
  GraduationCap,
  Heart,
  Truck,
  Hammer,
  Shield,
  Anchor,
  Ship,
  Fuel,
  Hotel,
  Calculator,
  Briefcase,
  Laptop,
  Scale,
  Microscope,
  ShoppingCart,
  HandHeart,
  ArrowRight,
  Network,
  Plane,
  Warehouse,
  Pickaxe,
  Workflow,
  HeartHandshake,
} from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
  'accounting-and-tax': Calculator,
  construction: Hammer,
  education: GraduationCap,
  government: Building2,
  healthcare: Heart,
  insurance: Shield,
  'it-operations': Laptop,
  legal: Scale,
  'life-sciences': Microscope,
  nonprofit: HandHeart,
  procurement: ShoppingCart,
  'real-estate': Home,
  transportation: Truck,
  'supply-chains': Network,
  infrastructure: Briefcase,
  defense: Shield,
  marine: Anchor,
  ports: Ship,
  'oil-and-gas': Fuel,
  mining: Pickaxe,
  hospitality: Hotel,
  'airports-stations-shopping-malls': Plane,
  'warehouse-operations': Warehouse,
  'business-processes': Workflow,
  'social-processes': HeartHandshake,
};

const industryDetails: Record<string, { name: string; description: string; gradient: string; border: string; accent: string }> = {
  'accounting-and-tax': {
    name: 'Accounting and Tax',
    description: 'Save time and support compliance requirements.',
    gradient: 'from-blue-50 via-sky-50 to-cyan-50',
    border: 'border-blue-200 hover:border-blue-400',
    accent: 'text-blue-600',
  },
  construction: {
    name: 'Construction',
    description: 'Build digital agreement workflows.',
    gradient: 'from-orange-50 via-amber-50 to-yellow-50',
    border: 'border-orange-200 hover:border-orange-400',
    accent: 'text-orange-600',
  },
  education: {
    name: 'Education',
    description: 'Speed up paperwork for students and staff.',
    gradient: 'from-purple-50 via-fuchsia-50 to-pink-50',
    border: 'border-purple-200 hover:border-purple-400',
    accent: 'text-purple-600',
  },
  government: {
    name: 'Government',
    description: 'Reimagine government experiences.',
    gradient: 'from-indigo-50 via-blue-50 to-sky-50',
    border: 'border-indigo-200 hover:border-indigo-400',
    accent: 'text-indigo-600',
  },
  healthcare: {
    name: 'Healthcare',
    description: 'Deliver a seamless patient journey across the care continuum.',
    gradient: 'from-rose-50 via-pink-50 to-red-50',
    border: 'border-rose-200 hover:border-rose-400',
    accent: 'text-rose-600',
  },
  insurance: {
    name: 'Insurance',
    description: 'Transform insurance with digital agreements.',
    gradient: 'from-cyan-50 via-teal-50 to-emerald-50',
    border: 'border-cyan-200 hover:border-cyan-400',
    accent: 'text-cyan-600',
  },
  'it-operations': {
    name: 'IT/Operations',
    description: 'Future-proof your company by investing in technology.',
    gradient: 'from-slate-50 via-gray-50 to-zinc-50',
    border: 'border-slate-200 hover:border-slate-400',
    accent: 'text-slate-600',
  },
  legal: {
    name: 'Legal',
    description: 'Power your organization with seamless digital agreements.',
    gradient: 'from-amber-50 via-yellow-50 to-lime-50',
    border: 'border-amber-200 hover:border-amber-400',
    accent: 'text-amber-600',
  },
  'life-sciences': {
    name: 'Life Sciences',
    description: 'Operate more efficiently while meeting compliance obligations.',
    gradient: 'from-teal-50 via-cyan-50 to-sky-50',
    border: 'border-teal-200 hover:border-teal-400',
    accent: 'text-teal-600',
  },
  nonprofit: {
    name: 'Nonprofit',
    description: 'Accelerate impact with automated processes.',
    gradient: 'from-pink-50 via-rose-50 to-red-50',
    border: 'border-pink-200 hover:border-pink-400',
    accent: 'text-pink-600',
  },
  procurement: {
    name: 'Procurement',
    description: 'Transform the source-to-pay process.',
    gradient: 'from-lime-50 via-green-50 to-emerald-50',
    border: 'border-lime-200 hover:border-lime-400',
    accent: 'text-lime-600',
  },
  'real-estate': {
    name: 'Real Estate',
    description: 'Manage your real estate transactions all in one place.',
    gradient: 'from-sky-50 via-blue-50 to-indigo-50',
    border: 'border-sky-200 hover:border-sky-400',
    accent: 'text-sky-600',
  },
  transportation: {
    name: 'Transportation',
    description: 'Streamline logistics and operations.',
    gradient: 'from-yellow-50 via-amber-50 to-orange-50',
    border: 'border-yellow-200 hover:border-yellow-400',
    accent: 'text-yellow-600',
  },
  'supply-chains': {
    name: 'Supply Chains',
    description: 'Streamline supply chain agreements and vendor workflows.',
    gradient: 'from-blue-50 via-indigo-50 to-violet-50',
    border: 'border-blue-200 hover:border-blue-400',
    accent: 'text-blue-600',
  },
  infrastructure: {
    name: 'Infrastructure',
    description: 'Build and manage infrastructure projects efficiently.',
    gradient: 'from-stone-50 via-neutral-50 to-gray-50',
    border: 'border-stone-200 hover:border-stone-400',
    accent: 'text-stone-600',
  },
  defense: {
    name: 'Defense',
    description: 'Secure and streamline defense operations.',
    gradient: 'from-slate-50 via-zinc-50 to-stone-50',
    border: 'border-slate-200 hover:border-slate-400',
    accent: 'text-slate-700',
  },
  marine: {
    name: 'Marine',
    description: 'Navigate maritime operations with digital solutions.',
    gradient: 'from-cyan-50 via-blue-50 to-indigo-50',
    border: 'border-cyan-200 hover:border-cyan-400',
    accent: 'text-cyan-600',
  },
  ports: {
    name: 'Ports & Terminals',
    description: 'Digitize berth, cargo, customs, and terminal agreements.',
    gradient: 'from-teal-50 via-cyan-50 to-blue-50',
    border: 'border-teal-200 hover:border-teal-400',
    accent: 'text-teal-600',
  },
  'oil-and-gas': {
    name: 'Oil & Gas',
    description: 'Optimize energy sector operations.',
    gradient: 'from-orange-50 via-red-50 to-rose-50',
    border: 'border-orange-200 hover:border-orange-400',
    accent: 'text-orange-600',
  },
  mining: {
    name: 'Mining & Metals',
    description: 'Digitize site, safety, and supplier documents.',
    gradient: 'from-stone-50 via-amber-50 to-orange-50',
    border: 'border-stone-200 hover:border-amber-400',
    accent: 'text-amber-700',
  },
  hospitality: {
    name: 'Hospitality',
    description: 'Enhance guest experiences with seamless workflows.',
    gradient: 'from-pink-50 via-rose-50 to-fuchsia-50',
    border: 'border-pink-200 hover:border-pink-400',
    accent: 'text-pink-600',
  },
  'airports-stations-shopping-malls': {
    name: 'Airports, Stations & Shopping Malls',
    description: 'Digitize concession, lease, vendor, and permit agreements.',
    gradient: 'from-sky-50 via-blue-50 to-indigo-50',
    border: 'border-sky-200 hover:border-sky-400',
    accent: 'text-sky-600',
  },
  'warehouse-operations': {
    name: 'Warehouse Operations',
    description: 'Digitize receiving, supplier, safety, and compliance documents.',
    gradient: 'from-emerald-50 via-teal-50 to-green-50',
    border: 'border-emerald-200 hover:border-emerald-400',
    accent: 'text-emerald-600',
  },
  'business-processes': {
    name: 'Business Processes',
    description: 'Automate intake, approvals, AI review, signatures, and audit trails.',
    gradient: 'from-violet-50 via-indigo-50 to-blue-50',
    border: 'border-violet-200 hover:border-violet-400',
    accent: 'text-violet-600',
  },
  'social-processes': {
    name: 'Social Processes',
    description: 'Digitize consents, program enrollment, and public sector agreements.',
    gradient: 'from-rose-50 via-pink-50 to-indigo-50',
    border: 'border-rose-200 hover:border-rose-400',
    accent: 'text-rose-600',
  },
};

interface RelatedIndustriesProps {
  relatedSlugs: string[];
}

export default function RelatedIndustries({ relatedSlugs }: RelatedIndustriesProps) {
  const validSlugs = relatedSlugs.filter(slug => !!industryDetails[slug]);

  if (validSlugs.length === 0) return null;

  return (
    <section className="py-16 bg-gray-50/50 border-t border-gray-100">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Explore Related Industries
          </h2>
          <p className="mt-2 text-base text-gray-500 max-w-2xl">
            See how SpaceSign digitizes, automates, and secures agreements across other connected business sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {validSlugs.map((slug) => {
            const info = industryDetails[slug];
            const Icon = iconMap[slug] || Briefcase;

            return (
              <Link href={`/industries/${slug}`} key={slug} className="group block">
                <motion.div
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className={`h-full rounded-2xl border ${info.border} bg-white p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between`}
                >
                  <div>
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${info.gradient} ${info.accent} mb-4`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors mb-2">
                      {info.name}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {info.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-purple-600 group-hover:translate-x-1 transition-transform">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
