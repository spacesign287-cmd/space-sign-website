// components/IndustriesList.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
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
  Fuel,
  Hotel,
  Calculator,
  Users,
  Briefcase,
  DollarSign,
  Laptop,
  Scale,
  Microscope,
  Factory,
  HandHeart,
  ShoppingCart,
  ShoppingBag,
  TrendingUp,
  Network,
} from 'lucide-react';

// Create a map to look up icons based on the slug
const iconMap: { [key: string]: React.ElementType } = {
  'accounting-and-tax': Calculator,
  construction: Hammer,
  education: GraduationCap,
  'financial-services': DollarSign,
  government: Building2,
  healthcare: Heart,
  'human-resources': Users,
  insurance: Shield,
  'it-operations': Laptop,
  legal: Scale,
  'life-sciences': Microscope,
  manufacturing: Factory,
  nonprofit: HandHeart,
  procurement: ShoppingCart,
  'real-estate': Home,
  retail: ShoppingBag,
  sales: TrendingUp,
  transportation: Truck,
  'supply-chains': Network,
  infrastructure: Briefcase,
  defense: Shield,
  marine: Anchor,
  'oil-and-gas': Fuel,
  hospitality: Hotel,
};

// Gradient colors for each industry (soft pastel theme)
const gradientMap: { [key: string]: string } = {
  'accounting-and-tax': 'from-blue-50 via-sky-50 to-cyan-50',
  construction: 'from-orange-50 via-amber-50 to-yellow-50',
  education: 'from-purple-50 via-fuchsia-50 to-pink-50',
  'financial-services': 'from-emerald-50 via-green-50 to-teal-50',
  government: 'from-indigo-50 via-blue-50 to-sky-50',
  healthcare: 'from-rose-50 via-pink-50 to-red-50',
  'human-resources': 'from-violet-50 via-purple-50 to-fuchsia-50',
  insurance: 'from-cyan-50 via-teal-50 to-emerald-50',
  'it-operations': 'from-slate-50 via-gray-50 to-zinc-50',
  legal: 'from-amber-50 via-yellow-50 to-lime-50',
  'life-sciences': 'from-teal-50 via-cyan-50 to-sky-50',
  manufacturing: 'from-gray-50 via-slate-50 to-stone-50',
  nonprofit: 'from-pink-50 via-rose-50 to-red-50',
  procurement: 'from-lime-50 via-green-50 to-emerald-50',
  'real-estate': 'from-sky-50 via-blue-50 to-indigo-50',
  retail: 'from-fuchsia-50 via-purple-50 to-violet-50',
  sales: 'from-green-50 via-emerald-50 to-teal-50',
  transportation: 'from-yellow-50 via-amber-50 to-orange-50',
  'supply-chains': 'from-blue-50 via-indigo-50 to-violet-50',
  infrastructure: 'from-stone-50 via-neutral-50 to-gray-50',
  defense: 'from-slate-50 via-zinc-50 to-stone-50',
  marine: 'from-cyan-50 via-blue-50 to-indigo-50',
  'oil-and-gas': 'from-orange-50 via-red-50 to-rose-50',
  hospitality: 'from-pink-50 via-rose-50 to-fuchsia-50',
};

// Border colors for each industry
const borderMap: { [key: string]: string } = {
  'accounting-and-tax': 'border-blue-200',
  construction: 'border-orange-200',
  education: 'border-purple-200',
  'financial-services': 'border-emerald-200',
  government: 'border-indigo-200',
  healthcare: 'border-rose-200',
  'human-resources': 'border-violet-200',
  insurance: 'border-cyan-200',
  'it-operations': 'border-slate-200',
  legal: 'border-amber-200',
  'life-sciences': 'border-teal-200',
  manufacturing: 'border-gray-200',
  nonprofit: 'border-pink-200',
  procurement: 'border-lime-200',
  'real-estate': 'border-sky-200',
  retail: 'border-fuchsia-200',
  sales: 'border-green-200',
  transportation: 'border-yellow-200',
  'supply-chains': 'border-blue-200',
  infrastructure: 'border-stone-200',
  defense: 'border-slate-200',
  marine: 'border-cyan-200',
  'oil-and-gas': 'border-orange-200',
  hospitality: 'border-pink-200',
};

// Accent colors for icons
const accentMap: { [key: string]: string } = {
  'accounting-and-tax': 'text-blue-600',
  construction: 'text-orange-600',
  education: 'text-purple-600',
  'financial-services': 'text-emerald-600',
  government: 'text-indigo-600',
  healthcare: 'text-rose-600',
  'human-resources': 'text-violet-600',
  insurance: 'text-cyan-600',
  'it-operations': 'text-slate-600',
  legal: 'text-amber-600',
  'life-sciences': 'text-teal-600',
  manufacturing: 'text-gray-600',
  nonprofit: 'text-pink-600',
  procurement: 'text-lime-600',
  'real-estate': 'text-sky-600',
  retail: 'text-fuchsia-600',
  sales: 'text-green-600',
  transportation: 'text-yellow-600',
  'supply-chains': 'text-blue-600',
  infrastructure: 'text-stone-600',
  defense: 'text-slate-700',
  marine: 'text-cyan-600',
  'oil-and-gas': 'text-orange-600',
  hospitality: 'text-pink-600',
};

// Define the type for a single industry
type Industry = {
  name: string;
  href: string;
  slug: string;
  description: string;
};

// Define the props for the component
type IndustriesListProps = {
  industries: Industry[];
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 12,
    },
  },
};

export default function IndustriesList({ industries }: IndustriesListProps) {
  return (
    <motion.div
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
    >
      {industries.map((item, index) => {
        const imageSrc = `/images/${item.slug}.png`;
        const Icon = iconMap[item.slug];
        const gradient = gradientMap[item.slug] || 'from-gray-50 to-gray-100';
        const borderColor = borderMap[item.slug] || 'border-gray-200';
        const accentColor = accentMap[item.slug] || 'text-gray-600';

        if (!Icon) {
          console.error(`No icon found for slug: ${item.slug}`);
          return null;
        }

        return (
          <motion.div key={item.name} variants={itemVariants} className={`h-full ${industries.length % 4 === 2 && index === industries.length - 2 ? 'xl:col-start-2' : ''}`}>
            <Link
              href={item.href}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${borderColor}`}
            >
              {/* Gradient background effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-50`}></div>

              {/* Subtle shine effect on hover */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              {/* Image - More Compact */}
              <div className="relative h-24 w-full overflow-hidden">
                <Image
                  src={imageSrc}
                  alt={`${item.name} workplace showing relevant industry professionals`}
                  fill
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
              </div>

              {/* Card Content - More Compact */}
              <div className="relative z-10 flex flex-1 flex-col p-4">
                <div className="mb-2 flex items-center gap-2">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="flex-shrink-0 rounded-lg bg-white p-1.5 shadow-sm"
                  >
                    <Icon className={`h-4 w-4 ${accentColor}`} strokeWidth={2.5} />
                  </motion.div>
                  <h3 className="text-base font-bold text-gray-900 leading-tight">{item.name}</h3>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-gray-600 mb-2">
                  {item.description}
                </p>

                {/* Learn More Link - Always visible */}
                <div className="flex items-center text-sm font-semibold text-purple-600 transition-transform group-hover:translate-x-1">
                  <span>Learn more</span>
                  <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
}