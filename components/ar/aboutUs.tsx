import Link from 'next/link';
import {
  Rocket, Smartphone, FileText, CheckCircle2, LineChart,
  Shield, Building2, Mail, Zap, BookOpen, Layers, Cpu,
  Wrench, Hammer, HeartPulse, Home, User, ShieldCheck, RefreshCcw, Handshake
} from 'lucide-react';
import Image from 'next/image';

export default function ChineseAboutUs() {
  return (
    <section className="relative min-h-screen overflow-hidden">
    
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 pt-28 pb-24 space-y-20">
        {/* Hero */}
        <header className="text-center space-y-8">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#373B6B] via-[#4A4F80] to-[#6E72B8] shadow-lg shadow-[#373B6B]/40 ring-2 ring-white/20">
            <Image src="/images/icononly_transparent_nobuffer.png" alt="شعار Space Sign" width={80} height={80} />
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] bg-clip-text text-transparent">
            SPACE‑SIGN
          </h1>
          <p className="mx-auto max-w-3xl text-lg sm:text-xl text-gray-700 leading-relaxed">
            توقيعات رقمية ذكية وآمنة وبسيطة للتعليم والعمليات الميدانية.
          </p>
          <p className="mx-auto max-w-3xl text-sm sm:text-base text-gray-600">
            Space‑SIGN (الذي طوّرته <span className="font-semibold text-[#373B6B]">SpaceAi</span>) يغيّر طريقة التقاط المؤسسات للتوقيعات والتحقق من المستندات وأتمتة الموافقات — سواء في الفصول الدراسية أو مواقع البناء أو الفحوصات عن بُعد.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="/chinese/request-a-demo" icon={<Zap className="h-4 w-4" />}>احجز عرضًا توضيحيًا</PrimaryButton>
            <OutlineButton href="/chinese/pricing" icon={<Layers className="h-4 w-4" />}>الأسعار</OutlineButton>
            <GhostButton href="mailto:info@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>info@spaceaiapp.com</GhostButton>
          </div>
        </header>

        {/* Mission & Vision */}
        <div className="grid gap-8 md:grid-cols-2">
          <GlassCard title="مهمتنا">
            إزالة الاحتكاك من سير العمل الحاسم عبر جعل التوقيعات الرقمية الآمنة والموثوقة سهلة للغاية — في أي وقت ومكان. نحن نستبدل الورق والموافقات البطيئة والتحقق اليدوي بمنصة ذكية وقابلة للتدقيق وقابلة للتوسع.
          </GlassCard>
          <GlassCard title="رؤيتنا">
            عالم لا تُبطئ فيه الأعمال الورقية التقدّم أبدًا: جميع الموافقات والتصاريح والتوقيعات تتم على منصة آمنة وذكية واحدة — وصول فوري، حماية من الاحتيال، وقابلة للتدقيق في أي وقت.
          </GlassCard>
        </div>

        {/* What we build */}
        <Section heading="ما الذي نبنيه" sub="مصمّم للعمل الحقيقي في أماكن حقيقية.">
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Feature icon={<Smartphone />} title="التوقيع المتوافق مع الجوال" desc="وقّع بسرعة وسهولة على الهواتف والأجهزة اللوحية — دون طباعة أو مسح ضوئي." />
            <Feature icon={<FileText />} title="سير عمل جاهز ميدانيًا" desc="تتزامن النماذج دون اتصال تلقائيًا عند استعادة الاتصال." />
            <Feature icon={<CheckCircle2 />} title="تحقق بمساعدة الذكاء الاصطناعي" desc="فحوصات آلية للتحقق من الإرسالات المشبوهة ووضع علامات عليها." />
            <Feature icon={<LineChart />} title="أتمتة المستندات" desc="تعبئة تلقائية وتحكم في الإصدارات وقوالب للعمليات المتكررة." />
            <Feature icon={<Shield />} title="أمان على مستوى المؤسسات" desc="تخزين مشفّر، والتحكم في الوصول حسب الدور (RBAC)، وسجلات تدقيق لتلبية متطلبات الامتثال." />
            <Feature icon={<Building2 />} title="التكامل" desc="اتصال سلس بأنظمة SIS وLMS وCRM وERP وأنظمة SpaceAi الميدانية." />
          </div>
        </Section>

        {/* Why choose */}
        <Section heading="لماذا يختار العملاء Space‑SIGN">
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              ['السرعة', 'تقليص وقت التوقيع من أيام إلى دقائق.'],
              ['الدقة', 'القضاء على النماذج المفقودة وأخطاء النسخ.'],
              ['الامتثال', 'سجلات موقوتة وقابلة للتحقق وجاهزة للتدقيق.'],
              ['قابلية التوسع', 'من مدرسة واحدة إلى نشر عالمي على مستوى المؤسسات.'],
              ['التكامل', 'يعمل مع مجموعات SIS وLMS وCRM وERP الحالية.'],
            ].map(([t, d]) => (
              <li key={t} className="group relative overflow-hidden rounded-2xl border border-[#4A4F80]/20 bg-white/80 backdrop-blur p-6 shadow-sm transition hover:shadow-md">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_30%,rgba(110,114,184,0.25),transparent_70%)] transition-opacity" />
                <div className="relative flex items-start gap-4">
                  <CheckCircle2 className="h-5 w-5 text-[#373B6B]" />
                  <div>
                    <p className="font-semibold text-gray-900">{t}</p>
                    <p className="mt-1 text-sm text-gray-600">{d}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* Industries */}
         <Section heading="القطاعات التي نخدمها">
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: 'التعليم', desc: 'نماذج الموافقة، والتسجيل، والتصاريح', icon: <BookOpen className="h-5 w-5" /> },
              { label: 'الخدمات الميدانية والتفتيش', desc: 'أوامر العمل والموافقات', icon: <Wrench className="h-5 w-5" /> },
              { label: 'البناء والهندسة', desc: 'التفويض الميداني وتوقيعات السلامة', icon: <Hammer className="h-5 w-5" /> },
              { label: 'الرعاية الصحية', desc: 'نماذج الموافقة والاستلام', icon: <HeartPulse className="h-5 w-5" /> },
              { label: 'العقارات والمرافق', desc: 'عقود الإيجار وقوائم التفتيش', icon: <Home className="h-5 w-5" /> },
            ].map(item => (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-2xl border border-[#4A4F80]/30 bg-gradient-to-br from-white/85 to-[#373B6B0D] p-6 shadow-sm backdrop-blur transition hover:shadow-md hover:border-[#6E72B8]/50"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_25%_20%,rgba(110,114,184,0.25),transparent_70%)] transition-opacity" />
                <div className="relative flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#373B6B] to-[#6E72B8] text-white shadow-md">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{item.label}</p>
                    <p className="mt-1 text-xs text-gray-600">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Values */}
        <Section heading="قيمنا">
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'تصميم يركز على المستخدم', desc: 'تجربة بسيطة للمستخدمين اليوميين.', icon: <User className="h-5 w-5" /> },
              { title: 'الأمان افتراضيًا', desc: 'الخصوصية والثقة مدمجتان في كل طبقة.', icon: <ShieldCheck className="h-5 w-5" /> },
              { title: 'الموثوقية', desc: 'مزامنة وتخزين مرنان للعمل الميداني.', icon: <RefreshCcw className="h-5 w-5" /> },
              { title: 'الابتكار العملي', desc: 'نستخدم الذكاء الاصطناعي فقط عندما يمنع الأخطاء ويوفّر الوقت.', icon: <Cpu className="h-5 w-5" /> },
              { title: 'الشراكة', desc: 'تُقاس بنتائج العملاء.', icon: <Handshake className="h-5 w-5" /> },
            ].map(v => (
              <div
                key={v.title}
                className="group relative overflow-hidden rounded-2xl border border-[#4A4F80]/25 bg-white/80 p-6 shadow-sm backdrop-blur transition hover:shadow-md hover:border-[#6E72B8]/40"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_70%_30%,rgba(110,114,184,0.20),transparent_75%)] transition-opacity" />
                <div className="relative flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#373B6B] to-[#6E72B8] text-white shadow-md">
                    {v.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{v.title}</p>
                    <p className="mt-1 text-xs text-gray-600">{v.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Security & compliance */}
        <Section heading="الأمان والامتثال">
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {[
              'تشفير أثناء النقل وفي حالة السكون',
              'التحكم في الوصول حسب الدور (RBAC) وتسجيل الدخول الموحّد (SSO)',
              'سجلات تدقيق غير قابلة للتغيير وطوابع زمنية مقاومة للتلاعب',
              'ضوابط إقامة البيانات والاحتفاظ بها',
            ].map(item => (
              <li key={item} className="flex items-start gap-4 rounded-xl border border-[#4A4F80]/20 bg-white/80 p-5 shadow-sm">
                <Shield className="h-5 w-5 text-[#373B6B]" />
                <span className="text-sm text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* CTA */}
        <div className="text-center pt-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">هل أنت مستعد للبدء؟</h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="/chinese/request-a-demo" icon={<Zap className="h-4 w-4" />}>احجز عرضًا توضيحيًا</PrimaryButton>
            <OutlineButton href="https://sign.pmspace.ai/signin" icon={<Rocket className="h-4 w-4" />}>ابدأ مجانًا</OutlineButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Sub-components ============ */

function Section({ heading, sub, children }: { heading: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-[#373B6B] to-[#6E72B8] bg-clip-text text-transparent">{heading}</h2>
      {sub && <p className="text-gray-600">{sub}</p>}
      {children}
    </section>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#4A4F80]/25 bg-white/80 p-6 shadow-sm backdrop-blur transition hover:shadow-md hover:border-[#6E72B8]/40">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_30%,rgba(110,114,184,0.20),transparent_75%)] transition-opacity" />
      <div className="relative flex items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#373B6B] to-[#6E72B8] text-white shadow-md">
          {icon}
        </div>
        <div>
          <p className="font-semibold text-gray-900">{title}</p>
          <p className="mt-1 text-xs text-gray-600">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function GlassCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#4A4F80]/30 bg-gradient-to-br from-white/90 to-[#373B6B0D] p-8 shadow-md backdrop-blur">
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_0%,rgba(110,114,184,0.3),transparent_60%)]" />
      <h3 className="relative mb-4 text-xl font-bold text-[#373B6B]">{title}</h3>
      <p className="relative text-gray-700 leading-relaxed">{children}</p>
    </div>
  );
}

function PrimaryButton({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#373B6B] to-[#6E72B8] px-6 py-3 text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105">
      {icon}
      {children}
    </Link>
  );
}

function OutlineButton({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 rounded-xl border-2 border-[#373B6B] px-6 py-3 text-[#373B6B] font-semibold hover:bg-[#373B6B]/5 transition-all">
      {icon}
      {children}
    </Link>
  );
}

function GhostButton({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 px-6 py-3 text-gray-600 font-medium hover:text-[#373B6B] transition-all">
      {icon}
      {children}
    </Link>
  );
}
