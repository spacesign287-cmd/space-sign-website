"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Calendar,
  Clock,
  Tag,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Users,
  TrendingUp,
  Scale,
  Shield,
  Code,
  Building2,
  Zap,
  Workflow,
  Filter,
  LayoutGrid,
  List,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { articlesData } from "@/app/resources/articles/articlesData";

const categoryIcons: Record<string, React.ElementType> = {
  "All Articles": BookOpen,
  "AI & Technology": Zap,
  Security: Shield,
  Compliance: Scale,
  Developer: Code,
  Industry: Building2,
  Tutorials: BookOpen,
  Comparison: TrendingUp,
  Integrations: Workflow,
};

const articles = articlesData.map((a) => ({
  slug: a.slug,
  title: a.title,
  description: a.description,
  author: a.author,
  authorRole: a.authorRole,
  date: a.date,
  readTime: a.readTime,
  category: a.category,
  tags: a.tags,
  image: a.image,
  publication: a.publication,
}));

const categories = [
  { name: "All Articles", count: articles.length },
  ...Array.from(new Set(articles.map((a) => a.category))).map((c) => ({
    name: c,
    count: articles.filter((a) => a.category === c).length,
  })),
];

const tagCounts = articles.reduce<Record<string, number>>((acc, a) => {
  a.tags.forEach((t) => {
    acc[t] = (acc[t] || 0) + 1;
  });
  return acc;
}, {});

const popularTags = Object.entries(tagCounts)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 24);

