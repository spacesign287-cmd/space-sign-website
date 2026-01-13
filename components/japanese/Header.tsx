'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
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
    { name: '会計・税務', href: '/ja-jp/industries/accounting-and-tax', icon: Calculator, description: '時間を節約し、コンプライアンス要件をサポートします。' },
    { name: '建設業', href: '/ja-jp/industries/construction', icon: Hammer, description: 'デジタル契約ワークフローを構築します。' },
    { name: '教育', href: '/ja-jp/industries/education', icon: GraduationCap, description: '学生と従業員の書類作業を加速化します。' },
    { name: '政府', href: '/ja-jp/industries/government', icon: Building2, description: '行政体験を再構築します。' },
    { name: 'ヘルスケア', href: '/ja-jp/industries/healthcare', icon: Heart, description: 'ケア全体を通じてシームレスな患者体験を提供します。' },
    { name: 'IT/オペレーション', href: '/ja-jp/industries/it-operations', icon: Laptop, description: 'テクノロジーに投資して会社の未来に備えます。' },
    { name: '法務', href: '/ja-jp/industries/legal', icon: Scale, description: 'シームレスなデジタル契約で組織を支援します。' },
    { name: 'ライフサイエンス', href: '/ja-jp/industries/life-sciences', icon: Microscope, description: 'コンプライアンス義務を満たしながら効率的に運営します。' },
    { name: '非営利', href: '/ja-jp/industries/nonprofit', icon: HandHeart, description: '自動化されたプロセスでインパクトを加速します。' },
    { name: '不動産', href: '/ja-jp/industries/real-estate', icon: Home, description: '1つの場所で全ての不動産取引を管理します。' },
    { name: '運輸', href: '/ja-jp/industries/transportation', icon: Truck, description: '物流とオペレーションを簡素化します。' },
    { name: 'インフラ', href: '/ja-jp/industries/infrastructure', icon: Briefcase, description: 'インフラプロジェクトを効率的に構築・管理します。' },
    { name: '防衛', href: '/ja-jp/industries/defense', icon: Shield, description: '防衛業務を安全に効率化します。' },
    { name: '海運', href: '/ja-jp/industries/marine', icon: Anchor, description: 'デジタルソリューションで海事業務を遂行します。' },
    { name: '石油・ガス', href: '/ja-jp/industries/oil-and-gas', icon: Fuel, description: 'エネルギー産業の業務を最適化します。' },
    { name: 'ホスピタリティ', href: '/ja-jp/industries/hospitality', icon: Hotel, description: 'シームレスなワークフローでゲスト体験を向上します。' },
];

const productsMenuItems: { [key: string]: MenuItem[] } = {
    'プラットフォーム': [
        { name: '電子署名', href: '/ja-jp/products/e-signature', icon: Signature, description: '電子文書を簡単に送信、署名、管理できます。' },
        { name: '電子公証', href: '/ja-jp/products/e-notarization', icon: Computer, description: '文書を便利かつ安全にデジタル公証できます。' },
        { name: 'インテリジェント契約管理', href: '/ja-jp/products/iam', icon: TrendingUp, description: 'AI駆動ツールで契約プロセスを最適化します。' },
        { name: 'AIドキュメントインテリジェンス', href: '/ja-jp/products/ai-document-intelligence', icon: Sparkles, description: 'PACE AIでメタデータ抽出、文書との対話、条項分析ができます。' },
    ],
    'ソリューション': [
        { name: 'ユースケース', href: '/ja-jp/industries', icon: Lamp, description: '一般的なビジネスプロセス向けの事前構築ワークフローとテンプレート' },
        { name: '比較', href: '/ja-jp/products/comparison', icon: Laptop, description: 'SpaceSignと他の電子署名・デジタル公証ソリューションを比較' },
        { name: 'DocuSignとの比較', href: '/ja-jp/vs/docusign', icon: Laptop, description: 'Space Sign vs DocuSign：より良いAI、より低いコスト' },
    ],
};

