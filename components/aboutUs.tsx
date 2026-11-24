import Link from 'next/link';
import {
  Rocket, Smartphone, FileText, CheckCircle2, LineChart,
  Shield, Building2, Mail, Zap, BookOpen, Layers, Cpu,
  Wrench, Hammer, HeartPulse, Home, User, ShieldCheck, RefreshCcw, Handshake
} from 'lucide-react';
import Image from 'next/image';
export default function AboutUs() {
  return (
    <section className="relative min-h-screen overflow-hidden">
    
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 pt-28 pb-24 space-y-20">
        {/* Hero */}
        <header className="text-center space-y-8">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#373B6B] via-[#4A4F80] to-[#6E72B8] shadow-lg shadow-[#373B6B]/40 ring-2 ring-white/20">
            <Image src="/images/icononly_transparent_nobuffer.png" alt="Space Sign Logo" width={80} height={80} />
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] bg-clip-text text-transparent">
            SPACE‑SIGN
          </h1>
          <p className="mx-auto max-w-3xl text-lg sm:text-xl text-gray-700 leading-relaxed">
             SpaceSign is an AI-powered electronic signature and contract management platform built for education, field services, and construction. It replaces paper-based signing workflows with mobile-first digital signatures, automated document routing, and AI-assisted verification — reducing approval cycles from days to minutes. Our team brings 7+ years of combined experience in digital signing, security, and AI, and has delivered solutions for 500+ organizations and 10,000+ documents processed.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="/request-a-demo" icon={<Zap className="h-4 w-4" />}>Request a demo</PrimaryButton>
            <OutlineButton href="/pricing" icon={<Layers className="h-4 w-4" />}>Pricing</OutlineButton>
            <GhostButton href="mailto:info@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>info@spaceaiapp.com</GhostButton>
          </div>
        </header>

        {/* Founder & Team */}
        <div className="grid gap-8 md:grid-cols-2">
          <div className="group relative overflow-hidden rounded-3xl border border-[#4A4F80]/25 bg-white/70 backdrop-blur-xl p-8 shadow-sm transition hover:shadow-md">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_30%,rgba(110,114,184,0.25),transparent_70%)] transition-opacity" />
            <div className="relative flex flex-col items-center text-center space-y-4">
              <div className="relative w-64 h-64 overflow-hidden rounded-2xl border-2 border-[#4A4F80]/30 shadow-lg">
                <Image src="/images/founder.png" alt="Founder" fill className="object-cover" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Our Founders</h3>
                <p className="mt-2 text-sm text-gray-600">Visionary leader driving innovation in digital signing solutions. With a passion for simplifying complex workflows, our founder leads the mission to make secure document signing accessible to organizations of all sizes.</p>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-3xl border border-[#4A4F80]/25 bg-white/70 backdrop-blur-xl p-8 shadow-sm transition hover:shadow-md">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_30%,rgba(110,114,184,0.25),transparent_70%)] transition-opacity" />
            <div className="relative flex flex-col items-center text-center space-y-4">
              <div className="relative w-64 h-64 overflow-hidden rounded-2xl border-2 border-[#4A4F80]/30 shadow-lg">
                <Image src="/images/Employee.png" alt="Our Team" fill className="object-cover" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Our Team</h3>
                <p className="mt-2 text-sm text-gray-600">A dedicated team of engineers, designers, and product specialists committed to building the future of digital workflows. Together, we work to deliver reliable, secure, and innovative signing solutions.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid gap-8 md:grid-cols-2">
          <GlassCard title="Our mission">
            To remove friction from critical workflows by making secure, trustworthy digital signing effortless — anywhere, anytime. We replace paper, slow approvals, and manual verification with a smart, auditable, scalable platform.
          </GlassCard>
          <GlassCard title="Our vision">
            A world where paperwork never slows progress: all approvals, consents, and signatures happen in one secure, intelligent platform — instantly accessible, fraud‑resistant, and audit‑ready.
          </GlassCard>
        </div>

        {/* What we build */}
        <Section heading="What we build" sub="Designed for real work in real places.">
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Feature icon={<Smartphone />} title="Mobile‑first signing" desc="Fast, simple signing on phones & tablets — no printing or scanning." />
            <Feature icon={<FileText />} title="Field‑ready workflows" desc="Offline‑capable forms sync automatically when connectivity returns." />
            <Feature icon={<CheckCircle2 />} title="AI‑assisted verification" desc="Automated checks to validate and flag suspicious submissions." />
            <Feature icon={<LineChart />} title="Document automation" desc="Auto‑fill, versioning, and templating for repeatable processes." />
            <Feature icon={<Shield />} title="Enterprise‑grade security" desc="Encrypted storage, RBAC, audit trails for compliance needs." />
            <Feature icon={<Building2 />} title="Integrations" desc="Connect SIS, LMS, CRM, ERP & SpaceAi Field systems seamlessly." />
          </div>
        </Section>

        {/* Why choose */}
        <Section heading="Why customers choose Space‑SIGN">
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              ['Speed', 'Reduce signing time from days to minutes.'],
              ['Accuracy', 'Eliminate lost forms & transcription errors.'],
              ['Compliance', 'Timestamped, verifiable, audit‑ready records.'],
              ['Scalability', 'From one school to global enterprise rollouts.'],
              ['Integration', 'Works with existing SIS, LMS, CRM, ERP stacks.'],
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
         <Section heading="Industries we serve">
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: 'Education', desc: 'Consents, enrollment, permissions', icon: <BookOpen className="h-5 w-5" /> },
              { label: 'Field Services & Inspections', desc: 'Work orders, approvals', icon: <Wrench className="h-5 w-5" /> },
              { label: 'Construction & Engineering', desc: 'Site authorizations, safety signoffs', icon: <Hammer className="h-5 w-5" /> },
              { label: 'Healthcare', desc: 'Consents and intake forms', icon: <HeartPulse className="h-5 w-5" /> },
              { label: 'Real Estate & Facilities', desc: 'Leases, checklists', icon: <Home className="h-5 w-5" /> },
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
        <Section heading="Our values">
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'User‑first design', desc: 'Simple for the people using it daily.', icon: <User className="h-5 w-5" /> },
              { title: 'Security by default', desc: 'Privacy & trust built into every layer.', icon: <ShieldCheck className="h-5 w-5" /> },
              { title: 'Reliability', desc: 'Resilient sync & storage for field work.', icon: <RefreshCcw className="h-5 w-5" /> },
              { title: 'Practical innovation', desc: 'AI only where it prevents errors & accelerates document workflows.', icon: <Cpu className="h-5 w-5" /> },
              { title: 'Partnership', desc: 'Measured by customer outcomes achieved.', icon: <Handshake className="h-5 w-5" /> },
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
        <Section heading="Security & compliance">
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {[
              'Encryption in transit & at rest',
              'Role‑based access (RBAC) & SSO',
              'Immutable audit trails & tamper‑evident timestamps',
              'Data residency & retention controls',
            ].map(item => (
              <li key={item} className="flex items-start gap-4 rounded-xl border border-[#4A4F80]/20 bg-white/80 p-5 shadow-sm">
                <Shield className="h-5 w-5 text-[#373B6B]" />
                <span className="text-sm text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-gray-600">
            SpaceSign is designed to comply with the ESIGN Act, UETA, and eIDAS. Certification details (such as SOC 2 or HIPAA) are being finalized — see the{' '}
            <Link href="/compliance" className="font-medium text-[#373B6B] underline underline-offset-2">Compliance Center</Link>,{' '}
            <Link href="/security" className="font-medium text-[#373B6B] underline underline-offset-2">Security Reference</Link>, and{' '}
            <Link href="/audit-trail-explained" className="font-medium text-[#373B6B] underline underline-offset-2">how audit trails work</Link>{' '}
            for current status, or contact <a href="mailto:info@spaceaiapp.com" className="font-medium text-[#373B6B] underline underline-offset-2">info@spaceaiapp.com</a>.
          </p>
        </Section>

        {/* FAQ */}
        <Section heading="Frequently Asked Questions about SpaceSign">
          <div className="mt-8 space-y-4">
            {[
              { q: 'What is SpaceSign?', a: 'SpaceSign is an AI-powered electronic signature and contract management platform that combines legally binding digital signatures with automated document analysis for education, construction, and field services.' },
              { q: 'How does SpaceSign differ from DocuSign?', a: 'SpaceSign offers built-in AI contract analysis, risk detection, and document chat at 40-60% lower cost than DocuSign, with a free tier and setup in under 5 minutes.' },
              { q: 'Is SpaceSign compliant with e-signature laws?', a: 'SpaceSign is designed to comply with the ESIGN Act, UETA, and eIDAS — the e-signature legal frameworks of the US and EU. See the Compliance Center for current status.' },
              { q: 'What industries does SpaceSign serve?', a: 'SpaceSign serves education, construction, field services, healthcare, real estate, and government organizations needing mobile-first digital signing workflows.' },
            ].map((faq) => (
              <details key={faq.q} className="bg-white/80 rounded-xl p-6 border border-[#4A4F80]/20 shadow-sm">
                <summary className="font-semibold text-gray-900 cursor-pointer">{faq.q}</summary>
                <p className="text-gray-600 mt-4 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <div className="relative rounded-3xl overflow-hidden border border-[#373B6B]/30 bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] p-[2px] shadow-lg">
          <div className="rounded-3xl bg-white/95 backdrop-blur px-8 py-12 flex flex-col items-center text-center gap-6">
            <h3 className="text-2xl font-bold text-gray-900">Ready to modernize signing?</h3>
            <p className="max-w-2xl text-sm text-gray-600">
              Replace slow, manual approvals with intelligent, secure, audit‑ready workflows across sites, campuses, and remote operations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <PrimaryButton href="/request-a-demo" icon={<Rocket className="h-4 w-4" />}>Request a demo</PrimaryButton>
              <OutlineButton href="/pricing" icon={<Layers className="h-4 w-4" />}>View Pricing</OutlineButton>
              <GhostButton href="mailto:info@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>info@spaceaiapp.com</GhostButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Reusable UI pieces */
function Section({ heading, sub, children }: { heading: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">{heading}</h2>
        {sub && <p className="mt-2 text-sm text-gray-600">{sub}</p>}
      </div>
      {children}
    </section>
  );
}

function GlassCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-[#4A4F80]/25 bg-white/70 backdrop-blur-xl p-8 shadow-sm transition hover:shadow-md">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_30%,rgba(110,114,184,0.25),transparent_70%)] transition-opacity" />
      <h3 className="relative text-xl font-semibold text-gray-900">{title}</h3>
      <p className="relative mt-3 text-sm leading-relaxed text-gray-700">{children}</p>
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="group rounded-2xl border border-[#4A4F80]/20 bg-white/80 backdrop-blur p-6 shadow-sm transition hover:shadow-md hover:border-[#373B6B]/40">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#373B6B] to-[#6E72B8] text-white shadow-md">
        {icon}
      </div>
      <p className="mt-4 font-semibold text-gray-900">{title}</p>
      <p className="mt-1 text-sm text-gray-600">{desc}</p>
    </div>
  );
}

function Timeline({ year, label }: { year: string; label: string }) {
  return (
    <div className="relative rounded-2xl border border-[#4A4F80]/25 bg-white/80 backdrop-blur p-6 shadow-sm">
      <span className="text-sm font-semibold tracking-wide text-[#373B6B]">{year}</span>
      <p className="mt-2 text-sm text-gray-700">{label}</p>
      <div className="absolute -left-2 top-8 h-4 w-4 rounded-full bg-gradient-to-br from-[#373B6B] to-[#6E72B8] ring-4 ring-white" />
    </div>
  );
}

/* Button variants */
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
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-xl bg-white/60 px-6 py-3 text-sm font-medium text-[#373B6B] shadow-sm backdrop-blur transition hover:bg-white"
    >
      {icon}{children}
    </a>
  );
}
