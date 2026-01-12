'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Calendar, Clock, ArrowRight, Tag, TrendingUp, BookOpen, Zap, Shield, Code, Building2, Scale, Users, FileText, Globe, Cpu, Lock, Workflow, Database, Cloud, Smartphone, PenTool } from 'lucide-react';

// 博客文章数据 - 在实际应用中，这将来自CMS或数据库
const blogPosts = [
  {
    id: 1,
    slug: 'why-open-source-e-signatures-matter',
    title: '为什么开源电子签名对企业安全至关重要',
    excerpt: '了解为什么领先企业选择开源电子签名平台而非专有解决方案。了解透明度、可审计性和真正的数据主权。',
    category: '安全',
    categoryColor: 'bg-red-100 text-red-700',
    author: 'Sarah Chen',
    authorRole: '安全架构师',
    date: '2026年1月8日',
    readTime: '8分钟阅读',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
    featured: true,
    tags: ['开源', '安全', '企业', '合规'],
    icon: Shield,
  },
  {
    id: 2,
    slug: 'ai-document-analysis-future',
    title: 'AI文档分析如何革新合同审查',
    excerpt: 'AI驱动的文档分析可以在几秒钟而非几小时内审查合同。了解Space Sign的AI如何自动识别风险、提取关键条款并提出改进建议。',
    category: 'AI与技术',
    categoryColor: 'bg-purple-100 text-purple-700',
    author: 'Dr. Michael Ross',
    authorRole: 'AI研究主管',
    date: '2026年1月6日',
    readTime: '12分钟阅读',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    featured: true,
    tags: ['AI', '机器学习', '合同分析', '自动化'],
    icon: Cpu,
  },
  {
    id: 3,
    slug: 'self-hosting-guide-docker',
    title: '完整指南：使用Docker自托管您的电子签名平台',
    excerpt: '分步教程，在不到10分钟内在您自己的基础设施上部署Space Sign。非常适合需要完全数据控制和GDPR合规的组织。',
    category: '教程',
    categoryColor: 'bg-blue-100 text-blue-700',
    author: 'Alex Kumar',
    authorRole: 'DevOps工程师',
    date: '2026年1月4日',
    readTime: '15分钟阅读',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
    featured: false,
    tags: ['自托管', 'Docker', '教程', 'DevOps'],
    icon: Database,
  },
  {
    id: 4,
    slug: 'eidas-esign-compliance-2026',
    title: '2026年eIDAS和ESIGN合规：您需要了解的内容',
    excerpt: '导航复杂的电子签名法规世界。本综合指南涵盖eIDAS（欧盟）、ESIGN法案（美国）、UETA和新兴的全球标准。',
    category: '合规',
    categoryColor: 'bg-green-100 text-green-700',
    author: 'Jennifer Walsh',
    authorRole: '法律合规官',
    date: '2026年1月2日',
    readTime: '10分钟阅读',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
    featured: false,
    tags: ['合规', 'eIDAS', 'ESIGN', '法律', '法规'],
    icon: Scale,
  },
  {
    id: 5,
    slug: 'docusign-alternative-comparison',
    title: 'Space Sign vs DocuSign vs Adobe Sign：2026年比较',
    excerpt: '诚实、详细的顶级电子签名平台比较。了解Space Sign在开源透明度、AI功能和自托管能力方面的优势。',
    category: '比较',
    categoryColor: 'bg-orange-100 text-orange-700',
    author: 'David Park',
    authorRole: '产品分析师',
    date: '2025年12月28日',
    readTime: '14分钟阅读',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    featured: true,
    tags: ['比较', 'DocuSign', 'Adobe Sign', '功能'],
    icon: TrendingUp,
  },
  {
    id: 6,
    slug: 'legal-validity-esignatures-construction',
    title: '建筑业电子签名的法律有效性：2026年完整指南',
    excerpt: '电子签名对建筑合同、变更单和留置权放弃是否具有法律约束力？建筑专业人士的ESIGN法案、UETA和特定州法规的全面分析。',
    category: '行业',
    categoryColor: 'bg-amber-100 text-amber-700',
    author: 'Marcus Sullivan',
    authorRole: '建筑法律顾问',
    date: '2026年1月10日',
    readTime: '14分钟阅读',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
    featured: true,
    tags: ['建筑', '法律', '合规', '合同', '变更单'],
    icon: Building2,
  },
  {
    id: 7,
    slug: 'automating-change-orders-construction',
    title: '自动化建筑变更单：节省80%的管理时间',
    excerpt: '停止追逐变更单签名。了解领先承包商如何使用AI驱动的电子签名自动化变更单工作流，将批准时间从几天缩短到几小时。',
    category: '行业',
    categoryColor: 'bg-amber-100 text-amber-700',
    author: 'Rachel Martinez',
    authorRole: '建筑技术专家',
    date: '2026年1月10日',
    readTime: '12分钟阅读',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    featured: true,
    tags: ['建筑', '自动化', '变更单', '工作流', '效率'],
    icon: Workflow,
  },
  {
    id: 8,
    slug: 'api-integration-best-practices',
    title: '电子签名API集成：开发人员最佳实践',
    excerpt: '了解如何将Space Sign的REST API集成到您的应用程序中。包括代码示例、webhook处理和错误管理策略。',
    category: '开发者',
    categoryColor: 'bg-indigo-100 text-indigo-700',
    author: 'Emma Rodriguez',
    authorRole: '高级开发人员',
    date: '2025年12月24日',
    readTime: '18分钟阅读',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    featured: false,
    tags: ['API', '开发者', '集成', '代码', 'REST'],
    icon: Code,
  },
];

