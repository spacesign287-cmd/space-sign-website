'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Calendar, Clock, ArrowRight, Tag, TrendingUp, BookOpen, Zap, Shield, Code, Building2, Scale, Users, FileText, Globe, Cpu, Lock, Workflow, Database, Cloud, Smartphone, PenTool } from 'lucide-react';

// بيانات مقالات المدونة - في تطبيق حقيقي، ستأتي هذه من نظام إدارة المحتوى أو قاعدة بيانات
const blogPosts = [
  {
    id: 1,
    slug: 'enterprise-security-esignatures',
    title: 'لماذا يعد الأمان على مستوى المؤسسات أمراً بالغ الأهمية للتوقيعات الإلكترونية',
    excerpt: 'اكتشف لماذا تختار الشركات الرائدة منصات توقيع إلكتروني آمنة تتميز بالشفافية وسيادة البيانات.',
    category: 'الأمان',
    categoryColor: 'bg-red-100 text-red-700',
    author: 'Sarah Chen',
    authorRole: 'مهندس أمن',
    date: '8 يناير 2026',
    readTime: 'قراءة 8 دقائق',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
    featured: true,
    tags: ['الأمان', 'المؤسسات', 'الامتثال', 'حماية البيانات'],
    icon: Shield,
  },
  {
    id: 2,
    slug: 'ai-document-analysis-future',
    title: 'كيف يحدث تحليل المستندات بالذكاء الاصطناعي ثورة في مراجعة العقود',
    excerpt: 'يمكن لتحليل المستندات المدعوم بالذكاء الاصطناعي مراجعة العقود في ثوانٍ بدلاً من ساعات. اكتشف كيف يحدد ذكاء Space Sign الاصطناعي المخاطر تلقائياً ويستخرج البنود الرئيسية ويقدم اقتراحات للتحسين.',
    category: 'الذكاء الاصطناعي والتقنية',
    categoryColor: 'bg-purple-100 text-purple-700',
    author: 'Dr. Michael Ross',
    authorRole: 'رئيس أبحاث الذكاء الاصطناعي',
    date: '6 يناير 2026',
    readTime: 'قراءة 12 دقيقة',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    featured: true,
    tags: ['الذكاء الاصطناعي', 'التعلم الآلي', 'تحليل العقود', 'الأتمتة'],
    icon: Cpu,
  },
  {
    id: 3,
    slug: 'cloud-deployment-guide',
    title: 'دليل شامل: نشر منصة التوقيع الإلكتروني الخاصة بك على السحابة',
    excerpt: 'برنامج تعليمي خطوة بخطوة لنشر Space Sign على بنية سحابية آمنة. مثالي للمؤسسات التي تحتاج إلى التحكم في البيانات والامتثال للائحة GDPR.',
    category: 'الدروس',
    categoryColor: 'bg-blue-100 text-blue-700',
    author: 'Alex Kumar',
    authorRole: 'مهندس DevOps',
    date: '4 يناير 2026',
    readTime: 'قراءة 15 دقيقة',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
    featured: false,
    tags: ['السحابة', 'النشر', 'الدروس', 'DevOps'],
    icon: Database,
  },
  {
    id: 4,
    slug: 'eidas-esign-compliance-2026',
    title: 'الامتثال لـ eIDAS وESIGN في 2026: ما تحتاج إلى معرفته',
    excerpt: 'تنقّل في عالم لوائح التوقيع الإلكتروني المعقد. يغطي هذا الدليل الشامل eIDAS (الاتحاد الأوروبي) وقانون ESIGN (الولايات المتحدة) وUETA والمعايير العالمية الناشئة.',
    category: 'الامتثال',
    categoryColor: 'bg-green-100 text-green-700',
    author: 'Jennifer Walsh',
    authorRole: 'مسؤول الامتثال القانوني',
    date: '2 يناير 2026',
    readTime: 'قراءة 10 دقائق',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
    featured: false,
    tags: ['الامتثال', 'eIDAS', 'ESIGN', 'القانون', 'اللوائح'],
    icon: Scale,
  },
  {
    id: 5,
    slug: 'docusign-alternative-comparison',
    title: 'Space Sign مقابل DocuSign مقابل Adobe Sign: مقارنة 2026',
    excerpt: 'مقارنة صادقة ومفصلة لأفضل منصات التوقيع الإلكتروني. اكتشف مزايا Space Sign في الأمان على مستوى المؤسسات وميزات الذكاء الاصطناعي وقدرات السحابة.',
    category: 'المقارنات',
    categoryColor: 'bg-orange-100 text-orange-700',
    author: 'David Park',
    authorRole: 'محلل المنتجات',
    date: '28 ديسمبر 2025',
    readTime: 'قراءة 14 دقيقة',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    featured: true,
    tags: ['المقارنات', 'DocuSign', 'Adobe Sign', 'الميزات'],
    icon: TrendingUp,
  },
  {
    id: 6,
    slug: 'legal-validity-esignatures-construction',
    title: 'الصلاحية القانونية للتوقيعات الإلكترونية في قطاع البناء: دليل شامل لعام 2026',
    excerpt: 'هل التوقيعات الإلكترونية ملزمة قانوناً لعقود البناء وأوامر التغيير وتنازلات الامتياز؟ تحليل شامل لقانون ESIGN وUETA ولوائح الولايات المحددة لمتخصصي البناء.',
    category: 'الصناعة',
    categoryColor: 'bg-amber-100 text-amber-700',
    author: 'Marcus Sullivan',
    authorRole: 'مستشار قانوني في قطاع البناء',
    date: '10 يناير 2026',
    readTime: 'قراءة 14 دقيقة',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
    featured: true,
    tags: ['البناء', 'القانون', 'الامتثال', 'العقود', 'أوامر التغيير'],
    icon: Building2,
  },
  {
    id: 7,
    slug: 'automating-change-orders-construction',
    title: 'أتمتة أوامر التغيير في البناء: توفير 80% من وقت الإدارة',
    excerpt: 'توقف عن ملاحقة توقيعات أوامر التغيير. اكتشف كيف يستخدم المقاولون الرائدون التوقيعات الإلكترونية المدعومة بالذكاء الاصطناعي لأتمتة سير عمل أوامر التغيير، مما يقلص أوقات الموافقة من أيام إلى ساعات.',
    category: 'الصناعة',
    categoryColor: 'bg-amber-100 text-amber-700',
    author: 'Rachel Martinez',
    authorRole: 'خبير تقنيات البناء',
    date: '10 يناير 2026',
    readTime: 'قراءة 12 دقيقة',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    featured: true,
    tags: ['البناء', 'الأتمتة', 'أوامر التغيير', 'سير العمل', 'الكفاءة'],
    icon: Workflow,
  },
  {
    id: 8,
    slug: 'api-integration-best-practices',
    title: 'تكامل واجهة برمجة تطبيقات التوقيع الإلكتروني: أفضل الممارسات للمطورين',
    excerpt: 'اكتشف كيفية دمج واجهة REST API الخاصة بـ Space Sign في تطبيقاتك. يتضمن أمثلة برمجية ومعالجة webhooks واستراتيجيات إدارة الأخطاء.',
    category: 'المطورون',
    categoryColor: 'bg-indigo-100 text-indigo-700',
    author: 'Emma Rodriguez',
    authorRole: 'مطور أول',
    date: '24 ديسمبر 2025',
    readTime: 'قراءة 18 دقيقة',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    featured: false,
    tags: ['API', 'المطورون', 'التكامل', 'الكود', 'REST'],
    icon: Code,
  },
];

