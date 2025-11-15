import Link from 'next/link';
import {
  Shield, Code2, ServerCog, Database, BrainCircuit, Lock, Mail, Rocket, Layers, Cpu, CloudCog, Users,
  BriefcaseBusiness
} from 'lucide-react';

export default function Careers() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#373B6B0F] to-white" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 pt-28 pb-24 space-y-20">
        {/* Hero */}
        <header className="text-center space-y-8">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#373B6B] via-[#4A4F80] to-[#6E72B8] shadow-lg shadow-[#373B6B]/40 ring-2 ring-white/20">
            <BriefcaseBusiness className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] bg-clip-text text-transparent">
            Careers
          </h1>
          <p className="mx-auto max-w-3xl text-lg sm:text-xl text-gray-700 leading-relaxed">
            Join us to build secure, intelligent, friction‑free digital signing for the world.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="mailto:jthomas@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>Apply Now</PrimaryButton>
            <OutlineButton href="/aboutus" icon={<Users className="h-4 w-4" />}>About Us</OutlineButton>
          </div>
        </header>

        {/* Open roles */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Open Positions</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {roles.map(r => (
              <RoleCard key={r.title} {...r} />
            ))}
          </div>
        </section>

        {/* Culture / Why join */}
        <section className="grid gap-10 md:grid-cols-2">
          <GlassBlock title="Why join Space‑SIGN">
            • Ship product used in classrooms, construction sites & remote inspections.<br/>
            • Work in a pragmatic, low‑ego team that values outcome over noise.<br/>
            • Influence architecture early as we scale globally.<br/>
            • Tackle security, offline sync, applied AI, and high integrity audit trails.
          </GlassBlock>
          <GlassBlock title="Our tech focus">
            We iterate with TypeScript / React, Node + Python services, containerized workloads, event streams & embeddings for intelligent verification. Security & reliability drive all decisions.
          </GlassBlock>
        </section>

        {/* CTA */}
        <div className="relative rounded-3xl overflow-hidden border border-[#373B6B]/30 bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] p-[2px] shadow-lg">
          <div className="rounded-3xl bg-white/95 backdrop-blur px-8 py-12 flex flex-col items-center text-center gap-6">
            <h3 className="text-2xl font-bold text-gray-900">Ready to apply?</h3>
            <p className="max-w-2xl text-sm text-gray-600">
              Send a concise email with role, resume link, GitHub or portfolio, and a brief note on a problem you solved.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <PrimaryButton href="mailto:jthomas@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>Email Application</PrimaryButton>
              <OutlineButton href="/request-a-demo" icon={<Rocket className="h-4 w-4" />}>See Product</OutlineButton>
              <GhostButton href="/pricing" icon={<Layers className="h-4 w-4" />}>Pricing</GhostButton>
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
    title: 'Security Expert',
    level: 'Senior · 4–5 yrs',
    icon: <Lock className="h-5 w-5" />,
    focus: 'AppSec, threat modeling, compliance alignment (SOC2 / GDPR path).',
    stack: 'Secrets mgmt, static analysis, container hardening, key lifecycle.',
    impact: 'Elevate trust posture & embed security controls early.'
  },
  {
    title: 'MERN Stack Developer',
    level: 'Mid · 3–4 yrs',
    icon: <Code2 className="h-5 w-5" />,
    focus: 'Feature delivery across React / Node services & Graph layers.',
    stack: 'TypeScript, React, Node, MongoDB, REST/GraphQL, testing.',
    impact: 'Own end‑to‑end UI to API velocity & quality.'
  },
  {
    title: 'Python Developer',
    level: 'Mid · 2–3 yrs',
    icon: <Cpu className="h-5 w-5" />,
    focus: 'Backend automation, signing logic, AI assisted verification hooks.',
    stack: 'Python, FastAPI, task queues, embeddings, observability.',
    impact: 'Optimize verification throughput & reduce false positives.'
  },
  {
    title: 'Data Engineer',
    level: 'Mid · 3–4 yrs',
    icon: <Database className="h-5 w-5" />,
    focus: 'Pipelines, quality gates, analytics marts for usage & integrity.',
    stack: 'ETL, event streaming, warehouse modeling, lineage tools.',
    impact: 'Enable product decisions & risk detection with clean data.'
  },
  {
    title: 'DevOps / Platform Engineer',
    level: 'Senior · 4–5 yrs',
    icon: <CloudCog className="h-5 w-5" />,
    focus: 'Scalable infra, CI/CD, multi‑region readiness, cost posture.',
    stack: 'IaC, container orchestration, metrics, caching, zero‑downtime deploy.',
    impact: 'Increase reliability & deployment confidence.'
  },
  {
    title: 'Product Designer',
    level: 'Mid · 2–4 yrs',
    icon: <Layers className="h-5 w-5" />,
    focus: 'Flows for low‑friction signing, offline UX, clarity & trust cues.',
    stack: 'Wireframes, design systems, accessibility, rapid iteration.',
    impact: 'Drive adoption through intuitive, credible experiences.'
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
            <p><span className="font-semibold text-gray-700">Focus:</span> {focus}</p>
            <p><span className="font-semibold text-gray-700">Stack:</span> {stack}</p>
            <p><span className="font-semibold text-gray-700">Impact:</span> {impact}</p>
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
  const subject = encodeURIComponent(`Application: ${role}`);
  return (
    <a
      href={`mailto:jthomas@spaceaiapp.com?subject=${subject}`}
      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#373B6B] to-[#6E72B8] px-3 py-2 text-xs font-medium text-white shadow-sm hover:shadow-md transition"
    >
      <Mail className="h-3 w-3" /> Apply
    </a>
  );
}