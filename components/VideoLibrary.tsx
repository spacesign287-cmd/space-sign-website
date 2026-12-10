"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Clock,
  Calendar,
  Film,
  Search,
  X,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import VideoModal from "./VideoModal";

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  category: string;
  duration: string;
  publishedDate: string;
  featured?: boolean;
}

interface VideoLibraryProps {
  videos: VideoItem[];
}

const ALL_CATEGORIES = "All Videos";

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export default function VideoLibrary({ videos }: VideoLibraryProps) {
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES);
  const [query, setQuery] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    videos.forEach((video) => {
      counts.set(video.category, (counts.get(video.category) ?? 0) + 1);
    });
    return [
      { name: ALL_CATEGORIES, count: videos.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [videos]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return videos.filter((video) => {
      const matchesCategory =
        activeCategory === ALL_CATEGORIES || video.category === activeCategory;
      const matchesQuery =
        !needle ||
        video.title.toLowerCase().includes(needle) ||
        video.description.toLowerCase().includes(needle) ||
        video.category.toLowerCase().includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [videos, activeCategory, query]);

  const clearFilters = () => {
    setActiveCategory(ALL_CATEGORIES);
    setQuery("");
  };

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-950 to-blue-950 pb-20 pt-28 md:pb-24 md:pt-32">
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <div className="absolute -left-16 top-10 h-72 w-72 rounded-full bg-purple-500 mix-blend-multiply blur-3xl" />
          <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-blue-500 mix-blend-multiply blur-3xl" />
        </div>

        <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-purple-200 backdrop-blur-sm">
              <Film className="h-4 w-4" />
              Resources / Videos
            </div>

            <h1 className="mb-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              Videos
            </h1>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-blue-100/80 sm:text-lg">
              Product demos, feature walkthroughs, and AI-powered document
              intelligence. Watch how Space Sign turns agreements into secure,
              automated workflows.
            </p>

            <div className="mx-auto mt-8 max-w-xl">
              <div className="group relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-purple-500" />
                <input
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search videos by title or topic..."
                  aria-label="Search videos"
                  className="w-full rounded-2xl bg-white/95 py-3.5 pl-12 pr-11 text-gray-900 placeholder-gray-500 shadow-xl backdrop-blur-sm transition-all focus:outline-none focus:ring-4 focus:ring-purple-500/30"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Library */}
      <section className="bg-gradient-to-b from-gray-50 to-white pb-20 dark:from-gray-950 dark:to-gray-900">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category tabs */}
          <div className="-mt-8 rounded-2xl border border-gray-200/70 bg-white/90 p-2 shadow-lg backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/90">
            <div className="flex items-center gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {categories.map((category) => {
                const active = activeCategory === category.name;
                return (
                  <button
                    key={category.name}
                    onClick={() => setActiveCategory(category.name)}
                    aria-pressed={active}
                    className={`flex flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                      active
                        ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md shadow-purple-500/30"
                        : "text-gray-600 hover:bg-purple-50 hover:text-purple-700 dark:text-gray-300 dark:hover:bg-purple-900/20 dark:hover:text-purple-300"
                    }`}
                  >
                    {active && <Sparkles className="h-4 w-4" />}
                    {category.name}
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                      }`}
                    >
                      {category.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Result header */}
          <div className="mb-6 mt-8 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {activeCategory}
              <span className="ml-2 text-lg font-normal text-gray-500">
                ({filtered.length})
              </span>
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Click any video to watch
            </p>
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={`${activeCategory}-${query}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filtered.map((video, index) => (
                  <motion.article
                    key={video.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                    whileHover={{ y: -4 }}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/70 bg-white shadow-md transition-shadow duration-300 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
                  >
                    {/* Thumbnail */}
                    <button
                      onClick={() => setSelectedVideo(video)}
                      aria-label={`Watch video: ${video.title}`}
                      className="relative block aspect-video w-full overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/50"
                    >
                      <Image
                        src={video.thumbnailUrl}
                        alt={`Video thumbnail for ${video.title}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-purple-700 backdrop-blur-sm">
                        {video.category}
                      </span>

                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        <Clock className="h-3 w-3" />
                        {video.duration}
                      </span>

                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white shadow-xl backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-purple-400 group-hover:bg-purple-600/90">
                          <Play className="ml-0.5 h-6 w-6 fill-current" />
                        </span>
                      </span>
                    </button>

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="mb-2 line-clamp-2 text-base font-bold leading-snug text-gray-900 transition-colors group-hover:text-purple-700 dark:text-white dark:group-hover:text-purple-300">
                        {video.title}
                      </h3>

                      <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                        {video.description}
                      </p>

                      <div className="flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-800">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(video.publishedDate)}
                        </span>

                        <button
                          onClick={() => setSelectedVideo(video)}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-600 transition-colors hover:text-purple-700 focus:outline-none focus-visible:underline dark:text-purple-400 dark:hover:text-purple-300"
                        >
                          Watch
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-dashed border-gray-300 bg-white/60 py-16 text-center dark:border-gray-700 dark:bg-gray-900/60"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                  No videos found
                </h3>
                <p className="mb-6 text-gray-600 dark:text-gray-400">
                  Try a different search term or category.
                </p>
                <button
                  onClick={clearFilters}
                  className="rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:from-purple-700 hover:to-blue-700"
                >
                  Clear filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <VideoModal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        videoUrl={selectedVideo?.videoUrl ?? ""}
        thumbnailUrl={selectedVideo?.thumbnailUrl ?? ""}
        title={selectedVideo?.title ?? ""}
      />
    </div>
  );
}
