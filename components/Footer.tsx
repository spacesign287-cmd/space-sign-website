import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import Link from 'next/link'; // Import the Link component from Next.js

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-black pb-8 pt-16">
      {/* Background gradient matching header style */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(140,69,255,0.15),transparent_60%)]"></div>

      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Company info section - centered layout */}
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="mb-5 flex items-center">
            <Link
              href="/"
              className="flex items-center rounded-lg px-1 py-1 transition-colors hover:bg-white/5"
              aria-label="Space Sign Home"
            >
              <img
                src="/images/icononly_transparent_nobuffer.png"
                alt="Space Sign Logo" // Added "Logo" for better alt text
                className="h-6 w-6 object-contain"
              />
              {/* Corrected the typo and adjusted margin */}
              <span className="ml-2 text-2xl font-bold text-white">SPACE-SIGN</span>
            </Link>
          </div>

          <p className="mb-6 max-w-md text-sm text-white/60">
            The most secure and user-friendly digital e-signature platform. Sign documents electronically with confidence.
          </p>

          {/* Social media icons */}
          <div className="flex gap-4">
            <a
              href="https://x.com/pmspace0707" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 transition-all hover:-translate-y-1 hover:text-white"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/space_ai77/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 transition-all hover:-translate-y-1 hover:text-white"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://www.youtube.com/@spaceai-7" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 transition-all hover:-translate-y-1 hover:text-white"
              aria-label="YouTube"
            >
              <Youtube className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/company/spaceaiapp.com/posts/?feedView=all" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 transition-all hover:-translate-y-1 hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Legal section */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <span className="text-xs text-white/40">©2025 SPACE-SIGN. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}