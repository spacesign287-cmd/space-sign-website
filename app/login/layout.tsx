import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Public auth screens must stay out of search results. They are intentionally
// crawlable (no robots.txt disallow) so crawlers can see this noindex directive.
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function LoginLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
