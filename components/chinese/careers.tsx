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
            职业机会
          </h1>
          <p className="mx-auto max-w-3xl text-lg sm:text-xl text-gray-700 leading-relaxed">
            加入我们，为世界构建安全、智能、无摩擦的数字签名。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="mailto:jthomas@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>立即申请</PrimaryButton>
            <OutlineButton href="/chinese/aboutus" icon={<Users className="h-4 w-4" />}>关于我们</OutlineButton>
          </div>
        </header>

        {/* Open roles */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">开放职位</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {roles.map(r => (
              <RoleCard key={r.title} {...r} />
            ))}
          </div>
        </section>

        {/* Culture / Why join */}
        <section className="grid gap-10 md:grid-cols-2">
          <GlassBlock title="为什么加入Space‑SIGN">
            • 交付在教室、建筑工地和远程检查中使用的产品。<br/>
            • 在一个务实、低自我的团队中工作，重视结果而非噪音。<br/>
            • 在我们全球扩展时影响早期架构。<br/>
            • 处理安全、离线同步、应用AI和高完整性审计跟踪。
          </GlassBlock>
          <GlassBlock title="我们的技术重点">
            我们使用TypeScript / React、Node + Python服务、容器化工作负载、事件流和嵌入进行迭代，以实现智能验证。安全性和可靠性驱动所有决策。
          </GlassBlock>
        </section>

        {/* CTA */}
        <div className="relative rounded-3xl overflow-hidden border border-[#373B6B]/30 bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] p-[2px] shadow-lg">
          <div className="rounded-3xl bg-white/95 backdrop-blur px-8 py-12 flex flex-col items-center text-center gap-6">
            <h3 className="text-2xl font-bold text-gray-900">准备好申请了吗？</h3>
            <p className="max-w-2xl text-sm text-gray-600">
              发送一封简洁的电子邮件，包含职位、简历链接、GitHub或作品集，以及您解决的问题的简要说明。
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <PrimaryButton href="mailto:jthomas@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>电子邮件申请</PrimaryButton>
              <OutlineButton href="/chinese/request-a-demo" icon={<Rocket className="h-4 w-4" />}>查看产品</OutlineButton>
              <GhostButton href="/chinese/pricing" icon={<Layers className="h-4 w-4" />}>定价</GhostButton>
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
    title: '安全专家',
    level: '高级 · 4–5年',
    icon: <Lock className="h-5 w-5" />,
    focus: '应用安全、威胁建模、合规性对齐（SOC2 / GDPR路径）。',
    stack: '机密管理、静态分析、容器加固、密钥生命周期。',
    impact: '提升信任态势并尽早嵌入安全控制。'
  },
  {
    title: 'MERN堆栈开发人员',
    level: '中级 · 3–4年',
    icon: <Code2 className="h-5 w-5" />,
    focus: '跨React / Node服务和Graph层的功能交付。',
    stack: 'TypeScript、React、Node、MongoDB、REST/GraphQL、测试。',
    impact: '拥有端到端的UI到API速度和质量。'
  },
  {
    title: 'Python开发人员',
    level: '中级 · 2–3年',
    icon: <Cpu className="h-5 w-5" />,
    focus: '后端自动化、签名逻辑、AI辅助验证挂钩。',
    stack: 'Python、FastAPI、任务队列、嵌入、可观察性。',
    impact: '优化验证吞吐量并减少误报。'
  },
  {
    title: '数据工程师',
    level: '中级 · 3–4年',
    icon: <Database className="h-5 w-5" />,
    focus: '管道、质量门控、用于使用和完整性的分析集市。',
    stack: 'ETL、事件流、仓库建模、血缘工具。',
    impact: '通过干净的数据启用产品决策和风险检测。'
  },
  {
    title: 'DevOps / 平台工程师',
    level: '高级 · 4–5年',
    icon: <CloudCog className="h-5 w-5" />,
    focus: '可扩展基础设施、CI/CD、多区域准备、成本态势。',
    stack: 'IaC、容器编排、指标、缓存、零停机部署。',
    impact: '提高可靠性和部署信心。'
  },
  {
    title: '产品设计师',
    level: '中级 · 2–4年',
    icon: <Layers className="h-5 w-5" />,
    focus: '低摩擦签名流程、离线UX、清晰度和信任提示。',
    stack: '线框图、设计系统、可访问性、快速迭代。',
    impact: '通过直观、可信的体验推动采用。'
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
            <p><span className="font-semibold text-gray-700">重点：</span> {focus}</p>
            <p><span className="font-semibold text-gray-700">技术栈：</span> {stack}</p>
            <p><span className="font-semibold text-gray-700">影响：</span> {impact}</p>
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
  const subject = encodeURIComponent(`申请：${role}`);
  return (
    <a
      href={`mailto:jthomas@spaceaiapp.com?subject=${subject}`}
      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#373B6B] to-[#6E72B8] px-3 py-2 text-xs font-medium text-white shadow-sm hover:shadow-md transition"
    >
      <Mail className="h-3 w-3" /> 申请
    </a>
  );
}