const categories = [
  { name: '所有文章', icon: BookOpen, count: blogPosts.length },
  { name: 'AI与技术', icon: Zap, count: blogPosts.filter(p => p.category === 'AI与技术').length },
  { name: '安全', icon: Shield, count: blogPosts.filter(p => p.category === '安全').length },
  { name: '合规', icon: Scale, count: blogPosts.filter(p => p.category === '合规').length },
  { name: '开发者', icon: Code, count: blogPosts.filter(p => p.category === '开发者').length },
  { name: '行业', icon: Building2, count: blogPosts.filter(p => p.category === '行业').length },
  { name: '教程', icon: BookOpen, count: blogPosts.filter(p => p.category === '教程').length },
  { name: '比较', icon: TrendingUp, count: blogPosts.filter(p => p.category === '比较').length },
];

export default function BlogListing() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('所有文章');
  
  const featuredPosts = blogPosts.filter(post => post.featured);
  
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === '所有文章' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 py-20 lg:py-28">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        
        <div className="container relative z-10 mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
              <BookOpen className="h-4 w-4" />
              <span>Space Sign博客</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              关于现代文档工作流的
              <br />
              <span className="bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
                见解和最佳实践
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-purple-200 max-w-3xl mx-auto mb-10">
              关于电子签名、AI文档分析、合规性和构建安全协议工作流的专家指南。向行业领导者学习。
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索文章、主题或标签..."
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
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category.name
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                    : 'bg-gray-100 text-gray-700 hover:bg-purple-100 hover:text-purple-700'
                }`}
              >
                <category.icon className="h-4 w-4" />
                {category.name}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                  selectedCategory === category.name ? 'bg-white/20' : 'bg-gray-200'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === '所有文章' && searchQuery === '' && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto max-w-7xl px-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 text-sm font-medium">
                <TrendingUp className="h-4 w-4" />
                精选文章
              </div>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Featured Post */}
              <div className="lg:col-span-2">
                <Link href={`/chinese/blog/${featuredPosts[0]?.slug}`} className="group block">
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
                  <Link key={post.id} href={`/chinese/blog/${post.slug}`} className="group block">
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
              {selectedCategory === '所有文章' ? '最新文章' : selectedCategory}
              <span className="text-gray-500 font-normal text-lg ml-2">({filteredPosts.length})</span>
            </h2>
          </div>
          
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link key={post.id} href={`/chinese/blog/${post.slug}`} className="group">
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
              <h3 className="text-xl font-semibold text-gray-900 mb-2">未找到文章</h3>
              <p className="text-gray-600 mb-6">尝试调整您的搜索或过滤器以找到您要查找的内容。</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('所有文章'); }}
                className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700 transition-colors"
              >
                清除过滤器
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
            <span>保持更新</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            获取最新的电子签名见解
          </h2>
          <p className="text-lg text-purple-200 mb-8 max-w-2xl mx-auto">
            加入10,000多名专业人士，每周接收有关文档自动化、合规更新和AI驱动工作流策略的提示。
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="输入您的电子邮件地址"
              className="flex-1 px-6 py-4 rounded-full bg-white/95 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-500/30"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              订阅
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>
          
          <p className="text-sm text-purple-300 mt-4">
            无垃圾邮件，随时取消订阅。阅读我们的<Link href="/chinese/termspolicy/privacypolicy" className="underline hover:text-white">隐私政策</Link>
          </p>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">热门主题</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {['电子签名', 'AI文档分析', '自托管', '合规', 'API集成', 'HIPAA', 'eIDAS', 'DocuSign替代方案', '开源', '安全', '模板', '自动化', '建筑', '房地产', '医疗保健', '法律技术', '变更单'].map((topic) => (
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
