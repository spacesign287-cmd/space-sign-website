import Link from 'next/link';
import {
  Shield, Code2, ServerCog, Database, BrainCircuit, Lock, Mail, Rocket, Layers, Cpu, CloudCog, Users,
  BriefcaseBusiness
} from 'lucide-react';

export default function Careers() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 pt-28 pb-24 space-y-20">
        {/* Hero */}
        <header className="text-center space-y-8">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#373B6B] via-[#4A4F80] to-[#6E72B8] shadow-lg shadow-[#373B6B]/40 ring-2 ring-white/20">
            <BriefcaseBusiness className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] bg-clip-text text-transparent">
            الوظائف
          </h1>
          <p className="mx-auto max-w-3xl text-lg sm:text-xl text-gray-700 leading-relaxed">
            انضم إلينا لبناء توقيعات رقمية آمنة وذكية وسلسة للعالم.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="mailto:jthomas@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>قدّم الآن</PrimaryButton>
            <OutlineButton href="/chinese/aboutus" icon={<Users className="h-4 w-4" />}>من نحن</OutlineButton>
          </div>
        </header>

        {/* Open roles */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">الوظائف الشاغرة</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {roles.map(r => (
              <RoleCard key={r.title} {...r} />
            ))}
          </div>
        </section>

        {/* Culture / Why join */}
        <section className="grid gap-10 md:grid-cols-2">
          <GlassBlock title="لماذا تنضم إلى Space‑SIGN">
            • ساهم في منتج يُستخدم في الفصول الدراسية ومواقع البناء والتفتيش عن بُعد.<br/>
            • اعمل ضمن فريق عملي ومتواضع يقدّر النتائج لا الضجيج.<br/>
            • أثّر في الهندسة المبكرة بينما نتوسّع عالميًا.<br/>
            • تعامل مع الأمان والمزامنة دون اتصال والذكاء الاصطناعي التطبيقي وسجلات التدقيق عالية النزاهة.
          </GlassBlock>
          <GlassBlock title="تركيزنا التقني">
            نكرّر باستخدام TypeScript / React، وخدمات Node + Python، وأحمال العمل المُحوَّصة، وتدفقات الأحداث، والتضمينات للتحقق الذكي. الأمان والموثوقية يقودان كل القرارات.
          </GlassBlock>
        </section>

        {/* CTA */}
        <div className="relative rounded-3xl overflow-hidden border border-[#373B6B]/30 bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] p-[2px] shadow-lg">
          <div className="rounded-3xl bg-white/95 backdrop-blur px-8 py-12 flex flex-col items-center text-center gap-6">
            <h3 className="text-2xl font-bold text-gray-900">هل أنت مستعد للتقديم؟</h3>
            <p className="max-w-2xl text-sm text-gray-600">
              أرسل بريدًا إلكترونيًا موجزًا يتضمن الوظيفة ورابط السيرة الذاتية أو GitHub أو ملف الأعمال، مع وصف موجز للمشكلة التي حللتها.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <PrimaryButton href="mailto:jthomas@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>قدّم عبر البريد الإلكتروني</PrimaryButton>
              <OutlineButton href="/chinese/request-a-demo" icon={<Rocket className="h-4 w-4" />}>اطّلع على المنتج</OutlineButton>
              <GhostButton href="/chinese/pricing" icon={<Layers className="h-4 w-4" />}>الأسعار</GhostButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Data */
