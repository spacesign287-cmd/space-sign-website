"use client";

import Link from "next/link";
import {
  MessageSquareCode,
  FileSearch,
  Sparkles,
  Search,
} from "lucide-react";

interface AILayerShowcaseProps {
  eyebrow?: string;
  title: string;
  description: string;
  bullets?: string[];
  variant?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

const defaultFeatures = [
  {
    title: "محادثة المستندات",
    description:
      "اسأل SpaceSign أي سؤال حول العقد المرفوع واحصل على إجابات فورية مدعومة بالمراجع كما لو كنت تتحدّث مع مراجع مباشر.",
    tag: "مساعد ذكاء اصطناعي تفاعلي",
    icon: MessageSquareCode,
  },
  {
    title: "تحليل المستندات",
    description:
      "استخراج تلقائي للبنود ووسم للمخاطر والتقاط للتواريخ الرئيسية وملخّص تنفيذي فور وصول الملفات.",
    tag: "ذكاء عميق للمستندات",
    icon: FileSearch,
  },
  {
    title: "تحليل حواري",
    description:
      "تابع ما اكتشفته عبر محادثة للتعمّق في المالكين أو العوائق أو الالتزامات دون الحاجة إلى إعادة القراءة.",
    tag: "رؤى حوارية",
    icon: Sparkles,
  },
  {
    title: "إبراز نتائج البحث",
    description:
      "نفّذ بحثًا على مستوى المكتبة بأكملها وشاهد فورًا مواضع الكلمات المفتاحية والإبرازات الذكية، ليقفز فريقك مباشرةً إلى البند الصحيح.",
    tag: "استرجاع أسرع للمعرفة",
    icon: Search,
  },
];

export default function ArabicAILayerShowcase({
  eyebrow = "SpacE-Sign AI",
  title,
  description,
  bullets = [],
  variant = "light",
  align = "center",
  className = "",
}: AILayerShowcaseProps) {
  const isDark = variant === "dark";
  const alignment = align === "left" ? "text-start" : "text-center";

  return (
    <section
      className={`${
        isDark
          ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900 text-white"
          : "bg-white"
      } py-16 md:py-24 ${className}`}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`mx-auto max-w-3xl ${alignment}`}>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100/80 px-4 py-2 text-sm font-semibold text-purple-700">
            {eyebrow}
          </div>
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl tracking-tight">
            <span className={isDark ? "text-white" : "text-gray-900"}>{title}</span>
          </h2>
          <p className={`mt-4 text-lg leading-relaxed ${isDark ? "text-gray-200" : "text-gray-600"}`}>
            {description}
          </p>
          {bullets.length > 0 && (
            <ul className={`mt-6 space-y-2 text-base ${isDark ? "text-gray-200" : "text-gray-600"}`}>
              {bullets.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {defaultFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative overflow-hidden rounded-2xl border p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                  isDark
                    ? "border-white/10 bg-white/5"
                    : "border-purple-100 bg-gradient-to-br from-white to-purple-50/40"
                }`}
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-transparent"></div>
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full bg-purple-100/70 px-3 py-1 text-xs font-semibold text-purple-700">
                    {feature.tag}
                  </span>
                  <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-lg ring-1 ring-purple-100">
                    <Icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className={`mt-6 text-xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                    {feature.title}
                  </h3>
                  <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className={`mt-12 flex flex-col gap-4 ${align === "left" ? "sm:flex-row" : "items-center justify-center sm:flex-row"}`}>
          <Link
            href="/chinese/request-a-demo"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:scale-[1.01]"
          >
            احجز عرضًا توضيحيًا
          </Link>
          <Link
            href="https://sign.pmspace.ai/signin"
            className={`inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3 text-base font-semibold transition ${
              isDark
                ? "border-white/40 text-white hover:bg-white/10"
                : "border-gray-200 text-gray-800 hover:bg-gray-50"
            }`}
            target="_blank"
            rel="noreferrer"
          >
            جرّب SpaceSign
          </Link>
        </div>
      </div>
    </section>
  );
}
