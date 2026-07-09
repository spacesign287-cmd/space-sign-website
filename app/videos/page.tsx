import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import EnglishWrapper from "@/components/EnglishWrapper";
import VideoPlayer from "@/components/VideoPlayer";
import videosData from "@/data/videos.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video Library | Space Sign",
  description: "Watch Space Sign product demonstrations, tutorials, and feature highlights. Learn how our AI-powered contract analysis and e-signature platform simplifies document workflows.",
  alternates: {
        canonical: '/videos',
        languages: {
            'en': 'https://space-sign.ai/videos',
            'de': 'https://space-sign.ai/de/videos',
            'ja': 'https://space-sign.ai/ja-jp/videos',
            'zh': 'https://space-sign.ai/chinese/videos',
            'x-default': 'https://space-sign.ai/videos',
        },
    },
};

export default function VideosPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg pt-24 pb-16 md:pb-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Home
            </Link>
          </div>

          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100/80 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-semibold tracking-wide uppercase mb-4 border border-purple-200/50 dark:border-purple-800/50">
              Resources
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
              Video{" "}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Library
              </span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-450">
              Explore our walkthroughs, product walkthroughs, and step-by-step guides to see how Space Sign can automate your document intelligence.
            </p>
          </div>

          {/* Videos Grid / Center Container (Single Video Safe) */}
          <div className="flex justify-center w-full">
            <div className="w-full max-w-2xl">
              {videosData.map((video, idx) => (
                <div
                  key={idx}
                  className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-lg overflow-hidden hover:shadow-xl hover:border-purple-300 dark:hover:border-purple-800/80 transition-all duration-300 flex flex-col"
                >
                  {/* Reusable lazy-loaded Video Player */}
                  <VideoPlayer
                    videoUrl={video.videoUrl}
                    thumbnailUrl={video.thumbnailUrl}
                    title={video.title}
                  />

                  {/* Card Meta & Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Badge and Video Metadata */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-405 font-medium mb-4">
                        <span className="px-2.5 py-1 rounded-full bg-purple-100/80 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 font-semibold">
                          {video.category}
                        </span>
                        
                        <div className="flex items-center gap-1.5 ml-1">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{video.duration} mins</span>
                        </div>

                        <div className="flex items-center gap-1.5 ml-1">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>
                            {new Date(video.publishedDate).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Video Title */}
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white leading-snug mb-3">
                        {video.title}
                      </h2>

                      {/* Content Slot / Description */}
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed whitespace-pre-wrap">
                        {video.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </EnglishWrapper>
  );
}