const categories = [
  { name: 'كل المقالات', icon: BookOpen, count: blogPosts.length },
  { name: 'الذكاء الاصطناعي والتقنية', icon: Zap, count: blogPosts.filter(p => p.category === 'الذكاء الاصطناعي والتقنية').length },
  { name: 'الأمان', icon: Shield, count: blogPosts.filter(p => p.category === 'الأمان').length },
  { name: 'الامتثال', icon: Scale, count: blogPosts.filter(p => p.category === 'الامتثال').length },
  { name: 'المطورون', icon: Code, count: blogPosts.filter(p => p.category === 'المطورون').length },
  { name: 'الصناعة', icon: Building2, count: blogPosts.filter(p => p.category === 'الصناعة').length },
  { name: 'الدروس', icon: BookOpen, count: blogPosts.filter(p => p.category === 'الدروس').length },
  { name: 'المقارنات', icon: TrendingUp, count: blogPosts.filter(p => p.category === 'المقارنات').length },
];

export default function BlogListing() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('كل المقالات');

  const featuredPosts = blogPosts.filter(post => post.featured);

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'كل المقالات' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative">
      {/* قسم البطل */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 py-20 lg:py-28">
        {/* نمط الخلفية */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* العناصر العائمة */}
        <div className="absolute top-20 start-10 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 end-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>

        <div className="container relative z-10 mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
              <BookOpen className="h-4 w-4" />
              <span>مدونة Space Sign</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              رؤى حول سير عمل المستندات الحديث
              <br />
              <span className="bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
                وأفضل الممارسات
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-purple-200 max-w-3xl mx-auto mb-10">
              أدلة متخصصة حول التوقيعات الإلكترونية وتحليل المستندات بالذكاء الاصطناعي والامتثال وبناء سير عمل بروتوكولات آمنة. تعلّم من رواد الصناعة.
            </p>

            {/* شريط البحث */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute start-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="ابحث عن المقالات أو المواضيع أو الوسوم..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full ps-12 pe-4 py-4 rounded-2xl bg-white/95 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-500/30 shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* أقراص الفئات */}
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

      {/* المقالات المميزة */}
      {selectedCategory === 'كل المقالات' && searchQuery === '' && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto max-w-7xl px-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 text-sm font-medium">
                <TrendingUp className="h-4 w-4" />
                مقالات مميزة
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* المقال المميز الرئيسي */}
              <div className="lg:col-span-2">
                <Link href={`/ar/blog/${featuredPosts[0]?.slug}`} className="group block">
                  <div className="relative overflow-hidden rounded-2xl aspect-[16/9] shadow-xl">
                    <img
                      src={featuredPosts[0]?.image}
                      alt={featuredPosts[0]?.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 z-10"></div>

                    <div className="absolute bottom-0 start-0 end-0 p-8 z-20">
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

              {/* المقالات المميزة الجانبية */}
              <div className="space-y-6">
                {featuredPosts.slice(1, 3).map((post) => (
                  <Link key={post.id} href={`/ar/blog/${post.slug}`} className="group block">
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

      {/* شبكة جميع المقالات */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === 'كل المقالات' ? 'أحدث المقالات' : selectedCategory}
              <span className="text-gray-500 font-normal text-lg ms-2">({filteredPosts.length})</span>
            </h2>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link key={post.id} href={`/ar/blog/${post.slug}`} className="group">
                  <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <span className={`absolute top-4 start-4 px-3 py-1 rounded-full text-xs font-medium ${post.categoryColor} backdrop-blur-sm`}>
                        {post.category}
                      </span>
                      <div className="absolute bottom-4 end-4 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
                        <div className="text-end text-xs text-gray-500">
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
              <h3 className="text-xl font-semibold text-gray-900 mb-2">لم يتم العثور على مقالات</h3>
              <p className="text-gray-600 mb-6">حاول تعديل بحثك أو عوامل التصفية للعثور على ما تبحث عنه.</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('كل المقالات'); }}
                className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700 transition-colors"
              >
                مسح عوامل التصفية
              </button>
            </div>
          )}
        </div>
      </section>

      {/* قسم النشرة الإخبارية */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900">
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
            <Zap className="h-4 w-4" />
            <span>ابقَ على اطلاع</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            احصل على أحدث الرؤى حول التوقيع الإلكتروني
          </h2>
          <p className="text-lg text-purple-200 mb-8 max-w-2xl mx-auto">
            انضم إلى أكثر من 10,000 محترف يتلقون أسبوعياً نصائح حول أتمتة المستندات وتحديثات الامتثال واستراتيجيات سير العمل المدعومة بالذكاء الاصطناعي.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="أدخل عنوان بريدك الإلكتروني"
              className="flex-1 px-6 py-4 rounded-full bg-white/95 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-500/30"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              اشترك
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>

          <p className="text-sm text-purple-300 mt-4">
            لا رسائل مزعجة، يمكنك إلغاء الاشتراك في أي وقت. اقرأ<Link href="/ar/termspolicy/privacypolicy" className="underline hover:text-white">سياسة الخصوصية</Link>
          </p>
        </div>
      </section>

      {/* المواضيع الشائعة */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">مواضيع شائعة</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {['التوقيع الإلكتروني', 'تحليل المستندات بالذكاء الاصطناعي', 'الأمان السحابي', 'الامتثال', 'تكامل API', 'HIPAA', 'eIDAS', 'بدائل DocuSign', 'أمن المؤسسات', 'الأمان', 'القوالب', 'الأتمتة', 'البناء', 'العقارات', 'الرعاية الصحية', 'التقنيات القانونية', 'أوامر التغيير'].map((topic) => (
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
