import { Instagram, Linkedin, Twitter, Youtube, Github } from 'lucide-react';
import Link from 'next/link';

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
                alt="Space Sign Logo"
                className="h-6 w-6 object-contain"
              />
              <span className="ml-2 text-2xl font-bold text-white">SPACE-SIGN</span>
            </Link>
          </div>

          <p className="mb-6 max-w-md text-sm text-white/60">
            The most secure and user-friendly digital e-signature platform. Sign documents electronically with confidence.
          </p>

          {/* Address */}
          <p className="mb-6 text-xs text-white/50">
            2500 MARCONI AVE, STE 101, SACRAMENTO, CA 95821
          </p>

          {/* Social media icons */}
          <div className="flex gap-4">
            <a
              href="https://x.com/SpaceSign77" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 transition-all hover:-translate-y-1 hover:text-white"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/spacesign77/" 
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
            <a
              href="https://github.com/pmspaceai7-wq/space-sign" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 transition-all hover:-translate-y-1 hover:text-white"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
          <div className="flex gap-4 padding-top-4 mt-4">
      <Link href="/termspolicy/terms" className="text-white/50 transition-all hover: hover:text-white">
        Terms of Service
      </Link>
      <Link href="/termspolicy/privacypolicy" className="text-white/50 transition-all hover: hover:text-white">
        Privacy Policy
      </Link>
      <Link href="/termspolicy/cookies" className="text-white/50 transition-all hover: hover:text-white">
        Cookie Policy
      </Link>
    </div>
        </div>

        

        {/* Legal section */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="text-center text-xs text-white/40">
            © 2025 SPACE-SIGN — Built with open-source software licensed under{' '}
            <a 
              href="https://www.gnu.org/licenses/agpl-3.0.html" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 underline transition-colors hover:text-white"
            >
              AGPL v3
            </a>
            . Source code available at{' '}
            <a 
              href="https://github.com/pmspaceai7-wq/space-sign" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 underline transition-colors hover:text-white"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}