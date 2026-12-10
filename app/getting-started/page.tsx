import type { Metadata } from "next";
import EnglishWrapper from "@/components/EnglishWrapper";
import GettingStarted from "@/components/GettingStarted";
import type { GettingStartedFaq } from "@/components/GettingStarted";
import JsonLd from "@/components/seo/JsonLd";

const PAGE_URL = "https://space-sign.ai/getting-started";
const TITLE = "Getting Started | Space Sign";
const DESCRIPTION =
  "New to Space Sign? Learn how to create an account, sign your first PDF, send documents for signature, review contracts with AI, build workflows, and connect the API.";

const faqs: GettingStartedFaq[] = [
  {
    q: "Do I need prior e-signature experience to use Space Sign?",
    a: "No. Space Sign is used by both first-time signers and teams that already run high-volume agreement workflows. With the getting started guide, templates, and how-to videos, you can start effectively even if you are new to electronic signatures.",
  },
  {
    q: "How do I start if I am completely new?",
    a: "The fastest way is to create a free account and read the Getting Started guide. The guide walks you through uploading a document, reviewing it, and sending your first signature request. If you just want to try signing, the eSign PDF tool needs no account.",
  },
  {
    q: "What should I learn first: signing or AI review?",
    a: "Start with the signing fundamentals: sending a document, placing fields, and completing a signature with a valid audit trail. Once that feels familiar, move on to AI document analysis, clause extraction, and risk highlighting, then workflows and the API.",
  },
  {
    q: "Where can I find templates and example documents?",
    a: "The Contract Template Library has ready-to-use agreements you can start from. The help center also includes tutorials that walk through building a signing workflow from a template and comparing two contract versions.",
  },
  {
    q: "Where can I get help if I get stuck?",
    a: "Use the Help Center for documentation and tutorials, browse the FAQ for short answers, and reach the support team at support@spaceaiapp.com. You can also connect with other users on LinkedIn, GitHub, Stack Overflow, YouTube, and X.",
  },
  {
    q: "Why do some users say contract AI has a learning curve?",
    a: "AI review is powerful, so there is more to explore than in a basic signing tool. The advantage is that once you understand clause extraction and risk detection, you can apply the same skills across every agreement you handle.",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Space Sign getting started",
    "how to use Space Sign",
    "e-signature tutorial",
    "electronic signature guide",
    "AI contract analysis tutorial",
    "sign PDF online",
  ],
  alternates: {
    canonical: "/getting-started",
    languages: {
      en: PAGE_URL,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/images/icononly_transparent_nobuffer.png",
        width: 512,
        height: 512,
        alt: "Getting started with Space Sign",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/icononly_transparent_nobuffer.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": "https://space-sign.ai/#website" },
      publisher: { "@id": "https://space-sign.ai/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://space-sign.ai/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Resources",
          item: "https://space-sign.ai/help",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Getting Started",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function GettingStartedPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen">
        <JsonLd id="getting-started-schema" data={jsonLd} />
        <GettingStarted faqs={faqs} />
      </main>
    </EnglishWrapper>
  );
}
