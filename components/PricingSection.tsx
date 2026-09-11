'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, CheckCircle, Star, TrendingUp, Zap, Sparkles, Gift } from 'lucide-react';
import FAQSection from '@/components/FAQSection';

// Defines the structure for a single pricing tier
interface Tier {
  name: string;
  monthlyPrice: number | 'Custom';
  monthlyBilling: number | 'Custom';
  annualPrice: number | 'Custom';
  annualBilling: number | 'Custom';
  description: string;
  features: string[];
  isPrimary: boolean;
  buttonText: string;
  contactSales: boolean;
  gradient: string;
  borderColor: string;
  textColor: string;
  accentColor: string;
  icon: React.ElementType;
}

// Defines the data for all pricing tiers - SOFT PASTEL COLORS (including Free tier)
const tiers: Tier[] = [
  {
    name: 'Free',
    monthlyPrice: 0,
    monthlyBilling: 0,
    annualPrice: 0,
    annualBilling: 0,
    description: 'For casual signers. Free forever. Access Forever.',
    features: [
      '5 documents per month',
      'Up to 10 recipients per document',
      'No credit card required',
    ],
    isPrimary: false,
    buttonText: 'Get started',
    contactSales: false,
    gradient: 'from-gray-50 via-slate-50 to-zinc-50',
    borderColor: 'border-gray-200',
    textColor: 'text-gray-800',
    accentColor: 'text-gray-600',
    icon: Gift,
  },
  {
    name: 'Individual',
    monthlyPrice: 7,
    monthlyBilling: 7,
    annualPrice: 5,
    annualBilling: 60,
    description: 'For solo users and small projects with basic e-signature needs.',
    features: [
      '5 documents/month',
      'Basic e-signature',
      'Secure document storage',
      'Mobile access',
      'Audit trail & history',
    ],
    isPrimary: false,
    buttonText: 'Buy Now',
    contactSales: false,
    gradient: 'from-blue-50 via-sky-50 to-cyan-50',
    borderColor: 'border-blue-200',
    textColor: 'text-gray-800',
    accentColor: 'text-blue-600',
    icon: Star,
  },
  {
    name: 'Lite',
    monthlyPrice: 10,
    monthlyBilling: 10,
    annualPrice: 8,
    annualBilling: 96,
    description: 'Ideal for small teams needing to sign, collaborate, and manage documents.',
    features: [
      'Unlimited documents',
      'Team collaboration (up to 5 users)',
      'Custom templates',
      'Advanced security (2FA)',
      'Real-time status updates',
    ],
    isPrimary: false,
    buttonText: 'Buy Now',
    contactSales: false,
    gradient: 'from-purple-50 via-fuchsia-50 to-pink-50',
    borderColor: 'border-purple-200',
    textColor: 'text-gray-800',
    accentColor: 'text-purple-600',
    icon: Zap,
  },
  {
    name: 'Pro',
    monthlyPrice: 15,
    monthlyBilling: 15,
    annualPrice: 11,
    annualBilling: 132,
    description: 'Best for growing businesses with advanced integration and automation needs.',
    features: [
      'All Lite features',
      'Unlimited users (per user pricing)',
      'Customizable branding',
      'API access & webhooks',
      'Priority customer support',
    ],
    isPrimary: true,
    buttonText: 'Buy Now',
    contactSales: false,
    gradient: 'from-emerald-50 via-green-50 to-teal-50',
    borderColor: 'border-emerald-300',
    textColor: 'text-gray-800',
    accentColor: 'text-emerald-600',
    icon: TrendingUp,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 'Custom',
    monthlyBilling: 'Custom',
    annualPrice: 'Custom',
    annualBilling: 'Custom',
    description: 'Fully customized solution for large organizations with complex compliance needs.',
    features: [
      'Dedicated account manager',
      'Advanced IAM integration',
      'On-premise deployment options',
      'Volume-based pricing',
      '24/7/365 premium support',
    ],
    isPrimary: false,
    buttonText: 'Contact Sales',
    contactSales: true,
    gradient: 'from-orange-50 via-amber-50 to-yellow-50',
    borderColor: 'border-orange-200',
    textColor: 'text-gray-800',
    accentColor: 'text-orange-600',
    icon: Briefcase,
  },
];

// Animation variants - Fixed with proper TypeScript types
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const,
    },
  },
} as const;

const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const,
    },
  },
} as const;

const toggleVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut' as const,
    },
  },
} as const;

