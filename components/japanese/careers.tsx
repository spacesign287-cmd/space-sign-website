import Link from 'next/link';
import {
    Shield, Code2, ServerCog, Database, BrainCircuit, Lock, Mail, Rocket, Layers, Cpu, CloudCog, Users,
    BriefcaseBusiness
} from 'lucide-react';

export default function JapaneseCareers() {
    return (
        <section className="relative min-h-screen overflow-hidden">
            <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 pt-28 pb-24 space-y-20">
                {/* Hero */}
                <header className="text-center space-y-8">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#373B6B] via-[#4A4F80] to-[#6E72B8] shadow-lg shadow-[#373B6B]/40 ring-2 ring-white/20">
                        <BriefcaseBusiness className="h-10 w-10 text-white" />
                    </div>
                    <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] bg-clip-text text-transparent">
                        採用情報
                    </h1>
                    <p className="mx-auto max-w-3xl text-lg sm:text-xl text-gray-700 leading-relaxed">
                        世界中で安全、インテリジェント、スムーズなデジタル署名を構築する私たちのチームに参加しませんか。
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <PrimaryButton href="mailto:jthomas@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>今すぐ応募</PrimaryButton>
                        <OutlineButton href="/ja-jp/aboutus" icon={<Users className="h-4 w-4" />}>会社概要</OutlineButton>
                    </div>
                </header>

                {/* Open roles */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900">募集中のポジション</h2>
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {roles.map(r => (
                            <RoleCard key={r.title} {...r} />
                        ))}
                    </div>
                </section>

                {/* Culture / Why join */}
                <section className="grid gap-10 md:grid-cols-2">
                    <GlassBlock title="Space‑SIGNに参加する理由">
                        • 教室、建設現場、リモート検査で使用される製品を提供。<br />
                        • 結果を重視し、エゴの少ない実用的なチームで働く。<br />
                        • グローバル展開に伴い、初期アーキテクチャに影響を与える。<br />
                        • セキュリティ、オフライン同期、応用AI、高完全性監査証跡に取り組む。
                    </GlassBlock>
                    <GlassBlock title="私たちの技術フォーカス">
                        TypeScript / React、Node + Pythonサービス、コンテナ化ワークロード、イベントストリーミング、インテリジェント検証のためのエンベディングで反復開発。すべての決定はセキュリティと信頼性によって駆動されます。
                    </GlassBlock>
                </section>

                {/* CTA */}
                <div className="relative rounded-3xl overflow-hidden border border-[#373B6B]/30 bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] p-[2px] shadow-lg">
                    <div className="rounded-3xl bg-white/95 backdrop-blur px-8 py-12 flex flex-col items-center text-center gap-6">
                        <h3 className="text-2xl font-bold text-gray-900">応募準備はできましたか？</h3>
                        <p className="max-w-2xl text-sm text-gray-600">
                            ポジション、履歴書リンク、GitHubまたはポートフォリオ、解決した問題の簡潔な説明を含む簡潔なメールを送信してください。
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <PrimaryButton href="mailto:jthomas@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>メールで応募</PrimaryButton>
                            <OutlineButton href="/ja-jp/request-a-demo" icon={<Rocket className="h-4 w-4" />}>製品を見る</OutlineButton>
                            <GhostButton href="/ja-jp/pricing" icon={<Layers className="h-4 w-4" />}>料金</GhostButton>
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
        title: 'セキュリティスペシャリスト',
        level: 'シニア · 4〜5年',
        icon: <Lock className="h-5 w-5" />,
        focus: 'アプリケーションセキュリティ、脅威モデリング、コンプライアンス対応（SOC2 / GDPRパス）。',
        stack: 'シークレット管理、静的解析、コンテナ強化、キーライフサイクル。',
        impact: '信頼態勢を向上させ、セキュリティ制御を早期に組み込む。'
    },
    {
        title: 'MERNスタック開発者',
        level: 'ミドル · 3〜4年',
        icon: <Code2 className="h-5 w-5" />,
        focus: 'React / NodeサービスおよびGraphレイヤー全体での機能提供。',
        stack: 'TypeScript、React、Node、MongoDB、REST/GraphQL、テスト。',
        impact: 'UIからAPIまでのスピードと品質をエンドツーエンドで所有。'
    },
    {
        title: 'Python開発者',
        level: 'ミドル · 2〜3年',
        icon: <Cpu className="h-5 w-5" />,
        focus: 'バックエンド自動化、署名ロジック、AI支援検証フック。',
        stack: 'Python、FastAPI、タスクキュー、エンベディング、オブザーバビリティ。',
        impact: '検証スループットを最適化し、誤検知を削減。'
    },
    {
        title: 'データエンジニア',
        level: 'ミドル · 3〜4年',
        icon: <Database className="h-5 w-5" />,
        focus: 'パイプライン、品質ゲート、使用状況と完全性のための分析マート。',
        stack: 'ETL、イベントストリーミング、ウェアハウスモデリング、リネージツール。',
        impact: 'クリーンなデータで製品決定とリスク検出を可能に。'
    },
    {
        title: 'DevOps / プラットフォームエンジニア',
        level: 'シニア · 4〜5年',
        icon: <CloudCog className="h-5 w-5" />,
        focus: 'スケーラブルインフラ、CI/CD、マルチリージョン対応、コスト態勢。',
        stack: 'IaC、コンテナオーケストレーション、メトリクス、キャッシュ、ゼロダウンタイムデプロイ。',
        impact: '信頼性とデプロイ信頼性を向上。'
    },
    {
        title: 'プロダクトデザイナー',
        level: 'ミドル · 2〜4年',
        icon: <Layers className="h-5 w-5" />,
        focus: '低摩擦の署名フロー、オフラインUX、明確さと信頼のキュー。',
        stack: 'ワイヤーフレーム、デザインシステム、アクセシビリティ、迅速な反復。',
        impact: '直感的で信頼できる体験で採用を推進。'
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
                        <p><span className="font-semibold text-gray-700">フォーカス：</span> {focus}</p>
                        <p><span className="font-semibold text-gray-700">スタック：</span> {stack}</p>
                        <p><span className="font-semibold text-gray-700">インパクト：</span> {impact}</p>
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
    const subject = encodeURIComponent(`応募：${role}`);
    return (
        <a
            href={`mailto:jthomas@spaceaiapp.com?subject=${subject}`}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#373B6B] to-[#6E72B8] px-3 py-2 text-xs font-medium text-white shadow-sm hover:shadow-md transition"
        >
            <Mail className="h-3 w-3" /> 応募
        </a>
    );
}
