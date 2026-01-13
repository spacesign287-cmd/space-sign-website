import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  // SEO-friendly redirects from old product URLs to new keyword-rich URLs
  async redirects() {
    return [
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
        source: '/products/digital-signature',
        destination: '/electronic-signature-software',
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
