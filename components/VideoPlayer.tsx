"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

interface VideoPlayerProps {
  videoUrl: string;
  thumbnailUrl: string;
  title: string;
  aspectRatio?: string; // defaults to aspect-video
}

const getYoutubeId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

export default function VideoPlayer({
  videoUrl,
  thumbnailUrl,
  title,
  aspectRatio = "aspect-video",
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const videoId = getYoutubeId(videoUrl) || (thumbnailUrl.match(/\/vi\/([^/]+)\//)?.[1] || null);

  const [thumbSrc, setThumbSrc] = useState(thumbnailUrl);
  const [hasError, setHasError] = useState(false);
  const [hasFallbackFailed, setHasFallbackFailed] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const handlePlayClick = () => {
    setIsPlaying(true);
  };

  const handleImgError = () => {
    if (!hasError && videoId && thumbSrc.includes("maxresdefault.jpg")) {
      setHasError(true);
      setThumbSrc(`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`);
    } else {
      setHasFallbackFailed(true);
    }
  };

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-gray-200/50 dark:border-gray-800 bg-black ${aspectRatio} shadow-md`}
    >
      {!isPlaying ? (
        <button
          onClick={handlePlayClick}
          className="group absolute inset-0 w-full h-full focus:outline-none focus:ring-4 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-black transition-all cursor-pointer"
          aria-label={`Play video: ${title}`}
        >
          {/* Thumbnail Image */}
          <div className="relative w-full h-full overflow-hidden">
            {hasFallbackFailed ? (
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-950 to-indigo-950 flex items-center justify-center" />
            ) : (
              <Image
                src={thumbSrc}
                alt={`Video thumbnail for ${title}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
                onError={handleImgError}
                className={`object-cover object-center w-full h-full select-none ${
                  prefersReducedMotion
                    ? ""
                    : "transition-transform duration-700 ease-out group-hover:scale-105 group-focus:scale-105"
                }`}
              />
            )}
            {/* Dark glass overlay */}
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/25 transition-colors duration-300"></div>
          </div>

          {/* Centered Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-white/40 bg-white/10 dark:bg-black/20 text-white shadow-xl backdrop-blur-md ${
                prefersReducedMotion
                  ? ""
                  : "transition-all duration-300 group-hover:scale-110 group-hover:bg-purple-600/90 group-hover:border-purple-400 group-focus:scale-110 group-focus:bg-purple-600/90 group-focus:border-purple-400"
              } active:scale-95`}
            >
              <Play
                className={`h-7 w-7 sm:h-9 sm:w-9 fill-current ml-1 text-white ${
                  prefersReducedMotion
                    ? ""
                    : "transition-transform duration-300 group-hover:translate-x-0.5"
                }`}
              />
            </div>
          </div>
        </button>
      ) : (
        <iframe
          src={`${videoUrl}${
            videoUrl.includes("?") ? "&" : "?"
          }autoplay=${prefersReducedMotion ? "0" : "1"}&rel=0&modestbranding=1`}
          title={title}
          className="absolute inset-0 w-full h-full rounded-xl border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          autoFocus
        ></iframe>
      )}
    </div>
  );
}
