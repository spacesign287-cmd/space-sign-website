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
            <Image src="/images/icononly_transparent_nobuffer.png" alt="Space Sign 标志" width={80} height={80} />
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] bg-clip-text text-transparent">
            SPACE‑SIGN
          </h1>
          <p className="mx-auto max-w-3xl text-lg sm:text-xl text-gray-700 leading-relaxed">
            为教育和现场运营带来智能、安全且简单的数字签名。
          </p>
          <p className="mx-auto max-w-3xl text-sm sm:text-base text-gray-600">
            Space‑SIGN（由 <span className="font-semibold text-[#373B6B]">SpaceAi</span> 开发）改变了组织捕获签名、验证文档和自动化审批的方式——无论是在教室、建筑工地还是远程检查中。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="/chinese/request-a-demo" icon={<Zap className="h-4 w-4" />}>预约演示</PrimaryButton>
            <OutlineButton href="/chinese/pricing" icon={<Layers className="h-4 w-4" />}>价格</OutlineButton>
            <GhostButton href="mailto:info@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>info@spaceaiapp.com</GhostButton>
          </div>
        </header>

        {/* Mission & Vision */}
        <div className="grid gap-8 md:grid-cols-2">
          <GlassCard title="我们的使命">
            通过使安全、可信的数字签名变得毫不费力，消除关键工作流程中的摩擦——随时随地。我们用智能、可审计、可扩展的平台取代纸张、缓慢的审批和手动验证。
          </GlassCard>
          <GlassCard title="我们的愿景">
            一个文书工作永远不会减慢进度的世界：所有审批、同意和签名都在一个安全、智能的平台上进行——即时访问、防欺诈且随时可审计。
          </GlassCard>
        </div>

        {/* What we build */}
        <Section heading="我们构建什么" sub="专为真实场所的真实工作而设计。">
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Feature icon={<Smartphone />} title="移动优先签名" desc="在手机和平板电脑上快速、简单地签名——无需打印或扫描。" />
            <Feature icon={<FileText />} title="现场就绪工作流程" desc="离线表单在恢复连接时自动同步。" />
            <Feature icon={<CheckCircle2 />} title="AI辅助验证" desc="自动检查以验证和标记可疑提交。" />
            <Feature icon={<LineChart />} title="文档自动化" desc="用于可重复流程的自动填充、版本控制和模板。" />
            <Feature icon={<Shield />} title="企业级安全" desc="加密存储、RBAC、审计追踪以满足合规需求。" />
            <Feature icon={<Building2 />} title="集成" desc="无缝连接SIS、LMS、CRM、ERP和SpaceAi现场系统。" />
          </div>
        </Section>

        {/* Why choose */}
        <Section heading="客户为什么选择 Space‑SIGN">
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              ['速度', '将签署时间从数天缩短到几分钟。'],
              ['准确性', '消除丢失的表单和抄录错误。'],
              ['合规性', '带时间戳、可验证、随时可审计的记录。'],
              ['可扩展性', '从一所学校到全球企业部署。'],
              ['集成', '与现有的SIS、LMS、CRM、ERP堆栈配合使用。'],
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
         <Section heading="我们服务的行业">
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: '教育', desc: '同意书、入学、许可', icon: <BookOpen className="h-5 w-5" /> },
              { label: '现场服务与检查', desc: '工单、审批', icon: <Wrench className="h-5 w-5" /> },
              { label: '建筑与工程', desc: '现场授权、安全签字', icon: <Hammer className="h-5 w-5" /> },
              { label: '医疗保健', desc: '同意书和接收表', icon: <HeartPulse className="h-5 w-5" /> },
              { label: '房地产与设施', desc: '租约、检查清单', icon: <Home className="h-5 w-5" /> },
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
        <Section heading="我们的价值观">
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: '用户至上设计', desc: '为日常使用者提供简单体验。', icon: <User className="h-5 w-5" /> },
              { title: '默认安全', desc: '隐私和信任内置于每一层。', icon: <ShieldCheck className="h-5 w-5" /> },
              { title: '可靠性', desc: '用于现场工作的弹性同步和存储。', icon: <RefreshCcw className="h-5 w-5" /> },
              { title: '实用创新', desc: '仅在能防止错误和节省时间时使用AI。', icon: <Cpu className="h-5 w-5" /> },
              { title: '合作伙伴关系', desc: '以客户成果衡量。', icon: <Handshake className="h-5 w-5" /> },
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
        <Section heading="安全与合规">
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {[
              '传输和静态加密',
              '基于角色的访问控制（RBAC）和SSO',
              '不可变的审计追踪和防篡改时间戳',
              '数据驻留和保留控制',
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
          <h2 className="text-3xl font-bold text-gray-900 mb-6">准备开始了吗？</h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="/chinese/request-a-demo" icon={<Zap className="h-4 w-4" />}>预约演示</PrimaryButton>
            <OutlineButton href="https://sign.spaceaiapp.com/signin" icon={<Rocket className="h-4 w-4" />}>免费试用</OutlineButton>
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
