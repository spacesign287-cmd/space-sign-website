'use client';

import { usePathname } from 'next/navigation';

export function SEOTags() {
  const pathname = usePathname() || '';

  // 1. Identify which page we are on, mapping localized slugs and redirects to unified keys.
  let cleanPath = pathname;
  if (pathname.startsWith('/de/')) {
    cleanPath = pathname.substring(3);
  } else if (pathname === '/de') {
    cleanPath = '/';
  } else if (pathname.startsWith('/ja-jp/')) {
    cleanPath = pathname.substring(6);
  } else if (pathname === '/ja-jp') {
    cleanPath = '/';
  } else if (pathname.startsWith('/chinese/')) {
    cleanPath = pathname.substring(8);
  } else if (pathname === '/chinese') {
    cleanPath = '/';
  }

  // Normalize cleanPath to ensure it starts with /
  if (!cleanPath.startsWith('/')) {
    cleanPath = '/' + cleanPath;
  }

  // 2. Define the mapped languages for the special pages that don't follow the simple pattern:
  // - Online Notary / E-Notarization
  // - E-Signature / Electronic Signature
  let enPath = cleanPath;
  let dePath = '/de' + cleanPath;
  let jaPath = '/ja-jp' + cleanPath;
  let zhPath = '/chinese' + cleanPath;

  const isNotaryPage = 
    cleanPath === '/online-notary-services' || 
    cleanPath === '/online-notar-dienste' || 
    cleanPath === '/products/e-notarization' ||
    cleanPath === '/de/online-notar-dienste' ||
    cleanPath === '/de/products/e-notarization';

  const isSignaturePage =
    cleanPath === '/electronic-signature-software' ||
    cleanPath === '/digital-signature-software' ||
    cleanPath === '/elektronische-signatur-software' ||
    cleanPath === '/digitale-signatur-software' ||
    cleanPath === '/products/e-signature' ||
    cleanPath === '/de/elektronische-signatur-software' ||
    cleanPath === '/de/digitale-signatur-software' ||
    cleanPath === '/de/products/e-signature';

  if (isNotaryPage) {
    enPath = '/online-notary-services';
    dePath = '/de/online-notar-dienste';
    jaPath = '/ja-jp/products/e-notarization';
    zhPath = '/chinese/products/e-notarization';
  } else if (isSignaturePage) {
    enPath = '/electronic-signature-software';
    dePath = '/de/elektronische-signatur-software';
    jaPath = '/ja-jp/products/e-signature';
    zhPath = '/chinese/products/e-signature';
  } else if (cleanPath === '/') {
    enPath = '/';
    dePath = '/de';
    jaPath = '/ja-jp';
    zhPath = '/chinese';
  }

  const baseUrl = 'https://space-sign.ai';
  const isEnglish = !pathname.startsWith('/de') && !pathname.startsWith('/ja-jp') && !pathname.startsWith('/chinese');
  const needsCanonical = !isEnglish || pathname === '/compare';
  const canonicalUrl = `${baseUrl}${pathname}`;

  return (
    <>
      {needsCanonical && <link rel="canonical" href={canonicalUrl} />}
      <link rel="alternate" hrefLang="en" href={`${baseUrl}${enPath === '/' ? '' : enPath}`} />
      <link rel="alternate" hrefLang="de" href={`${baseUrl}${dePath}`} />
      <link rel="alternate" hrefLang="ja" href={`${baseUrl}${jaPath}`} />
      <link rel="alternate" hrefLang="zh" href={`${baseUrl}${zhPath}`} />
      <link rel="alternate" hrefLang="x-default" href={`${baseUrl}${enPath === '/' ? '' : enPath}`} />
    </>
  );
}
