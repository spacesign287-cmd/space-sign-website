import { Instagram, Linkedin, Twitter, Youtube, Github } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ArabicFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-black pb-8 pt-16">
      {/* Background gradient matching header style */}
      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Top section: brand + company */}
        <div className="mb-16 flex flex-col gap-12 md:flex-row md:items-start md:justify-between">

          {/* Start: brand/info/social */}
          <div className="max-w-md">
            <Link
              href="/ar"
              className="flex items-center rounded-lg px-1 py-1 transition-colors hover:bg-white/5"
              aria-label="الصفحة الرئيسية لـ Space Sign"
            >
              <Image
                src="/images/logo.jpg"
                alt="شعار Space Sign"
                width={40}
                height={40}
                loading="lazy"
                className="h-10 w-10 object-contain"
              />
              <span className="ms-2 text-2xl font-bold text-white">SPACE-SIGN</span>
            </Link>

            <p className="mt-6 max-w-md text-sm text-white/60">
              أكثر منصة توقيع إلكتروني رقمية أمانًا وسهولةً للمستخدم. وقّع مستنداتك إلكترونيًا بثقة.
            </p>
            <p className="mt-6 text-xs text-white/50">
              2500 MARCONI AVE, STE 101, SACRAMENTO, CA 95821، الولايات المتحدة
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex gap-3">
                <a href="https://x.com/SpaceSign77" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="تويتر">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="https://www.instagram.com/spacesign77/" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="إنستغرام">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="https://www.youtube.com/@spacesign-u4h" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="يوتيوب">
                  <Youtube className="h-5 w-5" />
                </a>
                <a href="https://www.linkedin.com/company/space-sign-ai/" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="لينكدإن">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="https://github.com/pmspaceai7-wq/space-sign" target="_blank" rel="noopener noreferrer" className="text-white/50 transition-all hover:-translate-y-1 hover:text-white" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
              </div>
              <span className="text-white/30 text-sm">|</span>
              <Link href="/social-media-platforms" className="text-sm text-white/50 hover:text-white transition-colors">
                جميع المنصات
              </Link>
            </div>
          </div>

          {/* End: company links */}
          <div className="w-full md:flex-1">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <h2 className="text-m font-bold text-white/80">المنتجات</h2>
                <div className="mt-3 flex flex-col gap-3">
                  <Link href="/ar/products/e-signature" className="text-sm text-white/50 transition-colors hover:text-white">
                    التوقيع الإلكتروني
                  </Link>
                  <Link href="/ar/products/e-notarization" className="text-sm text-white/50 transition-colors hover:text-white">
                    التوثيق الإلكتروني
                  </Link>
                  <Link href="/ar/products/iam" className="text-sm text-white/50 transition-colors hover:text-white">
                    إدارة الاتفاقيات الذكية
                  </Link>
                  <Link href="/ar/products/ai-document-intelligence" className="text-sm text-white/50 transition-colors hover:text-white">
                    ذكاء المستندات بالذكاء الاصطناعي
                  </Link>
                  <Link href="/ar/products/comparison" className="text-sm text-white/50 transition-colors hover:text-white">
                    مقارنة المنتجات
                  </Link>
                  <Link href="/ar/vs" className="text-sm text-white/50 transition-colors hover:text-white">
                    المقارنة
                  </Link>
                </div>
              </div>
              <div>
                <h2 className="text-m font-bold text-white/80">الشركة</h2>
                <div className="mt-3 flex flex-col gap-3">
                  <Link href="/ar/aboutus" className="text-sm text-white/50 transition-colors hover:text-white">
                    من نحن
                  </Link>
                  <Link href="/ar/blog" className="text-sm text-white/50 transition-colors hover:text-white">
                    المدونة
                  </Link>
                  <Link href="/ar/request-a-demo" className="text-sm text-white/50 transition-colors hover:text-white">
                    تواصل معنا
                  </Link>
                  <Link href="/ar/careers" className="text-sm text-white/50 transition-colors hover:text-white">
                    الوظائف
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
            العربية
          </span>
        </div>

        <div className="mt-3 flex justify-center items-center gap-4">
          <Link href="/ar/termspolicy/terms" className="text-white/50 transition-colors hover:text-white">
            شروط الخدمة
          </Link>
          <Link href="/ar/termspolicy/privacypolicy" className="text-white/50 transition-colors hover:text-white">
            سياسة الخصوصية
          </Link>
          <Link href="/ar/termspolicy/cookies" className="text-white/50 transition-colors hover:text-white">
            سياسة ملفات تعريف الارتباط
          </Link>
        </div>


        {/* Legal section */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="text-center text-xs text-white/40">
            © 2025 SPACE-SIGN — منصة التوقيع الإلكتروني للمؤسسات
          </p>
        </div>
      </div>
    </footer>
  );
}
