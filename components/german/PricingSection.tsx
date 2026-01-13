'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, CheckCircle, Star, TrendingUp, Zap, Sparkles, Gift } from 'lucide-react';

interface Tier {
    name: string;
    nameDe: string;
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

const tiers: Tier[] = [
    {
        name: 'Free',
        nameDe: 'Kostenlos',
        monthlyPrice: 0,
        monthlyBilling: 0,
        annualPrice: 0,
        annualBilling: 0,
        description: 'Für gelegentliche Unterzeichner. Immer kostenlos. Ewiger Zugang.',
        features: [
            '5 Dokumente pro Monat',
            'Bis zu 10 Empfänger pro Dokument',
            'Keine Kreditkarte erforderlich',
        ],
        isPrimary: false,
        buttonText: 'Jetzt starten',
        contactSales: false,
        gradient: 'from-gray-50 via-slate-50 to-zinc-50',
        borderColor: 'border-gray-200',
        textColor: 'text-gray-800',
        accentColor: 'text-gray-600',
        icon: Gift,
    },
    {
        name: 'Individual',
        nameDe: 'Einzelperson',
        monthlyPrice: 7,
        monthlyBilling: 7,
        annualPrice: 5,
        annualBilling: 60,
        description: 'Für Einzelpersonen und kleine Projekte mit grundlegenden E-Signatur-Anforderungen.',
        features: [
            '5 Dokumente pro Monat',
            'Grundlegende E-Signatur',
            'Sichere Dokumentenspeicherung',
            'Mobiler Zugang',
            'Audit-Trail und Verlauf',
        ],
        isPrimary: false,
        buttonText: 'Jetzt kaufen',
        contactSales: false,
        gradient: 'from-blue-50 via-sky-50 to-cyan-50',
        borderColor: 'border-blue-200',
        textColor: 'text-gray-800',
        accentColor: 'text-blue-600',
        icon: Star,
    },
    {
        name: 'Lite',
        nameDe: 'Lite',
        monthlyPrice: 10,
        monthlyBilling: 10,
        annualPrice: 8,
        annualBilling: 96,
        description: 'Für kleine Teams, die Dokumente signieren, zusammenarbeiten und verwalten müssen.',
        features: [
            'Unbegrenzte Dokumente',
            'Teamzusammenarbeit (bis zu 5 Benutzer)',
            'Benutzerdefinierte Vorlagen',
            'Erweiterte Sicherheit (2FA)',
            'Echtzeit-Statusaktualisierungen',
        ],
        isPrimary: false,
        buttonText: 'Jetzt kaufen',
        contactSales: false,
        gradient: 'from-purple-50 via-fuchsia-50 to-pink-50',
        borderColor: 'border-purple-200',
        textColor: 'text-gray-800',
        accentColor: 'text-purple-600',
        icon: Zap,
    },
    {
        name: 'Pro',
        nameDe: 'Profi',
        monthlyPrice: 15,
        monthlyBilling: 15,
        annualPrice: 11,
        annualBilling: 132,
        description: 'Am besten für wachsende Unternehmen, die erweiterte Integrationen und Automatisierung benötigen.',
        features: [
            'Alle Lite-Funktionen',
            'Unbegrenzte Benutzer (pro Benutzer)',
            'Anpassbares Branding',
            'API-Zugang und Webhooks',
            'Prioritäts-Kundensupport',
        ],
        isPrimary: true,
        buttonText: 'Jetzt kaufen',
        contactSales: false,
        gradient: 'from-emerald-50 via-green-50 to-teal-50',
        borderColor: 'border-emerald-300',
        textColor: 'text-gray-800',
        accentColor: 'text-emerald-600',
        icon: TrendingUp,
    },
    {
        name: 'Enterprise',
        nameDe: 'Enterprise',
        monthlyPrice: 'Custom',
        monthlyBilling: 'Custom',
        annualPrice: 'Custom',
        annualBilling: 'Custom',
        description: 'Vollständig angepasste Lösungen für große Organisationen mit komplexen Compliance-Anforderungen.',
        features: [
            'Dedizierter Account Manager',
            'Erweiterte IAM-Integration',
            'On-Premise-Optionen',
            'Nutzungsbasierte Preise',
            '24/7/365 Premium-Support',
        ],
        isPrimary: false,
        buttonText: 'Vertrieb kontaktieren',
        contactSales: true,
        gradient: 'from-orange-50 via-amber-50 to-yellow-50',
        borderColor: 'border-orange-200',
        textColor: 'text-gray-800',
        accentColor: 'text-orange-600',
        icon: Briefcase,
    },
];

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

export default function GermanPricing() {
    const router = useRouter();
    const [isAnnual, setIsAnnual] = useState(true);

    const formatPrice = (price: number | 'Custom'): string => {
        if (price === 'Custom') return 'Individuell';
        return `$${price}`;
    };

    const calculateSavings = (monthly: number, annual: number): number => {
        return Math.round(((monthly * 12 - annual) / (monthly * 12)) * 100);
    };

    const handleButtonClick = (tier: Tier) => {
        const name = tier.name.toLowerCase();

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
                    router.push('/de/request-a-demo');
                    return 'CONTACT';
                default:
                    return undefined;
            }
        };

