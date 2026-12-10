import React from "react";
import EnglishWrapper from "@/components/EnglishWrapper";
import VideoLibrary from "@/components/VideoLibrary";
import videosData from "@/data/videos.json";
import type { Metadata } from "next";

const videos = videosData.map((video) => ({
  id: video.id,
  title: video.title,
  description: video.description,
  thumbnailUrl: video.thumbnailUrl,
  videoUrl: video.videoUrl,
  category: video.category,
  duration: video.duration,
  publishedDate: video.publishedDate,
  featured: video.featured,
}));

export const metadata: Metadata = {
  title: "Videos | Product Demos & Tutorials | Space Sign",
  description:
    "Watch Space Sign product demos, feature walkthroughs, and AI document analysis videos. See how secure e-signatures and contract intelligence simplify document workflows.",
  keywords: [
    "Space Sign videos",
    "e-signature demo",
    "AI contract analysis video",
    "document automation tutorial",
    "electronic signature walkthrough",
  ],
  alternates: {
    canonical: "/videos",
    languages: {
      "x-default": "https://space-sign.ai/videos",
    },
  },
  openGraph: {
    title: "Videos | Product Demos & Tutorials | Space Sign",
    description:
      "Watch Space Sign product demos, feature walkthroughs, and AI document analysis videos.",
    type: "website",
    url: "https://space-sign.ai/videos",
  },
};

const videoJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Space Sign Video Library",
  itemListElement: videos.map((video, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "VideoObject",
      name: video.title,
      description: video.description,
      thumbnailUrl: video.thumbnailUrl,
      uploadDate: video.publishedDate,
      embedUrl: video.videoUrl,
      contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
    },
  })),
};

export default function VideosPage() {
  return (
    <EnglishWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      <main className="min-h-screen">
        <VideoLibrary videos={videos} />
      </main>
    </EnglishWrapper>
  );
}
