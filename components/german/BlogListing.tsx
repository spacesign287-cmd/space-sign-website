'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Calendar, Clock, ArrowRight, Tag, TrendingUp, BookOpen, Zap, Shield, Code, Building2, Scale, Users, FileText, Globe, Cpu, Lock, Workflow, Database, Cloud, Smartphone, PenTool } from 'lucide-react';

const blogPosts = [
    {
        id: 1,
        slug: 'why-open-source-e-signatures-matter',
        title: 'Warum Open-Source E-Signaturen für Unternehmenssicherheit wichtig sind',
        excerpt: 'Erfahren Sie, warum führende Unternehmen Open-Source E-Signatur-Plattformen gegenüber proprietären Lösungen wählen. Verstehen Sie Transparenz, Auditierbarkeit und echte Datensouveränität.',
        category: 'Sicherheit',
        categoryColor: 'bg-red-100 text-red-700',
        author: 'Sarah Chen',
        authorRole: 'Sicherheitsarchitektin',
        date: '8. Januar 2026',
        readTime: '8 Min. Lesezeit',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
        featured: true,
        tags: ['Open Source', 'Sicherheit', 'Enterprise', 'Compliance'],
        icon: Shield,
    },
    {
        id: 2,
        slug: 'ai-document-analysis-future',
        title: 'Wie KI-Dokumentanalyse die Vertragsprüfung revolutioniert',
        excerpt: 'KI-gestützte Dokumentanalyse kann Verträge in Sekunden statt Stunden prüfen. Erfahren Sie, wie Space Signs KI automatisch Risiken identifiziert, wichtige Klauseln extrahiert und Verbesserungen vorschlägt.',
        category: 'KI & Technologie',
        categoryColor: 'bg-purple-100 text-purple-700',
        author: 'Dr. Michael Ross',
        authorRole: 'KI-Forschungsleiter',
        date: '6. Januar 2026',
        readTime: '12 Min. Lesezeit',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
        featured: true,
        tags: ['KI', 'Machine Learning', 'Vertragsanalyse', 'Automatisierung'],
        icon: Cpu,
    },
    {
        id: 3,
        slug: 'self-hosting-guide-docker',
        title: 'Vollständige Anleitung: Self-Hosting Ihrer E-Signatur-Plattform mit Docker',
        excerpt: 'Schritt-für-Schritt-Tutorial zur Bereitstellung von Space Sign auf Ihrer eigenen Infrastruktur in weniger als 10 Minuten. Ideal für Organisationen, die vollständige Datenkontrolle und DSGVO-Compliance benötigen.',
        category: 'Tutorial',
        categoryColor: 'bg-blue-100 text-blue-700',
        author: 'Alex Kumar',
        authorRole: 'DevOps-Ingenieur',
        date: '4. Januar 2026',
        readTime: '15 Min. Lesezeit',
        image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
        featured: false,
        tags: ['Self-Hosting', 'Docker', 'Tutorial', 'DevOps'],
        icon: Database,
    },
    {
        id: 4,
        slug: 'eidas-esign-compliance-2026',
        title: 'eIDAS und ESIGN Compliance 2026: Was Sie wissen müssen',
        excerpt: 'Navigieren Sie durch die komplexe Welt der E-Signatur-Vorschriften. Dieser umfassende Leitfaden behandelt eIDAS (EU), ESIGN Act (USA), UETA und aufkommende globale Standards.',
        category: 'Compliance',
        categoryColor: 'bg-green-100 text-green-700',
        author: 'Jennifer Walsh',
        authorRole: 'Compliance-Beauftragte',
        date: '2. Januar 2026',
        readTime: '10 Min. Lesezeit',
        image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
        featured: false,
        tags: ['Compliance', 'eIDAS', 'ESIGN', 'Recht', 'Vorschriften'],
        icon: Scale,
    },
    {
        id: 5,
        slug: 'docusign-alternative-comparison',
        title: 'Space Sign vs DocuSign vs Adobe Sign: Vergleich 2026',
        excerpt: 'Ehrlicher, detaillierter Vergleich der führenden E-Signatur-Plattformen. Erfahren Sie, wo Space Sign mit Open-Source-Transparenz, KI-Funktionen und Self-Hosting-Fähigkeiten glänzt.',
        category: 'Vergleich',
        categoryColor: 'bg-orange-100 text-orange-700',
        author: 'David Park',
        authorRole: 'Produktanalyst',
        date: '28. Dezember 2025',
        readTime: '14 Min. Lesezeit',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
        featured: true,
        tags: ['Vergleich', 'DocuSign', 'Adobe Sign', 'Funktionen'],
        icon: TrendingUp,
    },
    {
        id: 6,
        slug: 'legal-validity-esignatures-construction',
        title: 'Rechtsgültigkeit von E-Signaturen im Bauwesen: Vollständiger Leitfaden 2026',
        excerpt: 'Sind E-Signaturen für Bauverträge, Änderungsaufträge und Pfandverzichtserklärungen rechtsverbindlich? Umfassende Analyse des ESIGN Act, UETA und landesspezifischer Vorschriften für Bauprofis.',
        category: 'Branche',
        categoryColor: 'bg-amber-100 text-amber-700',
        author: 'Marcus Sullivan',
        authorRole: 'Baurechtsberater',
        date: '10. Januar 2026',
        readTime: '14 Min. Lesezeit',
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
        featured: true,
        tags: ['Bauwesen', 'Recht', 'Compliance', 'Verträge', 'Änderungsaufträge'],
        icon: Building2,
    },
    {
        id: 7,
        slug: 'automating-change-orders-construction',
        title: 'Automatisierung von Änderungsaufträgen im Bauwesen: 80% Verwaltungszeit sparen',
        excerpt: 'Hören Sie auf, Änderungsauftragsunterschriften nachzujagen. Erfahren Sie, wie führende Auftragnehmer KI-gestützte E-Signaturen verwenden, um Änderungsauftrag-Workflows zu automatisieren und Genehmigungszeiten von Tagen auf Stunden zu reduzieren.',
        category: 'Branche',
        categoryColor: 'bg-amber-100 text-amber-700',
        author: 'Rachel Martinez',
        authorRole: 'Bautechnologie-Expertin',
        date: '10. Januar 2026',
        readTime: '12 Min. Lesezeit',
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
        featured: true,
        tags: ['Bauwesen', 'Automatisierung', 'Änderungsaufträge', 'Workflow', 'Effizienz'],
        icon: Workflow,
    },
    {
        id: 8,
        slug: 'api-integration-best-practices',
        title: 'E-Signatur API-Integration: Best Practices für Entwickler',
        excerpt: 'Erfahren Sie, wie Sie Space Signs REST API in Ihre Anwendungen integrieren. Enthält Codebeispiele, Webhook-Handling und Fehlerbehandlungsstrategien.',
        category: 'Entwickler',
        categoryColor: 'bg-indigo-100 text-indigo-700',
        author: 'Emma Rodriguez',
        authorRole: 'Senior Entwicklerin',
        date: '24. Dezember 2025',
        readTime: '18 Min. Lesezeit',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
        featured: false,
        tags: ['API', 'Entwickler', 'Integration', 'Code', 'REST'],
        icon: Code,
    },
];