        const priceId = getPriceId();

        if (priceId === 'FREE_SIGNUP') {
            router.push('https://sign.spaceaiapp.com/signin');
            return;
        }

        if (priceId === 'CONTACT' || !priceId) {
            return;
        }

        try {
            router.push(`https://sign.spaceaiapp.com/checkout?priceId=${encodeURIComponent(priceId)}`);
        } catch (navErr) {
            console.error('[PricingSection] Navigation to checkout failed', navErr);
            router.push('https://sign.spaceaiapp.com/pricing');
        }
    };

    return (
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
                        <span className="text-sm font-semibold text-purple-600">Flexible Preise</span>
                    </div>
                    <h2 className="mb-4 text-4xl font-extrabold text-gray-900 md:text-5xl lg:text-6xl">
                        Wählen Sie Ihren{' '}
                        <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                            perfekten Plan
                        </span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-gray-600">
                        Transparente Preise, die mit Ihrem Unternehmen wachsen. Keine versteckten Gebühren.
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
                            Monatlich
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
                            Jährlich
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
                                    Bis zu 29% sparen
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
                                className={`group relative overflow-hidden rounded-3xl border-2 bg-white p-8 shadow-xl cursor-pointer ${tier.borderColor} ${tier.isPrimary
                                        ? 'scale-[1.05] border-emerald-300 shadow-emerald-200'
                                        : ''
                                    }`}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${tier.gradient} opacity-50`}></div>

                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent"
                                    initial={{ opacity: 0 }}
                                    whileHover={{ opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                />

                                <div className="relative z-10">
                                    {tier.isPrimary && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.5, duration: 0.4 }}
                                            className="absolute -top-4 right-6 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-1 text-xs font-bold text-white shadow-lg"
                                        >
                                            ⭐ Am beliebtesten
                                        </motion.div>
                                    )}

                                    <div className="mb-4 flex items-center space-x-3">
                                        <motion.div
                                            whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                            transition={{ duration: 0.5 }}
                                            className={`rounded-lg bg-white p-2 shadow-sm ${tier.isPrimary ? 'shadow-emerald-200' : ''}`}
                                        >
                                            <Icon className={`h-6 w-6 ${tier.accentColor}`} strokeWidth={2.5} />
                                        </motion.div>
                                        <h3 className={`text-2xl font-bold ${tier.textColor}`}>{tier.nameDe}</h3>
                                    </div>

                                    <div className="mb-6 flex min-h-[100px] flex-col justify-center">
                                        {tier.contactSales ? (
                                            <span className={`text-3xl font-extrabold ${tier.textColor}`}>
                                                Individuelle Preise
                                            </span>
                                        ) : tier.name === 'Free' ? (
                                            <div>
                                                <span className={`text-4xl font-extrabold ${tier.textColor}`}>$0</span>
                                                <p className="mt-2 text-sm text-gray-600">Für immer kostenlos</p>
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
                                                            <span className="mb-1 ml-1 text-gray-600">/Monat</span>
                                                        </div>
                                                        <div className="mt-2 text-sm text-gray-600">
                                                            {isAnnual ? (
                                                                <>
                                                                    Jährlich {formatPrice(currentBilling)}
                                                                    {showSavings && (
                                                                        <motion.span
                                                                            initial={{ opacity: 0, scale: 0.8 }}
                                                                            animate={{ opacity: 1, scale: 1 }}
                                                                            transition={{ delay: 0.2 }}
                                                                            className="ml-2 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700"
                                                                        >
                                                                            Spare {calculateSavings(tier.monthlyPrice as number, tier.annualBilling as number)}%
                                                                        </motion.span>
                                                                    )}
                                                                </>
                                                            ) : (
                                                                'Monatlich abgerechnet'
                                                            )}
                                                        </div>
                                                    </motion.div>
                                                </AnimatePresence>
                                                {(tier.name === 'Pro' || tier.name === 'Lite') && (
                                                    <p className="mt-2 text-xs text-gray-500">Pro Benutzer berechnet.</p>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    <hr className="mb-6 border-gray-200" />

                                    <p className="mb-6 min-h-[40px] text-sm text-gray-600">{tier.description}</p>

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

                                    {tier.contactSales && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.6 }}
                                            className="mt-3 space-y-1 text-center text-xs text-gray-600"
                                        >
                                            <p className="font-medium">Kontaktieren Sie uns:</p>
                                            <p className="font-semibold text-gray-800">USA +1 916-969-0451</p>
                                            <p className="font-semibold text-gray-800">🇸🇬 Singapur +65 8611 1900</p>
                                        </motion.div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="mt-12 text-center text-sm text-gray-500"
                >
                    Steuern können zusätzlich anfallen.
                </motion.p>
            </div>
        </section>
    );
}