const PAGE_SIZE = 9;

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ArticlesListing() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Articles");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [hoveredTag, setHoveredTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchesSearch =
        !searchQuery ||
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory =
        selectedCategory === "All Articles" || a.category === selectedCategory;
      const matchesTag = !selectedTag || a.tags.includes(selectedTag);
      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [searchQuery, selectedCategory, selectedTag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const handleCategory = (name: string) => {
    setSelectedCategory(name);
    setSelectedTag(null);
    setPage(1);
  };
  const handleTag = (tag: string) => {
    setSelectedTag((prev) => (prev === tag ? null : tag));
    setPage(1);
  };
  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Articles");
    setSelectedTag(null);
    setPage(1);
  };

  const activeFilters = [
    ...(selectedCategory !== "All Articles" ? [{ type: "category", value: selectedCategory }] : []),
    ...(selectedTag ? [{ type: "tag", value: selectedTag }] : []),
    ...(searchQuery ? [{ type: "search", value: searchQuery }] : []),
  ];

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 py-20 lg:py-28">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-1/4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000" />
        </div>
        <div className="container relative z-10 mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-blue-200 mb-6">
              <Sparkles className="h-4 w-4" />
              <span>Resources / Articles</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Articles &amp; Research
            </h1>
            <p className="text-lg sm:text-xl text-blue-200 max-w-2xl mb-8">
              In-depth articles on e-signatures, AI document analysis, compliance,
              and agreement automation. Explore, filter, and dive deep.
            </p>
            <div className="max-w-2xl">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Search articles, topics, or tags..."
                  aria-label="Search articles"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/30 shadow-xl transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label="Clear search"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Active filters */}
      <AnimatePresence>
        {activeFilters.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white border-b border-gray-200"
          >
            <div className="container mx-auto max-w-7xl px-6 py-3 flex flex-wrap items-center gap-2">
              <span className="text-sm text-gray-500 mr-2">Active:</span>
              {activeFilters.map((f, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm"
                >
                  {f.value}
                  <button
                    onClick={() => {
                      if (f.type === "category") handleCategory("All Articles");
                      if (f.type === "tag") handleTag(f.value);
                      if (f.type === "search") setSearchQuery("");
                    }}
                    className="hover:text-blue-900"
                    aria-label="Remove filter"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </motion.span>
              ))}
              <button
                onClick={clearFilters}
                className="text-sm text-gray-500 hover:text-gray-700 ml-2 underline"
              >
                Clear all
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-[1fr_300px] gap-10">
            <div>
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategory === "All Articles"
                    ? "All Articles"
                    : selectedCategory}
                  {selectedTag ? ` · ${selectedTag}` : ""}
                  <span className="text-gray-500 font-normal text-lg ml-2">
                    ({filtered.length})
                  </span>
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === "grid"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                    aria-label="Grid view"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === "list"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                    aria-label="List view"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Category chips (horizontal) */}
              <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((cat) => {
                  const Icon = categoryIcons[cat.name] || BookOpen;
                  const active = selectedCategory === cat.name;
                  return (
                    <motion.button
                      key={cat.name}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCategory(cat.name)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        active
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                          : "bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {cat.name}
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full ${
                          active ? "bg-white/20" : "bg-gray-200"
                        }`}
                      >
                        {cat.count}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {pageItems.length > 0 ? (
                  <motion.div
                    key={`${selectedCategory}-${selectedTag}-${searchQuery}-${currentPage}-${viewMode}`}
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className={
                      viewMode === "grid"
                        ? "grid md:grid-cols-2 xl:grid-cols-3 gap-6"
                        : "space-y-4"
                    }
                  >
                    {pageItems.map((article) => (
                      <motion.article
                        key={article.slug}
                        variants={itemVariants}
                        whileHover={{ y: -4 }}
                        className={`bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100 ${
                          viewMode === "list" ? "md:flex" : ""
                        }`}
                      >
                        <div
                          className={
                            viewMode === "list"
                              ? "md:w-48 flex-shrink-0"
                              : "relative aspect-[16/10] overflow-hidden"
                          }
                        >
                          {viewMode === "grid" && (
                            <Link href={`/resources/articles/${article.slug}`}>
                              <img
                                src={article.image}
                                alt={article.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </Link>
                          )}
                          {viewMode === "list" && (
                            <img
                              src={article.image}
                              alt={article.title}
                              loading="lazy"
                              className="w-full h-40 md:h-full object-cover"
                            />
                          )}
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                          <span className="self-start px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 mb-3">
                            {article.category}
                          </span>
                          <Link
                            href={`/resources/articles/${article.slug}`}
                            className="group"
                          >
                            <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                              {article.title}
                            </h3>
                          </Link>
                          <p className="text-gray-600 mb-4 line-clamp-2 text-sm flex-1">
                            {article.description}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                            <Users className="h-3.5 w-3.5" />
                            <span className="font-medium text-gray-700">
                              {article.author}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {article.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {article.readTime}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {article.tags.slice(0, 3).map((tag) => (
                              <button
                                key={tag}
                                onClick={() => handleTag(tag)}
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs transition-colors ${
                                  selectedTag === tag
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-700"
                                }`}
                              >
                                <Tag className="h-2.5 w-2.5" />
                                {tag}
                              </button>
                            ))}
                            {article.tags.length > 3 && (
                              <span className="text-xs text-gray-400 self-center">
                                +{article.tags.length - 3}
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                      <Search className="h-10 w-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      No articles found
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Try adjusting your search or filter to find what you&apos;re
                      looking for.
                    </p>
                    <button
                      onClick={clearFilters}
                      className="px-6 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors"
                    >
                      Clear Filters
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => {
                    const n = i + 1;
                    if (
                      totalPages > 7 &&
                      n !== 1 &&
                      n !== totalPages &&
                      Math.abs(n - currentPage) > 1
                    ) {
                      if (n === 2 || n === totalPages - 1) {
                        return (
                          <span key={n} className="px-2 text-gray-400">
                            …
                          </span>
                        );
                      }
                      return null;
                    }
                    return (
                      <motion.button
                        key={n}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setPage(n)}
                        className={`min-w-[40px] h-10 rounded-lg text-sm font-medium transition-colors ${
                          currentPage === n
                            ? "bg-blue-600 text-white"
                            : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {n}
                      </motion.button>
                    );
                  })}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Tag Cloud
                </h3>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map(([tag, count]) => (
                    <motion.button
                      key={tag}
                      onHoverStart={() => setHoveredTag(tag)}
                      onHoverEnd={() => setHoveredTag(null)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleTag(tag)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs transition-colors ${
                        selectedTag === tag
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                      }`}
                      style={{
                        fontSize: `${Math.min(14, 10 + count * 0.8)}px`,
                      }}
                    >
                      {tag}
                      <AnimatePresence>
                        {hoveredTag === tag && (
                          <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "auto" }}
                            exit={{ opacity: 0, width: 0 }}
                            className="text-[10px] opacity-70"
                          >
                            ({count})
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Need e-signatures?</h3>
                <p className="text-sm text-blue-100 mb-4">
                  Try Space Sign for secure, AI-powered document signing and
                  contract analysis.
                </p>
                <Link
                  href="/request-a-demo"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white text-blue-700 rounded-full text-sm font-semibold hover:bg-blue-50 transition-colors"
                >
                  Request a demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