const categories = [
    { name: 'Alle Artikel', icon: BookOpen, count: blogPosts.length },
    { name: 'KI & Technologie', icon: Zap, count: blogPosts.filter(p => p.category === 'KI & Technologie').length },
    { name: 'Sicherheit', icon: Shield, count: blogPosts.filter(p => p.category === 'Sicherheit').length },
    { name: 'Compliance', icon: Scale, count: blogPosts.filter(p => p.category === 'Compliance').length },
    { name: 'Entwickler', icon: Code, count: blogPosts.filter(p => p.category === 'Entwickler').length },
    { name: 'Branche', icon: Building2, count: blogPosts.filter(p => p.category === 'Branche').length },
    { name: 'Tutorial', icon: BookOpen, count: blogPosts.filter(p => p.category === 'Tutorial').length },
    { name: 'Vergleich', icon: TrendingUp, count: blogPosts.filter(p => p.category === 'Vergleich').length },
];

export default function GermanBlogListing() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Alle Artikel');

    const featuredPosts = blogPosts.filter(post => post.featured);

    const filteredPosts = blogPosts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesCategory = selectedCategory === 'Alle Artikel' || post.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 py-20 lg:py-28">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }} />
                </div>

                <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>

                <div className="container relative z-10 mx-auto max-w-7xl px-6">
                    <div className="text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
                            <BookOpen className="h-4 w-4" />
                            <span>Space Sign Blog</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            Einblicke und Best Practices für
                            <br />
                            <span className="bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
                                moderne Dokumenten-Workflows
                            </span>
                        </h1>

                        <p className="text-lg sm:text-xl text-purple-200 max-w-3xl mx-auto mb-10">
                            Expertenführung zu E-Signaturen, KI-Dokumentenanalyse, Compliance und dem Aufbau sicherer Vereinbarungs-Workflows. Lernen Sie von Branchenführern.
                        </p>

                        {/* Search Bar */}
                        <div className="max-w-2xl mx-auto">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Artikel, Themen oder Tags suchen..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-500/30 shadow-xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Pills */}
            <section className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
                <div className="container mx-auto max-w-7xl px-6 py-4">
                    <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map((category) => (
                            <button
                                key={category.name}
                                onClick={() => setSelectedCategory(category.name)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${selectedCategory === category.name
                                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                                        : 'bg-gray-100 text-gray-700 hover:bg-purple-100 hover:text-purple-700'
                                    }`}
                            >
                                <category.icon className="h-4 w-4" />
                                {category.name}
                                <span className={`text-xs px-1.5 py-0.5 rounded-full ${selectedCategory === category.name ? 'bg-white/20' : 'bg-gray-200'
                                    }`}>
                                    {category.count}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Posts */}
            {selectedCategory === 'Alle Artikel' && searchQuery === '' && (
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto max-w-7xl px-6">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 text-sm font-medium">
                                <TrendingUp className="h-4 w-4" />
                                Empfohlene Artikel
                            </div>
                        </div>

                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Main Featured Post */}
                            <div className="lg:col-span-2">
                                <Link href={`/de/blog/${featuredPosts[0]?.slug}`} className="group block">
                                    <div className="relative overflow-hidden rounded-2xl aspect-[16/9] shadow-xl">
                                        <img
                                            src={featuredPosts[0]?.image}
                                            alt={featuredPosts[0]?.title}
                                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 z-10"></div>

                                        <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${featuredPosts[0]?.categoryColor} mb-4`}>
                                                {featuredPosts[0]?.category}
                                            </span>
                                            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-purple-200 transition-colors">
                                                {featuredPosts[0]?.title}
                                            </h2>
                                            <p className="text-gray-300 mb-4 line-clamp-2">
                                                {featuredPosts[0]?.excerpt}
                                            </p>
                                            <div className="flex items-center gap-4 text-sm text-gray-400">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-4 w-4" />
                                                    {featuredPosts[0]?.date}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="h-4 w-4" />
                                                    {featuredPosts[0]?.readTime}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>

                            {/* Side Featured Posts */}
                            <div className="space-y-6">
                                {featuredPosts.slice(1, 3).map((post) => (
                                    <Link key={post.id} href={`/de/blog/${post.slug}`} className="group block">
                                        <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
                                            <div className="relative h-32 overflow-hidden">
                                                <img
                                                    src={post.image}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                                            </div>
                                            <div className="p-5">
                                                <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${post.categoryColor} mb-3`}>
                                                    {post.category}
                                                </span>
                                                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
                                                    {post.title}
                                                </h3>
                                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="h-3 w-3" />
                                                        {post.date}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        {post.readTime}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* All Posts Grid */}
            <section className="py-16">
                <div className="container mx-auto max-w-7xl px-6">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">
                            {selectedCategory === 'Alle Artikel' ? 'Neueste Artikel' : selectedCategory}
                            <span className="text-gray-500 font-normal text-lg ml-2">({filteredPosts.length})</span>
                        </h2>
                    </div>

                    {filteredPosts.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredPosts.map((post) => (
                                <Link key={post.id} href={`/de/blog/${post.slug}`} className="group">
                                    <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
                                        <div className="relative aspect-[16/10] overflow-hidden">
                                            <img
                                                src={post.image}
                                                alt={post.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                            <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${post.categoryColor} backdrop-blur-sm`}>
                                                {post.category}
                                            </span>
                                            <div className="absolute bottom-4 right-4 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                {post.icon && <post.icon className="h-5 w-5 text-purple-600" />}
                                            </div>
                                        </div>

                                        <div className="p-6 flex-1 flex flex-col">
                                            <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                                                {post.title}
                                            </h3>
                                            <p className="text-gray-600 mb-4 line-clamp-3 flex-1">
                                                {post.excerpt}
                                            </p>

                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {post.tags.slice(0, 3).map((tag) => (
                                                    <span key={tag} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-100 text-gray-600 text-xs">
                                                        <Tag className="h-3 w-3" />
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                                                        <Users className="h-4 w-4 text-white" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">{post.author}</p>
                                                        <p className="text-xs text-gray-500">{post.authorRole}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right text-xs text-gray-500">
                                                    <p>{post.date}</p>
                                                    <p>{post.readTime}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                                <Search className="h-10 w-10 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Keine Artikel gefunden</h3>
                            <p className="text-gray-600 mb-6">Passen Sie Ihre Suche oder Filter an, um das Gesuchte zu finden.</p>
                            <button
                                onClick={() => { setSearchQuery(''); setSelectedCategory('Alle Artikel'); }}
                                className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700 transition-colors"
                            >
                                Filter zurücksetzen
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900">
                <div className="container mx-auto max-w-4xl px-6 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
                        <Zap className="h-4 w-4" />
                        <span>Bleiben Sie informiert</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                        Erhalten Sie die neuesten E-Signatur-Einblicke
                    </h2>
                    <p className="text-lg text-purple-200 mb-8 max-w-2xl mx-auto">
                        Schließen Sie sich über 10.000 Fachleuten an, die wöchentlich Tipps zu Dokumentenautomatisierung, Compliance-Updates und KI-gesteuerten Workflow-Strategien erhalten.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                        <input
                            type="email"
                            placeholder="Ihre E-Mail-Adresse eingeben"
                            className="flex-1 px-6 py-4 rounded-full bg-white/95 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-500/30"
                        />
                        <button
                            type="submit"
                            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                        >
                            Abonnieren
                            <ArrowRight className="h-5 w-5" />
                        </button>
                    </form>

                    <p className="text-sm text-purple-300 mt-4">
                        Kein Spam, jederzeit abbestellbar. Lesen Sie unsere <Link href="/de/termspolicy/privacypolicy" className="underline hover:text-white">Datenschutzerklärung</Link>
                    </p>
                </div>
            </section>

            {/* Popular Topics */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto max-w-7xl px-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Beliebte Themen</h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        {['E-Signatur', 'KI-Dokumentenanalyse', 'Self-Hosting', 'Compliance', 'API-Integration', 'HIPAA', 'eIDAS', 'DocuSign-Alternative', 'Open Source', 'Sicherheit', 'Vorlagen', 'Automatisierung', 'Bauwesen', 'Immobilien', 'Gesundheitswesen', 'LegalTech', 'Änderungsaufträge'].map((topic) => (
                            <button
                                key={topic}
                                onClick={() => setSearchQuery(topic)}
                                className="px-4 py-2 rounded-full bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700 transition-all duration-300 shadow-sm"
                            >
                                {topic}
                            </button>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
