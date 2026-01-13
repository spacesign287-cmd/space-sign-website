'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronRight, Menu, Phone, X, ChevronDown, Home, Building2, GraduationCap, Heart, Truck, Hammer, Shield, Anchor, Fuel, Hotel, Calculator, Users, Briefcase, DollarSign, Laptop, Scale, Microscope, Factory, HandHeart, ShoppingCart, ShoppingBag, TrendingUp, Signature, Computer, User2Icon, Lamp, Sparkles } from 'lucide-react';


interface MenuItem {
    name: string;
    href: string;
    icon?: React.ElementType;
    flag?: string;
    isScrollLink?: boolean;
    description?: string;
}

const contactItems: MenuItem[] = [
    { name: '+1 916-969-0451', href: 'tel:+19169690451', icon: Phone, flag: 'USA' },
    { name: '+65 8611 1900', href: 'tel:+6586111900', icon: Phone, flag: '🇸🇬' },
];

const industriesItems: MenuItem[] = [
    { name: 'Buchhaltung & Steuern', href: '/de/industries/accounting-and-tax', icon: Calculator, description: 'Zeit sparen und Compliance-Anforderungen unterstützen.' },
    { name: 'Bauwesen', href: '/de/industries/construction', icon: Hammer, description: 'Digitale Vertragsworkflows aufbauen.' },
    { name: 'Bildung', href: '/de/industries/education', icon: GraduationCap, description: 'Papierkram für Studenten und Mitarbeiter beschleunigen.' },
    { name: 'Regierung', href: '/de/industries/government', icon: Building2, description: 'Bürgererfahrungen neu gestalten.' },
    { name: 'Gesundheitswesen', href: '/de/industries/healthcare', icon: Heart, description: 'Nahtlose Patientenerfahrungen im gesamten Versorgungsprozess.' },
    { name: 'IT/Betrieb', href: '/de/industries/it-operations', icon: Laptop, description: 'In Technologie investieren für die Zukunft.' },
    { name: 'Rechtswesen', href: '/de/industries/legal', icon: Scale, description: 'Organisationen mit nahtlosen digitalen Verträgen unterstützen.' },
    { name: 'Life Sciences', href: '/de/industries/life-sciences', icon: Microscope, description: 'Compliance-Verpflichtungen effizient erfüllen.' },
    { name: 'Non-Profit', href: '/de/industries/nonprofit', icon: HandHeart, description: 'Wirkung mit automatisierten Prozessen beschleunigen.' },
    { name: 'Immobilien', href: '/de/industries/real-estate', icon: Home, description: 'Alle Immobilientransaktionen an einem Ort verwalten.' },
    { name: 'Transport', href: '/de/industries/transportation', icon: Truck, description: 'Logistik und Betrieb vereinfachen.' },
    { name: 'Infrastruktur', href: '/de/industries/infrastructure', icon: Briefcase, description: 'Infrastrukturprojekte effizient aufbauen und verwalten.' },
    { name: 'Verteidigung', href: '/de/industries/defense', icon: Shield, description: 'Verteidigungsoperationen sicher optimieren.' },
    { name: 'Marine', href: '/de/industries/marine', icon: Anchor, description: 'Maritime Operationen mit digitalen Lösungen durchführen.' },
    { name: 'Öl & Gas', href: '/de/industries/oil-and-gas', icon: Fuel, description: 'Energiebranche-Operationen optimieren.' },
    { name: 'Gastgewerbe', href: '/de/industries/hospitality', icon: Hotel, description: 'Gästeerfahrungen mit nahtlosen Workflows verbessern.' },
];

