import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/image/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/pdf.worker.min.mjs',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:path(robots\\.txt|favicon\\.ico|sitemap\\.xml|llms\\.txt)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=3600',
          },
        ],
      },
      // AI discovery endpoints (Phase 15): cacheable, public, revalidated hourly
      {
        source: '/:path(llms-full\\.txt|pricing\\.md)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=3600',
          },
          {
            key: 'Content-Type',
            value: 'text/markdown; charset=utf-8',
          },
        ],
      },
      {
        source: '/.well-known/ai.txt',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=3600',
          },
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
        ],
      },
      {
        source: '/ai/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=3600',
          },
          {
            key: 'Content-Type',
            value: 'application/json; charset=utf-8',
          },
        ],
      },
    ];
  },
  // SEO-friendly redirects from old product URLs to new keyword-rich URLs
  async redirects() {
    return [
      // Unify duplicate intent URLs - redirect digital-signature to electronic-signature
      {
        source: '/digital-signature-software',
        destination: '/electronic-signature-software',
        permanent: true, // 301 redirect for SEO consolidation
      },
        {
          source: '/digital-signature-software/:path*',
          destination: '/electronic-signature-software/:path*',
          permanent: true,
        },
        {
          source: '/de/digitale-signatur-software',
          destination: '/de/elektronische-signatur-software',
          permanent: true,
        },
        // E-signature redirects
      {
        source: '/products/e-signature',
        destination: '/electronic-signature-software',
        permanent: true, // 301 redirect for SEO
      },
      {
        source: '/products/e-signature/:path*',
        destination: '/electronic-signature-software/:path*',
        permanent: true,
      },
      {
        source: '/products/esignature',
        destination: '/electronic-signature-software',
        permanent: true,
      },
        {
          source: '/products/e-signature/:path*',
          destination: '/electronic-signature-software/:path*',
          permanent: true,
        },
        {
          source: '/de/products/e-signature',
          destination: '/de/elektronische-signatur-software',
          permanent: true,
        },
        // E-notarization redirects
      {
        source: '/products/e-notarization',
        destination: '/online-notary-services',
        permanent: true,
      },
        {
          source: '/products/e-notarization/:path*',
          destination: '/online-notary-services/:path*',
          permanent: true,
        },
        {
          source: '/de/products/e-notarization',
          destination: '/de/online-notar-dienste',
          permanent: true,
        },
        {
          source: '/vs',
          destination: '/compare',
          permanent: true,
        },
      {
        source: '/products/notarization',
        destination: '/online-notary-services',
        permanent: true,
      },
      {
        source: '/products/digital-notary',
        destination: '/online-notary-services',
        permanent: true,
      },
      {
        source: '/products/ron',
        destination: '/online-notary-services',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
