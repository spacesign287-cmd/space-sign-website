'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronRight, Menu, Phone, X, ChevronDown, Home, Building2, GraduationCap, Heart, Truck, Hammer, Shield, Anchor, Ship, Fuel, Hotel, Calculator, Users, Briefcase, DollarSign, Laptop, Scale, Microscope, Factory, HandHeart, HeartHandshake, ShoppingCart, ShoppingBag, TrendingUp, Signature, Computer, User2Icon, Lamp, Sparkles, Mail, MapPin, Newspaper, Layers, Network, BookOpen, Compass, Code2, HelpCircle, LifeBuoy, Wrench, Plug, Grid2x2, GitCompareArrows, History, Video, Plane, Warehouse, Pickaxe, Workflow, Eye } from 'lucide-react';import PhoneSelector from './PhoneSelector';
import LanguageSelector from './LanguageSelector';

interface MenuItem {
  name: string;
  href: string;
  icon?: React.ElementType;
  flag?: string;
  isScrollLink?: boolean;
  description?: string;
}

const industriesItems: MenuItem[] = [
  { name: 'Accounting and Tax', href: '/industries/accounting-and-tax', icon: Calculator, description: 'Automate client sign-offs and support your compliance requirements.' },
  { name: 'Construction', href: '/industries/construction', icon: Hammer, description: 'Build digital agreement workflows.' },
  { name: 'Education', href: '/industries/education', icon: GraduationCap, description: 'Speed up paperwork for students and staff.' },
  //{ name: 'Financial Services', href: '/industries/financial-services', icon: DollarSign, description: 'Modernize financial services with digital agreements.' },
  { name: 'Government', href: '/industries/government', icon: Building2, description: 'Reimagine government experiences.' },
  { name: 'Healthcare', href: '/industries/healthcare', icon: Heart, description: 'Deliver a seamless patient journey across the care continuum.' },
  //{ name: 'Human Resources', href: '/industries/human-resources', icon: Users, description: 'Invest in your people to empower your business.' },
  //{ name: 'Insurance', href: '/industries/insurance', icon: Shield, description: 'Transform insurance with digital agreements.' },
  { name: 'IT/Operations', href: '/industries/it-operations', icon: Laptop, description: 'Future-proof your company by investing in your technology.' },
  { name: 'Legal', href: '/industries/legal', icon: Scale, description: 'Power your organization with seamless digital agreements.' },
  { name: 'Life Sciences', href: '/industries/life-sciences', icon: Microscope, description: 'Operate more efficiently while meeting your compliance obligations.' },
  //{ name: 'Manufacturing', href: '/industries/manufacturing', icon: Factory, description: 'Digitally transform contracting along the value chain.' },
  { name: 'Nonprofit', href: '/industries/nonprofit', icon: HandHeart, description: 'Accelerate impact with automated processes.' },
  //{ name: 'Procurement', href: '/industries/procurement', icon: ShoppingCart, description: 'Transform the source-to-pay process.' },
  { name: 'Real Estate', href: '/industries/real-estate', icon: Home, description: 'Manage your real estate transactions all in one place.' },
  { name: 'Marketing', href: '/markets', icon: TrendingUp, description: 'Sign creator, agency, media, and sponsorship agreements faster.' },
//  { name: 'Sales', href: '/industries/sales', icon: TrendingUp, description: 'Accelerate your sales cycle with digital agreements.' },
   { name: 'Transportation', href: '/industries/transportation', icon: Truck, description: 'Streamline logistics and operations.' },
  { name: 'Supply Chains', href: '/industries/supply-chains', icon: Network, description: 'Automate supplier, logistics, and vendor agreements.' },
  { name: 'Infrastructure', href: '/industries/infrastructure', icon: Briefcase, description: 'Build and manage infrastructure projects efficiently.' },
  { name: 'Defense', href: '/industries/defense', icon: Shield, description: 'Secure and streamline defense operations.' },
  { name: 'Marine', href: '/industries/marine', icon: Anchor, description: 'Navigate maritime operations with digital solutions.' },
  { name: 'Ports & Terminals', href: '/industries/ports', icon: Ship, description: 'Digitize berth, cargo, customs, and terminal agreements.' },
  { name: 'Oil & Gas', href: '/industries/oil-and-gas', icon: Fuel, description: 'Optimize energy sector operations.' },
  { name: 'Mining & Metals', href: '/industries/mining', icon: Pickaxe, description: 'Digitize site, safety, and supplier documents.' },
  { name: 'Hospitality', href: '/industries/hospitality', icon: Hotel, description: 'Enhance guest experiences with seamless workflows.' },
  { name: 'Airports, Stations & Malls', href: '/industries/airports-stations-shopping-malls', icon: Plane, description: 'Digitize concession, lease, and vendor agreements.' },
  { name: 'Warehouse Operations', href: '/industries/warehouse-operations', icon: Warehouse, description: 'Digitize receiving, supplier, safety, and compliance documents.' },
  { name: 'Business Processes', href: '/industries/business-processes', icon: Workflow, description: 'Automate intake, approvals, AI review, signatures, and audit trails.' },
  { name: 'Social Processes', href: '/industries/social-processes', icon: HeartHandshake, description: 'Digitize consents, program enrollment, and public sector agreements.' },
];

