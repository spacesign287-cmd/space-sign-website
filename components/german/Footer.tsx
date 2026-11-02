'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Globe } from 'lucide-react';

const footerLinks = {
    Produkte: [
        { name: 'E-Signatur', href: '/de/elektronische-signatur-software' },
        { name: 'E-Notarisierung', href: '/de/online-notar-dienste' },
        { name: 'Intelligentes Vertragsmanagement', href: '/de/products/iam' },
        { name: 'KI-Dokumentenintelligenz', href: '/de/products/ai-document-intelligence' },
        { name: 'Produktvergleich', href: '/de/products/comparison' },
        { name: 'Anbietervergleich', href: '/de/vs' },
        { name: 'Preise', href: '/de/pricing' },
    ],
    Branchen: [
        { name: 'Gesundheitswesen', href: '/de/industries/healthcare' },
        { name: 'Immobilien', href: '/de/industries/real-estate' },
        { name: 'Rechtswesen', href: '/de/industries/legal' },
        { name: 'Bauwesen', href: '/de/industries/construction' },
        { name: 'Alle Branchen', href: '/de/industries' },
    ],
    Unternehmen: [
        { name: 'Über uns', href: '/de/aboutus' },
        { name: 'Karriere', href: '/de/careers' },
        { name: 'Enterprise', href: '/de/enterprise' },
        { name: 'Blog', href: '/de/blog' },
        { name: 'Kontakt', href: '/de/request-a-demo' },
    ],
    Rechtliches: [
        { name: 'Nutzungsbedingungen', href: '/de/termspolicy/terms' },
        { name: 'Datenschutz', href: '/de/termspolicy/privacypolicy' },
        { name: 'Cookies', href: '/de/termspolicy/cookies' },
    ],
};

const languages = [
    { code: 'en', name: 'English', href: '/' },
    { code: 'zh', name: '中文', href: '/chinese' },
    { code: 'ja', name: '日本語', href: '/ja-jp' },
    { code: 'de', name: 'Deutsch', href: '/de' },
];

export default function GermanFooter() {
    return (
        <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
            <div className="container mx-auto max-w-7xl px-6 py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Logo and Description */}
                    <div className="col-span-2 md:col-span-4 lg:col-span-1">
                        <Link href="/de" className="flex items-center gap-2 mb-4">
                            <Image src="/images/logo.jpg" alt="Space Sign" width={40} height={40} loading="lazy" className="h-10 w-10 object-contain" />
                            <span className="text-xl font-bold">SPACE-SIGN</span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Die KI-gestützte E-Signatur-Plattform, die Unternehmen dabei hilft, Dokumente schneller zu signieren, zu senden und zu verwalten.
                        </p>

                        {/* Language Switcher */}
                        <div className="flex items-center gap-2">
                            <Globe className="h-4 w-4 text-gray-400" />
                            <div className="flex flex-wrap gap-2">
                                {languages.map((lang) => (
                                    <Link
                                        key={lang.code}
                                        href={lang.href}
                                        className={`text-sm transition-colors ${lang.code === 'de' ? 'text-purple-400' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        {lang.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="font-semibold text-white mb-4">{category}</h3>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="text-gray-400 text-sm hover:text-white transition-colors">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 text-sm">
                            © {new Date().getFullYear()} Space Sign. Alle Rechte vorbehalten.
                        </p>
                        <div className="flex items-center gap-6">
                            <span className="text-gray-500 text-sm">SOC 2 Typ II Zertifiziert</span>
                            <span className="text-gray-500 text-sm">DSGVO-konform</span>
                            <span className="text-gray-500 text-sm">eIDAS-konform</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