export default function JapaneseHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [showIndustries, setShowIndustries] = useState(false);
    const [hoveredIndustries, setHoveredIndustries] = useState(false);
    const [showProducts, setShowProducts] = useState(false);
    const [hoveredProducts, setHoveredProducts] = useState(false);
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [activeProductCategory, setActiveProductCategory] = useState<string>('プラットフォーム');
    const SIGN_IN_PATH = 'https://sign.spaceaiapp.com/signin';
    const PRICING_PATH = '/ja-jp/pricing';
    const BOOK_DEMO_PATH = '/ja-jp/request-a-demo';
    const pathname = usePathname();

    // Helper function to check if current path matches menu item
    const isActivePath = (itemHref: string) => {
        if (pathname === itemHref) return true;
        // Check if current path starts with item href (for sub-routes)
        if (pathname.startsWith(itemHref) && itemHref !== '/ja-jp') return true;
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
                {/* Glow & border effects */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 rounded-lg border border-white/20 [mask-image:linear-gradient(to_bottom,black,transparent)]"></div>
                    <div className="absolute inset-0 rounded-lg border border-white/40 [mask-image:linear-gradient(to_top,transparent,black)]"></div>
                    <div className="absolute inset-0 rounded-lg shadow-[0_0_10px_rgb(140,69,255,.7)_inset]"></div>
                </div>

                <span className="relative z-10">{text}</span>
            </button>
        );

        return isExternal ? (
            <a
                href={href}
                className="w-full lg:w-auto"
                onClick={() => setIsMenuOpen(false)}
                target="_blank"
                rel="noopener noreferrer"
            >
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
                        <div
                            className={`flex flex-1 items-center justify-between rounded-2xl lg:border lg:border-white lg:p-2.5 ${scrolled ? 'lg:backdrop-blur-xl' : 'lg:backdrop-blur-md'
                                }`}
                        >
                            {/* Logo */}
                            <div className="flex items-center">
                                <Link
                                    href="/ja-jp"
                                    className="flex items-center rounded-lg px-1 py-1 transition-colors hover:bg-white/5 cursor-pointer"
                                    aria-label="ホーム"
                                >
                                    <Image
                                        src="/images/logo.jpg"
                                        alt="Space Sign"
                                        width={40}
                                        height={40}
                                        className="h-10 w-10 object-contain"
                                    />
                                    <span className="ml-0.1 text-2xl font-bold text-white">SPACE-SIGN</span>
                                </Link>
                            </div>

                            {/* Desktop: Products + Industries Dropdown + Contact Numbers + Buttons */}
                            <div className="hidden items-center gap-4 lg:flex" ref={dropdownRef}>

                                {/* Products Dropdown */}
                                <div
                                    className="relative group"
                                    onMouseEnter={handleProductsMouseEnter}
                                    onMouseLeave={handleProductsMouseLeave}
                                >
                                    <Link
                                        href="/ja-jp/products/e-signature"
                                        className="flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2"
                                        onClick={() => {
                                            setShowProducts(false);
                                            setHoveredProducts(false);
                                        }}
                                    >
                                        製品
                                        <div className={`transition-transform duration-200 ${showProducts ? 'rotate-180' : ''}`}>
                                            <ChevronDown className="w-4 h-4" />
                                        </div>
                                        <span
                                            className={`absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 ${hoveredProducts ? 'w-full' : 'w-0'
                                                }`}
                                        />
                                    </Link>

                                    {/* Products Dropdown Menu */}
                                    {showProducts && (
                                        <div
                                            className="absolute top-full left-0 mt-2 w-[720px] max-w-screen-lg rounded-2xl bg-white shadow-2xl shadow-blue-500/10 border border-slate-100 z-50 overflow-hidden"
                                            onMouseEnter={() => {
                                                if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                                            }}
                                            onMouseLeave={handleProductsMouseLeave}
                                        >
                                            <div className="flex">
                                                {/* Left: categories */}
                                                <div className="w-[220px] flex-shrink-0 bg-white p-4 border-r border-gray-200">
                                                    <div className="space-y-1">
                                                        {Object.keys(productsMenuItems).map((category) => (
                                                            <button
                                                                key={category}
                                                                onMouseEnter={() => setActiveProductCategory(category)}
                                                                className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold transition-colors flex items-center justify-between ${activeProductCategory === category
                                                                        ? 'bg-violet-50 text-violet-700'
                                                                        : 'text-gray-600 hover:bg-gray-100'
                                                                    }`}
                                                            >
                                                                <span>{category}</span>
                                                                <ChevronRight className={`w-4 h-4 transition-opacity duration-200 ${activeProductCategory === category ? 'opacity-100' : 'opacity-0'}`} />
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Right: items for active category */}
                                                <div className="flex-1 p-6 bg-white">
                                                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                                                        {productsMenuItems[activeProductCategory]?.map((item: MenuItem) => {
                                                            const isActive = isActivePath(item.href);
                                                            return (
                                                            <Link
                                                                key={item.name}
                                                                href={item.href}
                                                                className={`group flex items-start gap-4 p-3 rounded-lg transition-colors ${isActive ? 'bg-violet-100 border-l-4 border-violet-600' : 'hover:bg-blue-100/75 hover:border'}`}
                                                                onClick={() => {
                                                                    setShowProducts(false);
                                                                    setHoveredProducts(false);
                                                                }}
                                                            >
                                                                {item.icon && (
                                                                    <item.icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isActive ? 'text-violet-600' : 'text-gray-500 group-hover:text-violet-600'}`} />
                                                                )}
                                                                <div>
                                                                    <p className={`text-sm font-semibold ${isActive ? 'text-violet-700' : 'text-gray-900'}`}>{item.name}</p>
                                                                    {item.description && (
                                                                        <p className={`text-xs mt-1 leading-snug ${isActive ? 'text-violet-600' : 'text-gray-500'}`}>{item.description}</p>
                                                                    )}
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
                                <div
                                    className="relative group"
                                    onMouseEnter={handleIndustriesMouseEnter}
                                    onMouseLeave={handleIndustriesMouseLeave}
                                >
                                    <Link
                                        href="/ja-jp/industries"
                                        className="flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2"
                                        onClick={() => {
                                            setShowIndustries(false);
                                            setHoveredIndustries(false);
                                        }}
                                    >
                                        業界
                                        <div className={`transition-transform duration-200 ${showIndustries ? 'rotate-180' : ''}`}>
                                            <ChevronDown className="w-4 h-4" />
                                        </div>
                                        <span
                                            className={`absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 ${hoveredIndustries ? 'w-full' : 'w-0'
                                                }`}
                                        />
                                    </Link>

                                    {/* Industries Dropdown Menu */}
                                    {showIndustries && (
                                        <div
                                            className="absolute top-full left-0 mt-2 w-[900px] max-w-screen-lg rounded-2xl bg-white shadow-2xl shadow-blue-500/10 border border-slate-100 z-50 overflow-hidden"
                                            onMouseEnter={() => {
                                                if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                                            }}
                                            onMouseLeave={handleIndustriesMouseLeave}
                                        >
                                            <div className="p-6">
                                                <div className="grid grid-cols-4 gap-x-6 gap-y-2 max-h-[500px] overflow-y-auto">
                                                    {industriesItems.map((item) => {
                                                        const isActive = isActivePath(item.href);
                                                        return (
                                                        <Link
                                                            key={item.name}
                                                            href={item.href}
                                                            className={`group flex items-start gap-4 p-3 rounded-lg transition-colors cursor-pointer ${isActive ? 'bg-violet-100 border-l-4 border-violet-600' : 'hover:bg-blue-100/75 hover:border'}`}
                                                            onClick={() => {
                                                                setShowIndustries(false);
                                                                setHoveredIndustries(false);
                                                            }}
                                                        >
                                                            {item.icon && (
                                                                <item.icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isActive ? 'text-violet-600' : 'text-gray-500 group-hover:text-violet-600'}`} />
                                                            )}
                                                            <div>
                                                                <p className={`text-sm font-semibold ${isActive ? 'text-violet-700' : 'text-gray-900'}`}>{item.name}</p>
                                                                {item.description && (
                                                                    <p className={`text-xs mt-1 leading-snug ${isActive ? 'text-violet-600' : 'text-gray-500'}`}>{item.description}</p>
                                                                )}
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
                                    <Link
                                        href="/ja-jp/enterprise"
                                        className="group flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2"
                                    >
                                        エンタープライズ
                                        <span className="absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 w-0 group-hover:w-full" />
                                    </Link>
                                </div>

                                {/* Blog Link */}
                                <div>
                                    <Link
                                        href="/ja-jp/blog"
                                        className="group flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2"
                                    >
                                        ブログ
                                        <span className="absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 w-0 group-hover:w-full" />
                                    </Link>
                                </div>

                                {/* Contact Numbers */}
                                {contactItems.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className="flex items-center gap-2 text-white/70 transition-colors hover:text-white cursor-pointer"
                                    >
                                        {item.flag && <span className="text-sm">{item.flag}</span>}
                                        {item.icon && <item.icon className="h-4 w-4" />}
                                        <span className="text-sm">{item.name}</span>
                                    </a>
                                ))}

                                <div className="ml-2 flex items-center gap-3">
                                    {renderButton(PRICING_PATH, '料金')}
                                    {renderButton(SIGN_IN_PATH, 'ログイン', true, true)}
                                    {renderButton(BOOK_DEMO_PATH, 'デモ予約', false, false)}
                                </div>
                            </div>

                            {/* Mobile Menu Toggle */}
                            <div>
                                <button
                                    type="button"
                                    className="rounded-lg border border-white/15 bg-white/5 p-2 text-white backdrop-blur-sm transition-all hover:bg-white/10 active:scale-95 cursor-pointer lg:hidden"
                                    onClick={toggleMenu}
                                    aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
                                    aria-expanded={isMenuOpen}
                                >
                                    {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div
                    className={`fixed inset-0 z-30 overflow-y-auto bg-gradient-to-br from-[#2c3e5f]/95 via-[#4a3d6f]/95 to-[#6b4c7f]/95 backdrop-blur-xl lg:hidden ${MOBILE_MENU_PADDING_TOP}`}
                >
                    <div className="container px-4 py-6">
                        <nav className="space-y-6">
                            <Link
                                href="/ja-jp"
                                className="block border-b border-white/10 py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                ホーム
                            </Link>

                            {/* Products Section */}
                            <div className="border-b border-white/10 pb-4">
                                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">
                                    製品
                                </div>
                                <div className="space-y-4">
                                    {Object.entries(productsMenuItems).map(([category, items]) => (
                                        <div key={category} className="pb-2">
                                            <div className="mb-2 text-sm font-semibold text-white/80">{category}</div>
                                            <div className="space-y-2">
                                                {items.map((item: MenuItem) => (
                                                    <Link
                                                        key={item.name}
                                                        href={item.href}
                                                        className="flex items-start gap-3 rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                                                        onClick={() => setIsMenuOpen(false)}
                                                    >
                                                        {item.icon && <item.icon className="h-4 w-4 flex-shrink-0 mt-0.5" />}
                                                        <div className="flex-1">
                                                            <span className="text-sm block font-medium">{item.name}</span>
                                                            {item.description && (
                                                                <span className="text-xs text-white/50 block mt-1">{item.description}</span>
                                                            )}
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
                                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">
                                    業界
                                </div>
                                <div className="space-y-2">
                                    {industriesItems.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className="flex items-start gap-3 rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            {item.icon && <item.icon className="h-4 w-4 flex-shrink-0 mt-0.5" />}
                                            <div className="flex-1">
                                                <span className="text-sm block font-medium">{item.name}</span>
                                                {item.description && (
                                                    <span className="text-xs text-white/50 block mt-1">{item.description}</span>
                                                )}
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Enterprise Link */}
                            <div className="border-b border-white/10 pb-4">
                                <Link
                                    href="/ja-jp/enterprise"
                                    className="block py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    エンタープライズ
                                </Link>
                            </div>

                            {/* Blog Link */}
                            <div className="border-b border-white/10 pb-4">
                                <Link
                                    href="/ja-jp/blog"
                                    className="block py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    ブログ
                                </Link>
                            </div>

                            {/* Language Switcher */}
                            <div className="border-b border-white/10 pb-4">
                                <Link
                                    href="/"
                                    className="block py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    English
                                </Link>
                            </div>

                            {/* Contact Numbers */}
                            {contactItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="flex w-full items-center gap-3 border-b border-white/10 py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.flag && <span className="text-sm">{item.flag}</span>}
                                    {item.icon && <item.icon className="h-5 w-5" />}
                                    {item.name}
                                </a>
                            ))}

                            <div className="mt-6 border-t border-white/10 pt-6">
                                <div className="flex flex-col gap-4">
                                    {renderButton(PRICING_PATH, '料金')}
                                    {renderButton(SIGN_IN_PATH, 'ログイン', true, true)}
                                    {renderButton(BOOK_DEMO_PATH, 'デモ予約', false, false)}
                                </div>
                            </div>
                        </nav>
                    </div>
                </div>
            )}
        </>
    );
}