export default function Pricing() {
  const router = useRouter();
  const [isAnnual, setIsAnnual] = useState(true);

  // Helper function to format price numbers
  const formatPrice = (price: number | 'Custom'): string => {
    if (price === 'Custom') return 'Custom';
    return `$${price}`;
  };

  // Calculate savings percentage
  const calculateSavings = (monthly: number, annual: number): number => {
    return Math.round(((monthly * 12 - annual) / (monthly * 12)) * 100);
  };

  // Handle button click with navigation
  const handleButtonClick = (tier: Tier) => {
    const name = tier.name.toLowerCase();

    // Function to get the appropriate price ID
    const getPriceId = () => {
      switch (name) {
        case 'free':
          return 'FREE_SIGNUP';
        case 'individual':
          return isAnnual
            ? process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_INDIVIDUAL_YEARLY
            : process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_INDIVIDUAL_MONTHLY;
        case 'lite':
          return isAnnual
            ? process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_LITE_YEARLY
            : process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_LITE_MONTHLY;
        case 'pro':
          return isAnnual
            ? process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_PRO_YEARLY
            : process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_PRO_MONTHLY;
        case 'enterprise':
          router.push('/request-a-demo');
          return 'CONTACT';
        default:
          return undefined;
      }
    };

    const priceId = getPriceId();

    // Debug log
    console.debug('[PricingSection] resolved priceId for', name, priceId);

    // Handle Free tier
    if (priceId === 'FREE_SIGNUP') {
      router.push('https://sign.spaceaiapp.com/signin');
      return;
    }

    // Handle Enterprise contact
    if (priceId === 'CONTACT' || !priceId) {
      console.warn('[PricingSection] Price ID missing or contact required for', name, priceId);
      return;
    }

    // Navigate to checkout with price ID
    try {
      router.push(`https://sign.spaceaiapp.com/checkout?priceId=${encodeURIComponent(priceId)}`);
    } catch (navErr) {
      console.error('[PricingSection] Navigation to checkout failed', navErr);
      router.push('https://sign.spaceaiapp.com/pricing');
    }
  };

  return (
    <>
    <section id="pricing" className="pt-24 pb-12 md:pt-32 md:pb-20">
      <div className="container mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2">
            <Sparkles className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-semibold text-purple-600">FLEXIBLE PRICING</span>
          </div>
          <h2 className="mb-4 text-4xl font-extrabold text-gray-900 md:text-5xl lg:text-6xl">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Transparent pricing that scales with your business. No hidden fees.
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          className="mb-12 flex items-center justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={toggleVariants}
        >
          <div className="flex items-center gap-4">
            <span className={`text-sm font-medium transition-colors ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Monthly
            </span>
            <motion.button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-8 w-16 cursor-pointer items-center rounded-full bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              role="switch"
              aria-checked={isAnnual}
            >
              <motion.span
                className="inline-block h-6 w-6 rounded-full bg-white shadow-md"
                animate={{
                  x: isAnnual ? 36 : 4,
                }}
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 30,
                }}
              />
            </motion.button>
            <span className={`text-sm font-medium transition-colors ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Yearly
            </span>
          </div>
          <div className="ml-2 w-32">
            <AnimatePresence mode="wait">
              {isAnnual && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm"
                >
                  Save up to 29%
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Pricing Grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          {tiers.map((tier, index) => {
            const Icon = tier.icon;
            const currentPrice = isAnnual ? tier.annualPrice : tier.monthlyPrice;
            const currentBilling = isAnnual ? tier.annualBilling : tier.monthlyBilling;
            const showSavings = 
              isAnnual && 
              typeof tier.monthlyPrice === 'number' && 
              typeof tier.annualBilling === 'number';

            // Determine button styling
            let buttonClasses = 'w-full py-3 rounded-xl font-bold transition-all duration-200 cursor-pointer';
            if (tier.contactSales) {
              buttonClasses +=
                ' bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200 hover:border-gray-400';
            } else if (tier.name === 'Free') {
              buttonClasses +=
                ' bg-gradient-to-r from-gray-500 to-slate-500 text-white shadow-lg shadow-gray-200 hover:from-gray-600 hover:to-slate-600';
            } else if (tier.isPrimary) {
              buttonClasses +=
                ' bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-200 hover:from-emerald-600 hover:to-teal-600';
            } else {
              buttonClasses +=
                ' bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-200 hover:from-purple-600 hover:to-blue-600';
            }

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ 
                  scale: tier.isPrimary ? 1.05 : 1.02,
                  y: -5,
                  transition: { duration: 0.3, ease: 'easeOut' }
                }}
                className={`group relative overflow-hidden rounded-3xl border-2 bg-white p-8 shadow-xl cursor-pointer ${tier.borderColor} ${
                  tier.isPrimary
                    ? 'scale-[1.05] border-emerald-300 shadow-emerald-200'
                    : ''
                }`}
              >
                {/* Gradient background effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tier.gradient} opacity-50`}></div>

                {/* Subtle shine effect on hover */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Content wrapper */}
                <div className="relative z-10">
                  {/* Popular badge for Pro tier */}
                  {tier.isPrimary && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.4 }}
                      className="absolute -top-4 right-6 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-1 text-xs font-bold text-white shadow-lg"
                    >
                      ⭐ MOST POPULAR
                    </motion.div>
                  )}

                  {/* Icon and Title */}
                  <div className="mb-4 flex items-center space-x-3">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                      className={`rounded-lg bg-white p-2 shadow-sm ${tier.isPrimary ? 'shadow-emerald-200' : ''}`}
                    >
                      <Icon className={`h-6 w-6 ${tier.accentColor}`} strokeWidth={2.5} />
                    </motion.div>
                    <h3 className={`text-2xl font-bold ${tier.textColor}`}>{tier.name}</h3>
                  </div>

                  {/* Price Display */}
                  <div className="mb-6 flex min-h-[100px] flex-col justify-center">
                    {tier.contactSales ? (
                      <span className={`text-3xl font-extrabold ${tier.textColor}`}>
                        Custom Pricing
                      </span>
                    ) : tier.name === 'Free' ? (
                      <div>
                        <span className={`text-4xl font-extrabold ${tier.textColor}`}>$0</span>
                        <p className="mt-2 text-sm text-gray-600">Free forever</p>
                      </div>
                    ) : (
                      <div>
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={isAnnual ? 'annual' : 'monthly'}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="flex items-end">
                              <span className={`text-4xl font-extrabold ${tier.textColor}`}>
                                {formatPrice(currentPrice)}
                              </span>
                              <span className="mb-1 ml-1 text-gray-600">/mo</span>
                            </div>
                            <div className="mt-2 text-sm text-gray-600">
                              {isAnnual ? (
                                <>
                                  Billed annually as {formatPrice(currentBilling)}
                                  {showSavings && (
                                    <motion.span
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{ delay: 0.2 }}
                                      className="ml-2 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700"
                                    >
                                      Save {calculateSavings(tier.monthlyPrice as number, tier.annualBilling as number)}%
                                    </motion.span>
                                  )}
                                </>
                              ) : (
                                'Billed monthly'
                              )}
                            </div>
                          </motion.div>
                        </AnimatePresence>
                        {(tier.name === 'Pro' || tier.name === 'Lite') && (
                          <p className="mt-2 text-xs text-gray-500">Price is per user.</p>
                        )}
                      </div>
                    )}
                  </div>

                  <hr className="mb-6 border-gray-200" />

                  {/* Description */}
                  <p className="mb-6 min-h-[40px] text-sm text-gray-600">{tier.description}</p>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {tier.features.map((feature, fIndex) => (
                      <motion.li
                        key={fIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: fIndex * 0.1, duration: 0.3 }}
                        className="flex items-start text-sm text-gray-700"
                      >
                        <CheckCircle
                          className={`mr-3 mt-0.5 h-5 w-5 flex-shrink-0 ${tier.accentColor}`}
                        />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Button with Navigation */}
                  <motion.button
                    onClick={() => handleButtonClick(tier)}
                    className={buttonClasses + ' mt-6 cursor-pointer'}
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: tier.isPrimary 
                        ? '0 20px 40px -12px rgba(16, 185, 129, 0.4)'
                        : tier.contactSales
                        ? '0 20px 40px -12px rgba(107, 114, 128, 0.3)'
                        : tier.name === 'Free'
                        ? '0 20px 40px -12px rgba(107, 114, 128, 0.4)'
                        : '0 20px 40px -12px rgba(168, 85, 247, 0.4)',
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                  >
                    {tier.buttonText}
                  </motion.button>

                  {/* Contact Info for Enterprise */}
                  {tier.contactSales && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="mt-3 space-y-1 text-center text-xs text-gray-600"
                    >
                      <p className="font-medium">Call us at:</p>
                      <p className="font-semibold text-gray-800">USA +1 916-969-0451</p>
                      <p className="font-semibold text-gray-800">🇸🇬 +65 8611 1900</p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-12 text-center text-sm text-gray-500"
        >
          Additional taxes may apply.
        </motion.p>
      </div>
    </section>

      <FAQSection
      id="pricing"
      title="SpaceSign Pricing FAQ"
      subtitle="Common questions about SpaceSign plans, billing, and features."
      faqs={[
        {
          question: 'How much does SpaceSign cost?',
          answer:
            'SpaceSign offers three pricing tiers: Individual at $7/month for solo users, Lite at $10/month for small teams, and Pro at $15/month for growing businesses. All plans include a free trial with no hidden fees.',
        },
        {
          question: 'Is there a free trial for SpaceSign?',
          answer:
            'Yes, SpaceSign offers a free trial for all plans. You can test the platform features including AI contract analysis, electronic signatures, and document management before committing to a subscription.',
        },
        {
          question: 'What is included in the SpaceSign Pro plan?',
          answer:
            'The Pro plan at $15/month includes all Individual and Lite features plus advanced integrations, API access, webhook support, priority customer support, and dedicated account management for growing businesses.',
        },
        {
          question: 'Can I upgrade or downgrade my SpaceSign plan?',
          answer:
            'Yes, you can change your plan at any time. Upgrades take effect immediately with prorated billing, while downgrades apply at the start of your next billing cycle.',
        },
        {
          question: 'Does SpaceSign charge per signature or per document?',
          answer:
            'No, SpaceSign does not charge per signature or per document. All plans include unlimited electronic signatures and document uploads, so you only pay a flat monthly fee based on your chosen plan.',
        },
        {
          question: 'What payment methods does SpaceSign accept?',
          answer:
            'SpaceSign accepts all major credit cards including Visa, Mastercard, and American Express. Enterprise customers can also pay via invoice with NET-30 terms.',
        },
      ]}
    />
    </>
  );
}