const productsMenuItems: { [key: string]: MenuItem[] } = {
    'Plattform': [
        { name: 'E-Signatur', href: '/de/products/e-signature', icon: Signature, description: 'Elektronische Dokumente einfach senden, signieren und verwalten.' },
        { name: 'E-Notarisierung', href: '/de/products/e-notarization', icon: Computer, description: 'Dokumente bequem und sicher digital notariell beglaubigen.' },
        { name: 'Intelligentes Vertragsmanagement', href: '/de/products/iam', icon: TrendingUp, description: 'Vertragsprozesse mit KI-gestützten Tools optimieren.' },
        { name: 'KI-Dokumentenintelligenz', href: '/de/products/ai-document-intelligence', icon: Sparkles, description: 'Metadaten extrahieren, mit Dokumenten chatten, Klauseln analysieren mit PACE AI.' },
    ],
    'Lösungen': [
        { name: 'Anwendungsfälle', href: '/de/industries', icon: Lamp, description: 'Vorgefertigte Workflows und Vorlagen für gängige Geschäftsprozesse' },
        { name: 'Vergleich', href: '/de/products/comparison', icon: Laptop, description: 'SpaceSign mit anderen E-Signatur- und digitalen Notarisierungslösungen vergleichen' },
        { name: 'DocuSign-Vergleich', href: '/de/vs/docusign', icon: Laptop, description: 'Space Sign vs DocuSign: Bessere KI, niedrigere Kosten' },
    ],
};