const roles: Role[] = [
  {
    title: 'أخصائي أمن',
    level: 'خبير · 4–5 سنوات',
    icon: <Lock className="h-5 w-5" />,
    focus: 'أمان التطبيقات، ونمذجة التهديدات، ومواءمة الامتثال (SOC2 / مسار GDPR).',
    stack: 'إدارة الأسرار، والتحليل الثابت، وتقوية الحاويات، ودورة حياة المفاتيح.',
    impact: 'رفع حالة الثقة وتضمين ضوابط الأمان مبكرًا.'
  },
  {
    title: 'مطوّر متكدس MERN',
    level: 'متوسط · 3–4 سنوات',
    icon: <Code2 className="h-5 w-5" />,
    focus: 'تسليم الميزات عبر خدمات React / Node وطبقة Graph.',
    stack: 'TypeScript، React، Node، MongoDB، REST/GraphQL، الاختبار.',
    impact: 'امتلاك السرعة والجودة من واجهة المستخدم إلى API من البداية للنهاية.'
  },
  {
    title: 'مطوّر Python',
    level: 'متوسط · 2–3 سنوات',
    icon: <Cpu className="h-5 w-5" />,
    focus: 'أتمتة الواجهة الخلفية، ومنطق التوقيع، ونقاط ربط التحقق بمساعدة الذكاء الاصطناعي.',
    stack: 'Python، FastAPI، قوائم المهام، التضمينات، المراقبة.',
    impact: 'تحسين إنتاجية التحقق وتقليل النتائج الإيجابية الكاذبة.'
  },
  {
    title: 'مهندس بيانات',
    level: 'متوسط · 3–4 سنوات',
    icon: <Database className="h-5 w-5" />,
    focus: 'خطوط البيانات، وبوابات الجودة، ومستودعات تحليلية للاستخدام والنزاهة.',
    stack: 'ETL، تدفقات الأحداث، نمذجة المستودع، أدوات تتبّع الأصل.',
    impact: 'تمكين قرارات المنتج وكشف المخاطر عبر بيانات نظيفة.'
  },
  {
    title: 'مهندس DevOps / منصة',
    level: 'خبير · 4–5 سنوات',
    icon: <CloudCog className="h-5 w-5" />,
    focus: 'بنية تحتية قابلة للتوسع، CI/CD، جاهزية المناطق المتعددة، حالة التكلفة.',
    stack: 'IaC، تنسيق الحاويات، المقاييس، التخزين المؤقت، نشر دون توقف.',
    impact: 'تحسين الموثوقية والثقة في النشر.'
  },
  {
    title: 'مصمم منتجات',
    level: 'متوسط · 2–4 سنوات',
    icon: <Layers className="h-5 w-5" />,
    focus: 'مسارات توقيع منخفضة الاحتكاك، وتجربة استخدام دون اتصال، والوضوح، وإشارات الثقة.',
    stack: 'مخططات أولية، أنظمة تصميم، إمكانية الوصول، تكرار سريع.',
    impact: 'دفع التبنّي عبر تجربة بديهية وموثوقة.'
  }
];

/* Types */
interface Role {
  title: string;
  level: string;
  icon: React.ReactNode;
  focus: string;
  stack: string;
  impact: string;
}

/* Components */
function RoleCard({ title, level, icon, focus, stack, impact }: Role) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#4A4F80]/25 bg-white/80 backdrop-blur p-6 shadow-sm transition hover:shadow-md hover:border-[#6E72B8]/40">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_70%_30%,rgba(110,114,184,0.20),transparent_75%)] transition-opacity" />
      <div className="relative flex items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#373B6B] to-[#6E72B8] text-white shadow-md">
          {icon}
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-900">{title}</p>
          <p className="text-xs font-medium tracking-wide text-[#373B6B]">{level}</p>
          <div className="mt-3 space-y-2 text-xs text-gray-600">
            <p><span className="font-semibold text-gray-700">التخصص:</span> {focus}</p>
            <p><span className="font-semibold text-gray-700">التقنيات:</span> {stack}</p>
            <p><span className="font-semibold text-gray-700">التأثير:</span> {impact}</p>
          </div>
          <div className="mt-4 flex gap-2">
            <ApplyButton role={title} />
          </div>
        </div>
      </div>
    </div>
  );
}

function GlassBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-[#4A4F80]/25 bg-white/70 backdrop-blur-xl p-8 shadow-sm transition hover:shadow-md">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_30%,rgba(110,114,184,0.25),transparent_70%)] transition-opacity" />
      <h3 className="relative text-xl font-semibold text-gray-900">{title}</h3>
      <p className="relative mt-4 text-sm leading-relaxed text-gray-700">{children}</p>
    </div>
  );
}

/* Buttons */
function PrimaryButton({ href, icon, children }: { href: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] px-6 py-3 text-white text-sm font-medium shadow-lg shadow-[#373B6B]/30 transition hover:shadow-[#373B6B]/50 hover:-translate-y-0.5"
    >
      {icon}{children}
    </Link>
  );
}
function OutlineButton({ href, icon, children }: { href: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-xl border border-[#4A4F80]/40 bg-white/80 px-6 py-3 text-sm font-medium text-[#373B6B] shadow-sm backdrop-blur transition hover:bg-[#373B6B]/5"
    >
      {icon}{children}
    </Link>
  );
}
function GhostButton({ href, icon, children }: { href: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-xl bg-white/60 px-6 py-3 text-sm font-medium text-[#373B6B] shadow-sm backdrop-blur transition hover:bg-white"
    >
      {icon}{children}
    </Link>
  );
}
function ApplyButton({ role }: { role: string }) {
  const subject = encodeURIComponent(`التقديم: ${role}`);
  return (
    <a
      href={`mailto:jthomas@spaceaiapp.com?subject=${subject}`}
      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#373B6B] to-[#6E72B8] px-3 py-2 text-xs font-medium text-white shadow-sm hover:shadow-md transition"
    >
      <Mail className="h-3 w-3" /> قدّم
    </a>
  );
}
