import { Instagram, Linkedin, Twitter, Youtube, Github } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ChineseFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-black pb-8 pt-16">
      {/* Background gradient matching header style */}
      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Top section: brand + company */}
        <div className="mb-16 flex flex-col gap-12 md:flex-row md:items-start md:justify-between">

          {/* Left: brand/info/social */}
          <div className="max-w-md">
            <Link
              href="/chinese"
              className="flex items-center rounded-lg px-1 py-1 transition-colors hover:bg-white/5"
              aria-label="Space Sign 主页"
            >
              <Image
                src="/images/logo.jpg"
                alt="Space Sign 标志"
                width={40}
                height={40}
                loading="lazy"
                className="h-10 w-10 object-contain"
              />
              <span className="ml-2 text-2xl font-bold text-white">SPACE-SIGN</span>
            </Link>

            <p className="mt-6 max-w-md text-sm text-white/60">
              最安全、最用户友好的数字电子签名平台。自信地以电子方式签署文档。
            </p>
            <p className="mt-6 text-xs text-white/50">
              2500 MARCONI AVE, STE 101, SACRAMENTO, CA 95821, 美国
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex gap-3">
                <a href="https://x.com/SpaceSign77" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="推特">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="https://www.instagram.com/spacesign77/" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="Instagram">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="https://www.youtube.com/@spacesign-u4h" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="YouTube">
                  <Youtube className="h-5 w-5" />
                </a>
                <a href="https://www.linkedin.com/company/space-sign-ai/" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="领英">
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
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <h2 className="text-m font-bold text-white/80">产品</h2>
                <div className="mt-3 flex flex-col gap-3">
                  <Link href="/chinese/products/e-signature" className="text-sm text-white/50 transition-colors hover:text-white">
                    电子签名
                  </Link>
                  <Link href="/chinese/products/e-notarization" className="text-sm text-white/50 transition-colors hover:text-white">
                    电子公证
                  </Link>
                  <Link href="/chinese/products/iam" className="text-sm text-white/50 transition-colors hover:text-white">
                    �T�����??�rr�r��?+
                  </Link>
                  <Link href="/chinese/products/ai-document-intelligence" className="text-sm text-white/50 transition-colors hover:text-white">
                    AI Document Intelligence
                  </Link>
                  <Link href="/chinese/products/comparison" className="text-sm text-white/50 transition-colors hover:text-white">
                    Product Comparison
                  </Link>
                  <Link href="/chinese/vs" className="text-sm text-white/50 transition-colors hover:text-white">
                    Compare
                  </Link>
                </div>
              </div>
              <div>
                <h2 className="text-m font-bold text-white/80">公司</h2>
                <div className="mt-3 flex flex-col gap-3">
                  <Link href="/chinese/aboutus" className="text-sm text-white/50 transition-colors hover:text-white">
                    关于我们
                  </Link>
                  <Link href="/chinese/blog" className="text-sm text-white/50 transition-colors hover:text-white">
                    博客
                  </Link>
                  <Link href="/chinese/request-a-demo" className="text-sm text-white/50 transition-colors hover:text-white">
                    联系我们
                  </Link>
                  <Link href="/chinese/careers" className="text-sm text-white/50 transition-colors hover:text-white">
                    招聘
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Language Switcher */}
        <div className="mt-3 flex justify-center items-center gap-4 mb-6">
          <Link href="/" className="text-white/70 transition-colors hover:text-white font-medium">
            English
          </Link>
          <span className="text-white/30">|</span>
          <span className="text-purple-400 font-medium">
            中文
          </span>
        </div>

        <div className="mt-3 flex justify-center items-center gap-4">
          <Link href="/chinese/termspolicy/terms" className="text-white/50 transition-colors hover:text-white">
            服务条款
          </Link>
          <Link href="/chinese/termspolicy/privacypolicy" className="text-white/50 transition-colors hover:text-white">
            隐私政策
          </Link>
          <Link href="/chinese/termspolicy/cookies" className="text-white/50 transition-colors hover:text-white">
            Cookie政策
          </Link>
        </div>


        {/* Legal section */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="text-center text-xs text-white/40">
            © 2025 SPACE-SIGN — 企业级电子签名平台
          </p>
        </div>
      </div>
    </footer>
  );
}