export default function GermanHeader() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [showIndustries, setShowIndustries] = useState(false);
    const [hoveredIndustries, setHoveredIndustries] = useState(false);
    const [showProducts, setShowProducts] = useState(false);
    const [hoveredProducts, setHoveredProducts] = useState(false);
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [activeProductCategory, setActiveProductCategory] = useState<string>('Plattform');
    const SIGN_IN_PATH = 'https://sign.spaceaiapp.com/signin';
    const PRICING_PATH = '/de/pricing';
    const BOOK_DEMO_PATH = '/de/request-a-demo';

    // Helper function to check if a path is active
    const isActivePath = (href: string) => {
        if (!pathname) return false;
        if (pathname === href) return true;
        if (href !== '/' && href !== '/de' && pathname.startsWith(href)) return true;
        return false;
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowIndustries(false);
                setHoveredIndustries(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        document.addEventListener('mousedown', handleClickOutside);

        document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';

        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('mousedown', handleClickOutside);
            document.body.style.overflow = 'unset';
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
            }
        };
    }, [isMenuOpen]);

    const handleIndustriesMouseEnter = () => {
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        setHoveredIndustries(true);
        setShowIndustries(true);
        setShowProducts(false);
        setHoveredProducts(false);
    };

    const handleIndustriesMouseLeave = () => {
        hoverTimeoutRef.current = setTimeout(() => {
            setHoveredIndustries(false);
            setShowIndustries(false);
        }, 150);
    };

    const handleProductsMouseEnter = () => {
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        setHoveredProducts(true);
        setShowProducts(true);
        setShowIndustries(false);
        setHoveredIndustries(false);
    };

    const handleProductsMouseLeave = () => {
        hoverTimeoutRef.current = setTimeout(() => {
            setHoveredProducts(false);
            setShowProducts(false);
        }, 150);
    };

    const renderButton = (href: string, text: string, isPrimary = true, isExternal = false) => {
        const buttonContent = (
            <button
                className={`relative w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-bold text-white shadow-[0_0_12px_#8c45ff] transition-all duration-300 hover:shadow-[0_0_20px_#8c45ff] hover:scale-105 active:scale-95 lg:w-auto ${isPrimary
                    ? 'bg-gradient-to-b from-[#190d2e] to-[#4a208a]'
                    : 'border border-white/40 bg-transparent'
                    }`}
            >
                <div className="absolute inset-0">
                    <div className="absolute inset-0 rounded-lg border border-white/20 [mask-image:linear-gradient(to_bottom,black,transparent)]"></div>
                    <div className="absolute inset-0 rounded-lg border border-white/40 [mask-image:linear-gradient(to_top,transparent,black)]"></div>
                    <div className="absolute inset-0 rounded-lg shadow-[0_0_10px_rgb(140,69,255,.7)_inset]"></div>
                </div>
                <span className="relative z-10">{text}</span>
            </button>
        );

        return isExternal ? (
            <a href={href} className="w-full lg:w-auto" onClick={() => setIsMenuOpen(false)} target="_blank" rel="noopener noreferrer">
                {buttonContent}
            </a>
        ) : (
            <Link href={href} className="w-full lg:w-auto" onClick={() => setIsMenuOpen(false)}>
                {buttonContent}
            </Link>
        );
    };

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
    };

    const MOBILE_MENU_PADDING_TOP = 'pt-24';

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 py-3 transition-all duration-300 ${scrolled || isMenuOpen
                    ? 'bg-gradient-to-r from-[#2c3e5f] via-[#4a3d6f] to-[#6b4c7f] backdrop-blur-xl'
                    : 'bg-gradient-to-r from-[#2c3e5f]/95 via-[#4a3d6f]/95 to-[#6b4c7f]/95 backdrop-blur-lg'
                    }`}
            >
                <div className="container mx-auto max-w-[1400px] px-4">
                    <div className="flex items-center gap-6">
                        <div className={`flex flex-1 items-center justify-between rounded-2xl lg:border lg:border-white lg:p-2.5 ${scrolled ? 'lg:backdrop-blur-xl' : 'lg:backdrop-blur-md'}`}>
                            {/* Logo */}
                            <div className="flex items-center">
                                <Link href="/de" className="flex items-center rounded-lg px-1 py-1 transition-colors hover:bg-white/5 cursor-pointer" aria-label="Startseite">
                                    <Image src="/images/logo.jpg" alt="Space Sign" width={40} height={40} className="h-10 w-10 object-contain" />
                                    <span className="ml-0.1 text-2xl font-bold text-white">SPACE-SIGN</span>
                                </Link>
                            </div>

                            {/* Desktop Navigation */}
                            <div className="hidden items-center gap-4 lg:flex" ref={dropdownRef}>
                                {/* Products Dropdown */}
                                <div className="relative group" onMouseEnter={handleProductsMouseEnter} onMouseLeave={handleProductsMouseLeave}>
                                    <Link href="/de/products/e-signature" className="flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2" onClick={() => { setShowProducts(false); setHoveredProducts(false); }}>
                                        Produkte
                                        <div className={`transition-transform duration-200 ${showProducts ? 'rotate-180' : ''}`}>
                                            <ChevronDown className="w-4 h-4" />
                                        </div>
                                        <span className={`absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 ${hoveredProducts ? 'w-full' : 'w-0'}`} />
                                    </Link>

                                    {showProducts && (
                                        <div className="absolute top-full left-0 mt-2 w-[720px] max-w-screen-lg rounded-2xl bg-white shadow-2xl shadow-blue-500/10 border border-slate-100 z-50 overflow-hidden" onMouseEnter={() => { if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current); }} onMouseLeave={handleProductsMouseLeave}>
                                            <div className="flex">
                                                <div className="w-[220px] flex-shrink-0 bg-white p-4 border-r border-gray-200">
                                                    <div className="space-y-1">
                                                        {Object.keys(productsMenuItems).map((category) => (
                                                            <button key={category} onMouseEnter={() => setActiveProductCategory(category)} className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold transition-colors flex items-center justify-between ${activeProductCategory === category ? 'bg-violet-50 text-violet-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                                                                <span>{category}</span>
                                                                <ChevronRight className={`w-4 h-4 transition-opacity duration-200 ${activeProductCategory === category ? 'opacity-100' : 'opacity-0'}`} />
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="flex-1 p-6 bg-white">
                                                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                                                        {productsMenuItems[activeProductCategory]?.map((item: MenuItem) => {
                                                            const isActive = isActivePath(item.href);
                                                            return (
                                                            <Link key={item.name} href={item.href} className={`group flex items-start gap-4 p-3 rounded-lg transition-colors ${isActive ? 'bg-violet-100 border-l-4 border-violet-600' : 'hover:bg-blue-100/75 hover:border'}`} onClick={() => { setShowProducts(false); setHoveredProducts(false); }}>
                                                                {item.icon && <item.icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isActive ? 'text-violet-600' : 'text-gray-500 group-hover:text-violet-600'}`} />}
                                                                <div>
                                                                    <p className={`text-sm font-semibold ${isActive ? 'text-violet-700' : 'text-gray-900'}`}>{item.name}</p>
                                                                    {item.description && <p className={`text-xs mt-1 leading-snug ${isActive ? 'text-violet-600' : 'text-gray-500'}`}>{item.description}</p>}
                                                                </div>
                                                            </Link>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Industries Dropdown */}
                                <div className="relative group" onMouseEnter={handleIndustriesMouseEnter} onMouseLeave={handleIndustriesMouseLeave}>
                                    <Link href="/de/industries" className="flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2" onClick={() => { setShowIndustries(false); setHoveredIndustries(false); }}>
                                        Branchen
                                        <div className={`transition-transform duration-200 ${showIndustries ? 'rotate-180' : ''}`}>
                                            <ChevronDown className="w-4 h-4" />
                                        </div>
                                        <span className={`absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 ${hoveredIndustries ? 'w-full' : 'w-0'}`} />
                                    </Link>

                                    {showIndustries && (
                                        <div className="absolute top-full left-0 mt-2 w-[900px] max-w-screen-lg rounded-2xl bg-white shadow-2xl shadow-blue-500/10 border border-slate-100 z-50 overflow-hidden" onMouseEnter={() => { if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current); }} onMouseLeave={handleIndustriesMouseLeave}>
                                            <div className="p-6">
                                                <div className="grid grid-cols-4 gap-x-6 gap-y-2 max-h-[500px] overflow-y-auto">
                                                    {industriesItems.map((item) => {
                                                        const isActive = isActivePath(item.href);
                                                        return (
                                                        <Link key={item.name} href={item.href} className={`group flex items-start gap-4 p-3 rounded-lg transition-colors cursor-pointer ${isActive ? 'bg-violet-100 border-l-4 border-violet-600' : 'hover:bg-blue-100/75 hover:border'}`} onClick={() => { setShowIndustries(false); setHoveredIndustries(false); }}>
                                                            {item.icon && <item.icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isActive ? 'text-violet-600' : 'text-gray-500 group-hover:text-violet-600'}`} />}
                                                            <div>
                                                                <p className={`text-sm font-semibold ${isActive ? 'text-violet-700' : 'text-gray-900'}`}>{item.name}</p>
                                                                {item.description && <p className={`text-xs mt-1 leading-snug ${isActive ? 'text-violet-600' : 'text-gray-500'}`}>{item.description}</p>}
                                                            </div>
                                                        </Link>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Enterprise Link */}
                                <div>
                                    <Link href="/de/enterprise" className="group flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2">
                                        Enterprise
                                        <span className="absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 w-0 group-hover:w-full" />
                                    </Link>
                                </div>

                                {/* Blog Link */}
                                <div>
                                    <Link href="/de/blog" className="group flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2">
                                        Blog
                                        <span className="absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 w-0 group-hover:w-full" />
                                    </Link>
                                </div>

                                {/* Contact Numbers */}
                                {contactItems.map((item) => (
                                    <a key={item.name} href={item.href} className="flex items-center gap-2 text-white/70 transition-colors hover:text-white cursor-pointer">
                                        {item.flag && <span className="text-sm">{item.flag}</span>}
                                        {item.icon && <item.icon className="h-4 w-4" />}
                                        <span className="text-sm">{item.name}</span>
                                    </a>
                                ))}

                                <div className="ml-2 flex items-center gap-3">
                                    {renderButton(PRICING_PATH, 'Preise')}
                                    {renderButton(SIGN_IN_PATH, 'Anmelden', true, true)}
                                    {renderButton(BOOK_DEMO_PATH, 'Demo buchen', false, false)}
                                </div>
                            </div>

                            {/* Mobile Menu Toggle */}
                            <div>
                                <button type="button" className="rounded-lg border border-white/15 bg-white/5 p-2 text-white backdrop-blur-sm transition-all hover:bg-white/10 active:scale-95 cursor-pointer lg:hidden" onClick={toggleMenu} aria-label={isMenuOpen ? 'Menü schließen' : 'Menü öffnen'} aria-expanded={isMenuOpen}>
                                    {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className={`fixed inset-0 z-30 overflow-y-auto bg-gradient-to-br from-[#2c3e5f]/95 via-[#4a3d6f]/95 to-[#6b4c7f]/95 backdrop-blur-xl lg:hidden ${MOBILE_MENU_PADDING_TOP}`}>
                    <div className="container px-4 py-6">
                        <nav className="space-y-6">
                            <Link href="/de" className="block border-b border-white/10 py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                                Startseite
                            </Link>

                            {/* Products Section */}
                            <div className="border-b border-white/10 pb-4">
                                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">Produkte</div>
                                <div className="space-y-4">
                                    {Object.entries(productsMenuItems).map(([category, items]) => (
                                        <div key={category} className="pb-2">
                                            <div className="mb-2 text-sm font-semibold text-white/80">{category}</div>
                                            <div className="space-y-2">
                                                {items.map((item: MenuItem) => (
                                                    <Link key={item.name} href={item.href} className="flex items-start gap-3 rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                                                        {item.icon && <item.icon className="h-4 w-4 flex-shrink-0 mt-0.5" />}
                                                        <div className="flex-1">
                                                            <span className="text-sm block font-medium">{item.name}</span>
                                                            {item.description && <span className="text-xs text-white/50 block mt-1">{item.description}</span>}
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Industries Section */}
                            <div className="border-b border-white/10 pb-4">
                                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">Branchen</div>
                                <div className="space-y-2">
                                    {industriesItems.map((item) => (
                                        <Link key={item.name} href={item.href} className="flex items-start gap-3 rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                                            {item.icon && <item.icon className="h-4 w-4 flex-shrink-0 mt-0.5" />}
                                            <div className="flex-1">
                                                <span className="text-sm block font-medium">{item.name}</span>
                                                {item.description && <span className="text-xs text-white/50 block mt-1">{item.description}</span>}
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Enterprise Link */}
                            <div className="border-b border-white/10 pb-4">
                                <Link href="/de/enterprise" className="block py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                                    Enterprise
                                </Link>
                            </div>

                            {/* Blog Link */}
                            <div className="border-b border-white/10 pb-4">
                                <Link href="/de/blog" className="block py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                                    Blog
                                </Link>
                            </div>

                            {/* Language Switcher */}
                            <div className="border-b border-white/10 pb-4">
                                <Link href="/" className="block py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                                    English
                                </Link>
                            </div>

                            {/* Contact Numbers */}
                            {contactItems.map((item) => (
                                <a key={item.name} href={item.href} className="flex w-full items-center gap-3 border-b border-white/10 py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                                    {item.flag && <span className="text-sm">{item.flag}</span>}
                                    {item.icon && <item.icon className="h-5 w-5" />}
                                    {item.name}
                                </a>
                            ))}

                            <div className="mt-6 border-t border-white/10 pt-6">
                                <div className="flex flex-col gap-4">
                                    {renderButton(PRICING_PATH, 'Preise')}
                                    {renderButton(SIGN_IN_PATH, 'Anmelden', true, true)}
                                    {renderButton(BOOK_DEMO_PATH, 'Demo buchen', false, false)}
                                </div>
                            </div>
                        </nav>
                    </div>
                </div>
            )}
        </>
    );
}