const productsMenuItems: { [key: string]: MenuItem[] } = {
  Platform: [
    { name: 'Electronic Signature Software', href: '/electronic-signature-software', icon: Signature, description: 'Best electronic signature software with AI-powered contract analysis.' },
    { name: 'eSign PDF Tool', href: '/esign-pdf', icon: Signature, description: 'Free online PDF signing tool. Upload, sign, download in 30 seconds.' },
    { name: 'Online Notary Services', href: '/online-notary-services', icon: Computer, description: 'Remote online notarization (RON) with licensed notaries 24/7.' },
    { name: 'Intelligent Agreement Management', href: '/products/iam', icon: TrendingUp, description: 'Optimize your agreement processes with AI-powered tools.' },
    { name: 'AI Document Intelligence', href: '/products/ai-document-intelligence', icon: Sparkles, description: 'Extract metadata, chat with docs, analyze clauses with PACE AI.' },
    { name: 'Artificial Intelligence', href: '/features/artificial-intelligence', icon: Sparkles, description: 'See how AI review, document chat, and signing work together.' },
    { name: 'Integration Capabilities', href: '/features/integration-capabilities', icon: Plug, description: 'Connect SpaceSign to your ERP, CRM, APIs, and tools.' },
    { name: 'Microsoft 365 Integration', href: '/features/microsoft-365-integration', icon: Grid2x2, description: 'Sign and approve agreements inside Outlook, Teams, SharePoint, and Word.' },
    { name: 'Agreement Visualization', href: '/features/agreement-visualization', icon: Eye, description: 'See every agreement come to life as a live, visual model.' },
    { name: 'Agreement Digital Twin', href: '/features/digital-twin', icon: GitCompareArrows, description: 'Turn contracts into living models that track obligations, risk, and renewals.' },
    { name: 'Timeline', href: '/features/timeline', icon: History, description: 'Trace the laws and technology that made e-signatures enforceable and trusted.' },
  ],
  Solutions:[
    { name: 'Platform Libraries', href: '/features/libraries', icon: Layers, description: 'Combine six built-in libraries into one agreement workflow.' },
    { name: 'Customer Experience', href: '/customer-experience', icon: Heart, description: 'Delight customers with personalized signing experiences.' },
    { name: 'Use Cases', href: '/industries', icon: Lamp, description: 'Pre-built workflows and templates for common business processes' },
    { name: 'AI Trust', href: '/ai-trust', icon: Shield, description: 'Read about how we design, validate, and secure our AI systems.' },
    { name: 'Newsroom', href: '/newsroom', icon: Newspaper, description: 'Latest news, press releases, and announcements from SpaceSign.' },
    { name: 'Getting Started', href: '/getting-started', icon: Compass, description: 'Learn the basics, sign your first document, and level up with AI.' },
    { name: 'Videos', href: '/videos', icon: Video, description: 'Watch product demos, tutorials, and AI document analysis walkthroughs.' },
    { name: 'White Papers', href: '/resources/white-papers', icon: BookOpen, description: 'Research on e-signatures, AI review, compliance, and agreement automation.' },
    { name: 'Help Center', href: '/help', icon: HelpCircle, description: 'Find product docs, tutorials, guides, and API references.' },
  ],
  Comparison: [
    { name: 'Comparison', href: '/products/comparison', icon: Laptop, description: 'Compare SpaceSign with other e-signature and digital notarization solutions' },
    { name: 'vs DocuSign', href: '/vs/docusign', icon: Laptop, description: 'Space Sign vs DocuSign: Better AI, lower cost comparison' },
    { name: 'vs PandaDoc', href: '/vs/pandadoc', icon: Laptop, description: 'Space Sign vs PandaDoc: Better AI, lower cost comparison' },
    { name: 'vs Ironclad', href: '/vs/ironclad', icon: Laptop, description: 'Space Sign vs Ironclad: Better AI, lower cost comparison' },
    { name: 'vs Adobe Sign', href: '/vs/adobe-sign', icon: Laptop, description: 'Space Sign vs Adobe Sign: Better AI, lower cost comparison' },
  ]
};

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showIndustries, setShowIndustries] = useState(false);
  const [hoveredIndustries, setHoveredIndustries] = useState(false);
  const [showProducts, setShowProducts] = useState(false);
  const [hoveredProducts, setHoveredProducts] = useState(false);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [activeProductCategory, setActiveProductCategory] = useState<string>('Platform');
  const SIGN_IN_PATH = 'https://sign.pmspace.ai/signin';
  const PRICING_PATH = '/pricing';
  const BOOK_DEMO_PATH = '/request-a-demo';

  // Helper function to check if a path is active
  const isActivePath = (href: string) => {
    if (!pathname) return false;
    // Exact match
    if (pathname === href) return true;
    // For paths that might have trailing slashes or sub-routes
    if (href !== '/' && pathname.startsWith(href)) return true;
    // Special case for e-signature (multiple URLs point to same page)
    if (href === '/products/e-signature' && pathname === '/electronic-signature-software') return true;
    // Special case for notary services
    if (href === '/products/e-notarization' && pathname === '/online-notary-services') return true;
    if (href === '/online-notary-services' && pathname === '/products/e-notarization') return true;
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
      // Create meaningful aria-label based on button text
    const ariaLabels: { [key: string]: string } = {
      'Pricing': 'View SpaceSign pricing plans',
      'Sign In': 'Sign in to SpaceSign platform',
      'Book a demo': 'Book a live demo of SpaceSign',
    };

    const buttonContent = (
      <button
        className={`relative w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-bold text-white shadow-[0_0_12px_#8c45ff] transition-all duration-300 hover:shadow-[0_0_20px_#8c45ff] hover:scale-105 active:scale-95 lg:w-auto ${
          isPrimary
            ? 'bg-gradient-to-b from-[#190d2e] to-[#4a208a]'
            : 'border border-white/40 bg-transparent'
        }`}
        aria-label={ariaLabels[text] || text}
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
        className={`fixed inset-x-0 top-0 z-50 py-3 transition-all duration-300 ${
          scrolled || isMenuOpen
            ? 'bg-gradient-to-r from-[#2c3e5f] via-[#4a3d6f] to-[#6b4c7f] backdrop-blur-xl'
            : 'bg-gradient-to-r from-[#2c3e5f]/95 via-[#4a3d6f]/95 to-[#6b4c7f]/95 backdrop-blur-lg'
        }`}
      >
        <div className="container mx-auto max-w-[1400px] px-4">
          <div className="flex items-center gap-6">
            <div
              className={`flex flex-1 items-center justify-between rounded-2xl lg:border lg:border-white lg:p-2.5 ${
                scrolled ? 'lg:backdrop-blur-xl' : 'lg:backdrop-blur-md'
              }`}
            >
              {/* Logo */}
              <div className="flex items-center">
                <Link
                  href="/"
                  className="flex items-center rounded-lg px-1 py-1 transition-colors hover:bg-white/5 cursor-pointer"
                  aria-label="SpaceSign Home - AI-powered electronic signature platform"
                >
                  <Image
                    src="/images/logo.jpg"
                    alt="SpaceSign logo - AI-powered electronic signature software"
                    width={40}
                    height={40}
                    className="h-10 w-10 object-contain"
                  />
                  <span className="ml-0.1 text-2xl font-bold text-white">SPACE-SIGN</span>
                </Link>
              </div>

              {/* Desktop: Products + Industries Dropdown + Contact Numbers + Buttons */}
              <div className="hidden items-center gap-4 lg:flex" ref={dropdownRef}>
                
                <div
    className="relative group"
    onMouseEnter={handleProductsMouseEnter}
    onMouseLeave={handleProductsMouseLeave}
    >
    {/* Click navigates to /products */}
   <Link
    href="/products/e-signature"
    className="flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2"
    onClick={() => {
      setShowProducts(false);
      setHoveredProducts(false);
    }}
   >
    Products
    <div className={`transition-transform duration-200 ${showProducts ? 'rotate-180' : ''}`}>
      <ChevronDown className="w-4 h-4" />
    </div>
    <span
      className={`absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 ${
        hoveredProducts ? 'w-full' : 'w-0'
      }`}
    />
   </Link>

   {/* Hover dropdown (same as before) */}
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
                className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold transition-colors flex items-center justify-between ${
                  activeProductCategory === category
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
                className={`group flex items-start gap-4 p-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-violet-100 border-l-4 border-violet-600' 
                    : 'hover:bg-blue-100/75 hover:border'
                }`}
                onClick={() => {
                  setShowProducts(false);
                  setHoveredProducts(false);
                }}
              >
                {item.icon && (
                  <item.icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                    isActive 
                      ? 'text-violet-600' 
                      : 'text-gray-500 group-hover:text-violet-600'
                  }`} />
                )}
                <div>
                  <p className={`text-sm font-semibold ${
                    isActive ? 'text-violet-700' : 'text-gray-900'
                  }`}>{item.name}</p>
                  {item.description && (
                    <p className={`text-xs mt-1 leading-snug ${
                      isActive ? 'text-violet-600' : 'text-gray-500'
                    }`}>{item.description}</p>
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
   {/* Click navigates to /industries */}
   <Link
    href="/industries"
    className="flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2"
    onClick={() => {
      setShowIndustries(false);
      setHoveredIndustries(false);
    }}
    >
    Industries
    <div className={`transition-transform duration-200 ${showIndustries ? 'rotate-180' : ''}`}>
      <ChevronDown className="w-4 h-4" />
    </div>
    <span
      className={`absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 ${
        hoveredIndustries ? 'w-full' : 'w-0'
      }`}
    />
    </Link>

   {/* Hover dropdown (same as before) */}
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
              className={`group flex items-start gap-4 p-3 rounded-lg transition-colors cursor-pointer ${
                isActive 
                  ? 'bg-violet-100 border-l-4 border-violet-600' 
                  : 'hover:bg-blue-100/75 hover:border'
              }`}
              onClick={() => {
                setShowIndustries(false);
                setHoveredIndustries(false);
              }}
            >
              {item.icon && (
                <item.icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                  isActive 
                    ? 'text-violet-600' 
                    : 'text-gray-500 group-hover:text-violet-600'
                }`} />
              )}
              <div>
                <p className={`text-sm font-semibold ${
                  isActive ? 'text-violet-700' : 'text-gray-900'
                }`}>{item.name}</p>
                {item.description && (
                  <p className={`text-xs mt-1 leading-snug ${
                    isActive ? 'text-violet-600' : 'text-gray-500'
                  }`}>{item.description}</p>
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
                    href="/enterprise"
                    className="group flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2"
                  >
                    Enterprise
                    <span className="absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 w-0 group-hover:w-full" />
                  </Link>
                </div>

                {/* Blog Link */}
                <div>
                  <Link
                    href="/blog"
                    className="group flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2"
                  >
                    Blog
                    <span className="absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 w-0 group-hover:w-full" />
                  </Link>
                </div>

                {/* Tool Link */}
                <div>
                  <Link
                    href="/tools"
                    className="group flex items-center gap-1 text-white/70 transition-colors hover:text-white cursor-pointer relative py-2"
                  >
                    Tools
                    <span className="absolute bottom-0 left-0 h-0.5 bg-white/70 transition-all duration-300 w-0 group-hover:w-full" />
                  </Link>
                </div>

                {/* Phone Selector */}
                <PhoneSelector locale="en" />

                <div className="ml-2 flex items-center gap-3">
                  {renderButton(PRICING_PATH, 'Pricing', true, false)}
                  {renderButton(SIGN_IN_PATH, 'Sign In', true, true)}
                  {renderButton(BOOK_DEMO_PATH, 'Book a demo', false, false)}
                  <LanguageSelector />
                </div>
              </div>

              {/* Mobile Menu Toggle */}
              <div>
                <button
                  type="button"
                  className="rounded-lg border border-white/15 bg-white/5 p-2 text-white backdrop-blur-sm transition-all hover:bg-white/10 active:scale-95 cursor-pointer lg:hidden"
                  onClick={toggleMenu}
                  aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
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
                href="/"
                className="block border-b border-white/10 py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>

              {/* Products Section */}
              <div className="border-b border-white/10 pb-4">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">
                  Products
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
                  Industries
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
                  href="/enterprise"
                  className="block py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Enterprise
                </Link>
              </div>

              {/* Blog Link */}
              <div className="border-b border-white/10 pb-4">
                <Link
                  href="/blog"
                  className="block py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Blog
                </Link>
              </div>

              {/* Tools Link */}
              <div className="border-b border-white/10 pb-4">
                <Link
                  href="/tools"
                  className="flex items-center gap-2 py-3 text-lg text-white/70 transition-colors hover:text-white cursor-pointer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Tools
                </Link>
              </div>

              {/* Phone Selector Section */}
              <div className="border-b border-white/10 pb-4 flex justify-between items-center">
                <span className="text-sm font-semibold uppercase tracking-wider text-white/60">
                  Contact
                </span>
                <PhoneSelector locale="en" />
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <div className="flex flex-col gap-4">
                  {renderButton(PRICING_PATH, 'Pricing')}
                  {renderButton(SIGN_IN_PATH, 'Sign In', true, true)}
                  {renderButton(BOOK_DEMO_PATH, 'Book a demo', false, false)}
                  <div className="flex justify-center pt-2">
                    <LanguageSelector />
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}