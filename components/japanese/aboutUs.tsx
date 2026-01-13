import Link from 'next/link';
import {
    Rocket, Smartphone, FileText, CheckCircle2, LineChart,
    Shield, Building2, Mail, Zap, BookOpen, Layers, Cpu,
    Wrench, Hammer, HeartPulse, Home, User, ShieldCheck, RefreshCcw, Handshake
} from 'lucide-react';
import Image from 'next/image';

export default function JapaneseAboutUs() {
    return (
        <section className="relative min-h-screen overflow-hidden">

            <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 pt-28 pb-24 space-y-20">
                {/* Hero */}
                <header className="text-center space-y-8">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#373B6B] via-[#4A4F80] to-[#6E72B8] shadow-lg shadow-[#373B6B]/40 ring-2 ring-white/20">
                        <Image src="/images/icononly_transparent_nobuffer.png" alt="Space Sign ロゴ" width={80} height={80} />
                    </div>
                    <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] bg-clip-text text-transparent">
                        SPACE‑SIGN
                    </h1>
                    <p className="mx-auto max-w-3xl text-lg sm:text-xl text-gray-700 leading-relaxed">
                        教育と現場作業にインテリジェントで安全、シンプルなデジタル署名を提供します。
                    </p>
                    <p className="mx-auto max-w-3xl text-sm sm:text-base text-gray-600">
                        Space‑SIGN（<span className="font-semibold text-[#373B6B]">SpaceAi</span>開発）は、組織が署名を取得し、ドキュメントを検証し、承認を自動化する方法を変革します—教室、建設現場、リモート検査を問わず。
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <PrimaryButton href="/ja-jp/request-a-demo" icon={<Zap className="h-4 w-4" />}>デモを予約</PrimaryButton>
                        <OutlineButton href="/ja-jp/pricing" icon={<Layers className="h-4 w-4" />}>料金</OutlineButton>
                        <GhostButton href="mailto:info@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>info@spaceaiapp.com</GhostButton>
                    </div>
                </header>

                {/* Mission & Vision */}
                <div className="grid gap-8 md:grid-cols-2">
                    <GlassCard title="私たちのミッション">
                        重要なワークフローから摩擦を取り除き、安全で信頼できるデジタル署名をいつでもどこでも簡単に利用可能に。紙、遅い承認、手動検証をインテリジェントで監査可能、スケーラブルなプラットフォームに置き換えます。
                    </GlassCard>
                    <GlassCard title="私たちのビジョン">
                        書類作業が進行を遅らせることのない世界：すべての承認、同意、署名が一つの安全でインテリジェントなプラットフォームで行われ、即座にアクセス可能、不正防止、いつでも監査可能。
                    </GlassCard>
                </div>

                {/* What we build */}
                <Section heading="私たちが構築するもの" sub="現実の場所での実際の作業のために設計。">
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <Feature icon={<Smartphone />} title="モバイルファースト署名" desc="スマートフォンやタブレットで迅速かつ簡単に署名—印刷やスキャン不要。" />
                        <Feature icon={<FileText />} title="フィールド対応ワークフロー" desc="オフラインフォームは接続復帰時に自動同期。" />
                        <Feature icon={<CheckCircle2 />} title="AI支援検証" desc="疑わしい提出を検証・フラグする自動チェック。" />
                        <Feature icon={<LineChart />} title="ドキュメント自動化" desc="繰り返しプロセスのための自動入力、バージョン管理、テンプレート。" />
                        <Feature icon={<Shield />} title="エンタープライズセキュリティ" desc="暗号化ストレージ、RBAC、コンプライアンス対応監査証跡。" />
                        <Feature icon={<Building2 />} title="統合" desc="SIS、LMS、CRM、ERP、SpaceAiフィールドシステムとシームレスに接続。" />
                    </div>
                </Section>

                {/* Why choose */}
                <Section heading="お客様がSpace‑SIGNを選ぶ理由">
                    <ul className="mt-8 grid gap-6 sm:grid-cols-2">
                        {[
                            ['スピード', '署名時間を数日から数分に短縮。'],
                            ['正確性', '紛失フォームや転記エラーを排除。'],
                            ['コンプライアンス', 'タイムスタンプ付き、検証可能、いつでも監査可能な記録。'],
                            ['スケーラビリティ', '1校から世界規模の企業展開まで。'],
                            ['統合', '既存のSIS、LMS、CRM、ERPスタックと連携。'],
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
                <Section heading="対象業界">
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            { label: '教育', desc: '同意書、入学、許可書', icon: <BookOpen className="h-5 w-5" /> },
                            { label: 'フィールドサービス・検査', desc: '作業指示書、承認', icon: <Wrench className="h-5 w-5" /> },
                            { label: '建設・エンジニアリング', desc: '現場承認、安全確認', icon: <Hammer className="h-5 w-5" /> },
                            { label: 'ヘルスケア', desc: '同意書、受付フォーム', icon: <HeartPulse className="h-5 w-5" /> },
                            { label: '不動産・施設', desc: 'リース、検査チェックリスト', icon: <Home className="h-5 w-5" /> },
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
                <Section heading="私たちの価値観">
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            { title: 'ユーザーファーストデザイン', desc: '日常ユーザー向けのシンプルな体験。', icon: <User className="h-5 w-5" /> },
                            { title: 'デフォルトでセキュア', desc: 'プライバシーと信頼をすべてのレイヤーに組み込み。', icon: <ShieldCheck className="h-5 w-5" /> },
                            { title: '信頼性', desc: 'フィールドワークのための耐障害性同期とストレージ。', icon: <RefreshCcw className="h-5 w-5" /> },
                            { title: '実用的イノベーション', desc: 'エラー防止と時間節約に役立つ場合のみAIを使用。', icon: <Cpu className="h-5 w-5" /> },
                            { title: 'パートナーシップ', desc: 'お客様の成果で測定。', icon: <Handshake className="h-5 w-5" /> },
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
                <Section heading="セキュリティとコンプライアンス">
                    <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                        {[
                            '転送時・保存時の暗号化',
                            'ロールベースアクセス制御（RBAC）とSSO',
                            '改ざん不可能な監査証跡とタンパープルーフタイムスタンプ',
                            'データレジデンシーと保持期間の制御',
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
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">始める準備はできましたか？</h2>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <PrimaryButton href="/ja-jp/request-a-demo" icon={<Zap className="h-4 w-4" />}>デモを予約</PrimaryButton>
                        <OutlineButton href="https://sign.spaceaiapp.com/signin" icon={<Rocket className="h-4 w-4" />}>無料で試す</OutlineButton>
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
