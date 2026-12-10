"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  ArrowRight,
  Sparkles,
  Network,
  ShieldCheck,
  Building2,
  GraduationCap,
  Workflow,
  Scale,
  TrendingUp,
  FileText,
  Bot,
  Clock,
  FileStack,
  Download,
  Layers,
} from "lucide-react";
import {
  whitePapersData,
  whitePaperCategories,
  type WhitePaperCategory,
} from "@/app/resources/white-papers/whitePapersData";

const iconMap: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  network: Network,
  shield: ShieldCheck,
  building: Building2,
  graduation: GraduationCap,
  workflow: Workflow,
  scale: Scale,
  trending: TrendingUp,
  file: FileText,
  bot: Bot,
};

const categoryIcons: Record<string, React.ElementType> = {
  All: Layers,
  "AI & Automation": Sparkles,
  "Compliance & Security": ShieldCheck,
  "Contract Management": Network,
  "Digital Signatures": FileText,
  "Industry Insights": Building2,
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function WhitePapersListing() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | WhitePaperCategory
  >("All");

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return whitePapersData.filter((paper) => {
      const matchesCategory =
        selectedCategory === "All" || paper.category === selectedCategory;
      const matchesSearch =
        !query ||
        paper.title.toLowerCase().includes(query) ||
        paper.description.toLowerCase().includes(query) ||
        paper.category.toLowerCase().includes(query) ||
        paper.takeaways.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="relative">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-950 to-indigo-950 py-20 lg:py-28">
        <div className="absolute inset-0 opacity-25">
          <div className="absolute top-10 left-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000" />
        </div>
        <div className="container relative z-10 mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
              <FileStack className="h-4 w-4" />
              <span>Resources / White papers</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              White papers
            </h1>
            <p className="text-lg sm:text-xl text-purple-200 max-w-2xl mb-8">
              Research-backed guides on e-signatures, AI document review,
              compliance, and agreement automation. Explore the ideas shaping the
              modern agreement lifecycle.
            </p>
            <div className="max-w-2xl">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Search white papers, topics, or keywords..."
                  aria-label="Search white papers"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/95 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-500/30 shadow-xl transition-all"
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

      <section className="py-12 lg:py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-2 mb-10">
            {(["All", ...whitePaperCategories] as const).map((category) => {
              const Icon = categoryIcons[category] || Layers;
              const active = selectedCategory === category;
              const count =
                category === "All"
                  ? whitePapersData.length
                  : whitePapersData.filter((p) => p.category === category).length;
              return (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    active
                      ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
                      : "bg-white text-gray-700 border border-gray-200 hover:bg-purple-50 hover:text-purple-700"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {category}
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${
                      active ? "bg-white/20" : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === "All" ? "All white papers" : selectedCategory}
              <span className="text-gray-500 font-normal text-lg ml-2">
                ({filtered.length})
              </span>
            </h2>
          </div>

          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={`${selectedCategory}-${searchQuery}`}
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {filtered.map((paper) => {
                  const Icon = iconMap[paper.icon] || FileText;
                  return (
                    <motion.article
                      key={paper.slug}
                      variants={itemVariants}
                      whileHover={{ y: -4 }}
                      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100 flex flex-col"
                    >
                      <Link
                        href={`/resources/white-papers/${paper.slug}`}
                        className={`relative block aspect-[16/10] bg-gradient-to-br ${paper.accent} overflow-hidden`}
                        aria-label={`Read ${paper.title}`}
                      >
                        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/20" />
                        <div className="absolute -right-2 bottom-4 h-24 w-24 rounded-full bg-white/10 blur-xl" />
                        <div className="absolute inset-0 p-6 flex flex-col justify-between">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                              White paper
                            </span>
                            <Icon className="h-7 w-7 text-white/80" />
                          </div>
                          <div>
                            <p className="text-[11px] font-medium uppercase tracking-wider text-white/70 mb-1">
                              {paper.category}
                            </p>
                            <p className="text-white font-semibold leading-snug line-clamp-3">
                              {paper.title}
                            </p>
                          </div>
                        </div>
                      </Link>
                      <div className="p-5 flex-1 flex flex-col">
                        <span className="self-start px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 mb-3">
                          {paper.category}
                        </span>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          <Link
                            href={`/resources/white-papers/${paper.slug}`}
                            className="group-hover:text-purple-700 transition-colors line-clamp-2"
                          >
                            {paper.title}
                          </Link>
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-3 flex-1 mb-4">
                          {paper.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                          <span className="flex items-center gap-1">
                            <FileText className="h-3.5 w-3.5" />
                            {paper.pages} pages
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {paper.readingTime}
                          </span>
                        </div>
                        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                          <span className="text-xs text-gray-400">
                            {paper.date}
                          </span>
                          <Link
                            href={`/resources/white-papers/${paper.slug}`}
                            className="inline-flex items-center gap-1 text-sm font-medium text-purple-700 hover:text-purple-900 transition-colors"
                          >
                            More info
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                  <Search className="h-10 w-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No white papers found
                </h3>
                <p className="text-gray-600 mb-6">
                  Try a different search or category to find what you need.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                  className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700 transition-colors"
                >
                  Clear filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-14 rounded-2xl bg-gradient-to-br from-purple-700 to-indigo-800 p-8 sm:p-10 text-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium mb-3">
                  <Download className="h-3.5 w-3.5" />
                  Put the research to work
                </div>
                <h2 className="text-2xl font-bold mb-2">
                  See these ideas in the product
                </h2>
                <p className="text-purple-100 max-w-xl">
                  Explore AI review, digital agreement twins, and compliant
                  e-signatures with a live walkthrough of SpaceSign.
                </p>
              </div>
              <Link
                href="/request-a-demo"
                className="inline-flex shrink-0 items-center gap-2 px-6 py-3 bg-white text-purple-700 rounded-full font-semibold hover:bg-purple-50 transition-colors"
              >
                Request a demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
