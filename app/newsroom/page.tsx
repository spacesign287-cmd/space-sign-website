import Newsroom from "@/components/Newsroom";
import EnglishWrapper from "@/components/EnglishWrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Newsroom | SpaceSign - Latest News, Press Releases & Updates",
  description:
    "The latest SpaceSign news, press releases, product announcements, security certifications, and service updates — all in one place.",
  keywords: [
    "SpaceSign newsroom",
    "SpaceSign press release",
    "SpaceSign press room",
    "e-signature news",
    "AI contract intelligence announcement",
    "SpaceSign service update",
    "SpaceSign security certification",
    "Microsoft Dynamics 365 e-signature",
    "SOC 2 Type II",
  ],
  alternates: {
    canonical: "/newsroom",
    languages: {
      en: "https://space-sign.ai/newsroom",
      "x-default": "https://space-sign.ai/newsroom",
    },
  },
  openGraph: {
    title: "SpaceSign Newsroom - Latest News & Press Releases",
    description:
      "Announcements, press releases, product news, and service updates from SpaceSign.",
    type: "website",
    url: "https://space-sign.ai/newsroom",
    images: [
      {
        url: "/images/newsroom/press-room-banner.svg",
        alt: "SpaceSign Press Room — news, updates, and announcements",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SpaceSign Newsroom - Latest News & Press Releases",
    description:
      "Announcements, press releases, product news, and service updates from SpaceSign.",
    images: ["/images/newsroom/press-room-banner.svg"],
  },
};

export default function NewsroomPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Newsroom />
      </main>
    </EnglishWrapper>
  );
}
