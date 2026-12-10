import { Instagram, Linkedin, Twitter, Youtube, Github } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ecosystemLinks } from '@/data/ecosystem-links';
//this is the footer component for the website. It includes the company logo, description, social media links, and various navigation links to different sections of the website. The footer is styled with a dark background and light text, and it is responsive to different screen sizes.
export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-black pb-8 pt-16">
      {/* Background gradient matching header style */}
      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Top section: brand + company */}
        <div className="mb-16 flex flex-col gap-12 md:flex-row md:items-start md:justify-between">

          {/* Left:: brand/info/social */}
          <div className="max-w-md">
            <Link
              href="/"
              className="flex items-center rounded-lg px-1 py-1 transition-colors hover:bg-white/5"
              aria-label="Space Sign Home"
            >
              <Image
                src="/images/logo.jpg"
                alt="Space Sign Logo"
                width={40}
                height={40}
                loading="lazy"
                className="h-10 w-10 object-contain"
              />
              <span className="ml-2 text-2xl font-bold text-white">SPACE-SIGN</span>
            </Link>

            <p className="mt-6 max-w-md text-sm text-white/60">
              Secure, AI-powered electronic signature software and digital contract analysis platform. Sign documents electronically with confidence and compliance.
            </p>
            <p className="mt-6 text-xs text-white/50">
              2500 MARCONI AVE, STE 101, SACRAMENTO, CA 95821
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex gap-3">
                <a href="https://x.com/SpaceSign77" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="Twitter">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="https://www.instagram.com/spacesign77/" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="Instagram">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="https://www.youtube.com/@spacesign-u4h" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="YouTube">
                  <Youtube className="h-5 w-5" />
                </a>
                <a href="https://www.linkedin.com/company/space-sign-ai/" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="https://github.com/pmspaceai7-wq/space-sign" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
              </div>
              <span className="text-white/30 text-sm">|</span>
              <Link href="/social-media-platforms" className="text-sm text-white/50 hover:text-white transition-colors">
                All Platforms
              </Link>
            </div>
          </div>

          {/* Right: company links */}
          <div className="w-full md:flex-1">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
              <div>
                <h2 className="text-m font-bold text-white/80">Space AI Ecosystem</h2>
                <div className="mt-3 flex flex-col gap-3">
                  {ecosystemLinks.map((link) =>
                    link.isExternal ? (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/50 transition-colors hover:text-white"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        key={link.name}
                        href={link.url}
                        className="text-sm text-white/50 transition-colors hover:text-white"
                      >
                        {link.name}
                      </Link>
                    )
                  )}
                </div>
              </div>
              <div>
                <h2 className="text-m font-bold text-white/80">Products</h2>
                <div className="mt-3 flex flex-col gap-3">
                  <Link href="/products/e-signature" className="text-sm text-white/50 transition-colors hover:text-white">
                    e-Signature
                  </Link>
                  <Link href="/esign-pdf" className="text-sm text-white/50 transition-colors hover:text-white">
                    eSign PDF Tool
                  </Link>
                  <Link href="/products/e-notarization" className="text-sm text-white/50 transition-colors hover:text-white">
                    e-Notarization
                  </Link>
                  <Link href="/products/iam" className="text-sm text-white/50 transition-colors hover:text-white">
                    Intelligent Agreement Management
                  </Link>
                    <Link href="/products/ai-document-intelligence" className="text-sm text-white/50 transition-colors hover:text-white">
                     AI Document Intelligence
                   </Link>
                  <Link href="/features/artificial-intelligence" className="text-sm text-white/50 transition-colors hover:text-white">
                     Artificial Intelligence
                   </Link>
                  <Link href="/features/integration-capabilities" className="text-sm text-white/50 transition-colors hover:text-white">
                    Integration Capabilities
                  </Link>
                  <Link href="/features/microsoft-365-integration" className="text-sm text-white/50 transition-colors hover:text-white">
                    Microsoft 365 Integration
                  </Link>
                  <Link href="/features/digital-twin" className="text-sm text-white/50 transition-colors hover:text-white">
                    Agreement Digital Twin
                  </Link>
                  <Link href="/pricing" className="text-sm text-white/50 transition-colors hover:text-white">
                    Pricing
                  </Link>
                  <Link href="/compare" className="text-sm text-white/50 transition-colors hover:text-white">
                    Compare
                  </Link>
                  <Link href="/alternatives" className="text-sm text-white/50 transition-colors hover:text-white">
                    Alternatives
                  </Link>
                </div>
              </div>
              <div>
                <h2 className="text-m font-bold text-white/80">Resources</h2>
                <div className="mt-3 flex flex-col gap-3">
                  <Link href="/contract-template-library" className="text-sm text-white/50 transition-colors hover:text-white">
                    Contract Template Library
                  </Link>
                  <Link href="/contract-starter-kit" className="text-sm text-white/50 transition-colors hover:text-white">
                    Contract Starter Kit
                  </Link>
                  <Link href="/signature-readiness-checklist" className="text-sm text-white/50 transition-colors hover:text-white">
                    Signature Readiness Checklist
                  </Link>
                  <Link href="/case-studies" className="text-sm text-white/50 transition-colors hover:text-white">
                    Case Studies
                  </Link>
                  <Link href="/blog" className="text-sm text-white/50 transition-colors hover:text-white">
                    Blog
                  </Link>
                    <Link href="/resources/articles" className="text-sm text-white/50 transition-colors hover:text-white">
                      Articles
                    </Link>
                    <Link href="/resources/books" className="text-sm text-white/50 transition-colors hover:text-white">
                      Books
                    </Link>
                    <Link href="/resources/white-papers" className="text-sm text-white/50 transition-colors hover:text-white">
                      White Papers
                    </Link>
                    <Link href="/resources/academia" className="text-sm text-white/50 transition-colors hover:text-white">
                      For Academia
                    </Link>

                   <Link href="/getting-started" className="text-sm text-white/50 transition-colors hover:text-white">
                     Getting Started
                   </Link>
                   <Link href="/help" className="text-sm text-white/50 transition-colors hover:text-white">
                     Help Center
                   </Link>
                   <Link href="/resources/support" className="text-sm text-white/50 transition-colors hover:text-white">
                     Support
                   </Link>
                    <Link href="/resources/training-events" className="text-sm text-white/50 transition-colors hover:text-white">
                      Training &amp; Events
                    </Link>
                    <Link href="/resources/conference" className="text-sm text-white/50 transition-colors hover:text-white">
                      Conference
                    </Link>
                  <Link href="/tools" className="text-sm text-white/50 transition-colors hover:text-white">
                    Tools
                  </Link>
                  <Link href="/videos" className="text-sm text-white/50 transition-colors hover:text-white">
                    Video
                  </Link>
                </div>
              </div>
              <div>
                <h2 className="text-m font-bold text-white/80">Trust & Security</h2>
                <div className="mt-3 flex flex-col gap-3">
                  <Link href="/ai-trust" className="text-sm text-white/50 transition-colors hover:text-white">
                    AI Trust
                  </Link>
                  <Link href="/trust" className="text-sm text-white/50 transition-colors hover:text-white">
                    knowledge-graph
                  </Link>
                  <Link href="/ai-systems-reference" className="text-sm text-white/50 transition-colors hover:text-white">
                    AI Systems Reference
                  </Link>
                  <Link href="/security" className="text-sm text-white/50 transition-colors hover:text-white">
                    Security
                  </Link>
                  <Link href="/compliance" className="text-sm text-white/50 transition-colors hover:text-white">
                    Compliance
                  </Link>
                  <Link href="/audit-trail-explained" className="text-sm text-white/50 transition-colors hover:text-white">
                    Audit Trail Explained
                  </Link>
                </div>
              </div>
              <div>
                <h2 className="text-m font-bold text-white/80">Company</h2>
                <div className="mt-3 flex flex-col gap-3">
                  <Link href="/aboutus" className="text-sm text-white/50 transition-colors hover:text-white">
                    About Us
                  </Link>
                  <Link href="/clients" className="text-sm text-white/50 transition-colors hover:text-white">
                    Clients &amp; Testimonials
                  </Link>
                  <Link href="/industries" className="text-sm text-white/50 transition-colors hover:text-white">
                    Industries
                  </Link>
                  <Link href="/request-a-demo" className="text-sm text-white/50 transition-colors hover:text-white">
                    Contact
                  </Link>
                  <Link href="/careers" className="text-sm text-white/50 transition-colors hover:text-white">
                    Careers
                  </Link>
                  <Link href="/newsroom" className="text-sm text-white/50 transition-colors hover:text-white">
                    Newsroom
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-3 flex justify-center items-center gap-4">
          <Link href="/termspolicy/privacypolicy" className="text-white/50 transition-colors hover:text-white">
            Privacy Policy
          </Link>
          <Link href="/termspolicy/terms" className="text-white/50 transition-colors hover:text-white">
            Terms of Service
          </Link>
          <Link href="/termspolicy/cookies" className="text-white/50 transition-colors hover:text-white">
            Cookie Policy
          </Link>
          <Link href="/sitemap.xml" className="text-white/50 transition-colors hover:text-white">
            Sitemap
          </Link>
        </div>

        {/* Powered by VeritasGraph */}
        <div className="mt-6 flex flex-col items-center gap-2 border-t border-white/10 pt-6">
          <p className="text-xs text-white/40">
            Powered by{' '}
            <Link href="/trust" className="text-white/60 font-semibold transition-colors hover:text-white">
              VeritasGraph
            </Link>
            {' '}— Knowledge-graph source attribution for every AI insight.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <a
              href="https://github.com/bibinprathap/VeritasGraph"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 transition-colors hover:text-white"
            >
              VeritasGraph on GitHub
            </a>
            <span className="text-white/20">|</span>
            <a
              href="https://bibinprathap.github.io/VeritasGraph/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 transition-colors hover:text-white"
            >
              VeritasGraph Documentation
            </a>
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