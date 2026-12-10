'use client';
import React, { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Check,
  X,
  Star,
  Shield,
  Zap,
  Cloud,
  Users,
  Clock,
  Sparkles,
  Database,
} from 'lucide-react';

const featuresList: { id: string; title: string; blurb: string; icon: any }[] = [
  {
    id: 'ai-insights',
    title: 'أتمتة مدعومة بالذكاء الاصطناعي',
    blurb: 'استخراج تلقائي للبنود، وكشف للمخاطر، ودعم لسير العمل ليتمكن الفريق من التحرك بشكل أسرع.',
    icon: Zap,
  },
  {
    id: 'enterprise-security',
    title: 'الأمان والامتثال على مستوى المؤسسات',
    blurb: 'التشفير، والوصول القائم على الأدوار، وسياسات الاحتفاظ، وسجلات مقاومة للتلاعب.',
    icon: Shield,
  },
  {
    id: 'integrations',
    title: 'تكاملات عميقة',
    blurb: 'موصلات أصلية لأنظمة CRM والتخزين ومنصات سير العمل — مزامنة فورية جاهزة للاستخدام.',
    icon: Cloud,
  },
  {
    id: 'scalability',
    title: 'قابلية التوسع والموثوقية',
    blurb: 'مصمم للفرق وسير العمل عالي الحجم، بموثوقية على مستوى اتفاقيات مستوى الخدمة (SLA).',
    icon: Database,
  },
  {
    id: 'ux',
    title: 'تجربة مستخدم حديثة وسريعة',
    blurb: 'إنشاء بديهي، وعمليات توقيع سريعة، وتجربة تركز على الهاتف المحمول.',
    icon: Sparkles,
  },
  {
    id: 'support',
    title: 'دعم احترافي وتأهيل',
    blurb: 'نجاح العملاء، والقوالب، والخدمات الاحترافية لتسريع النشر.',
    icon: Users,
  },
];

type CompetitorKey = 'spacesign' | 'docusign' | 'adobesign' | 'hellosign';
type ComparisonRow = { dimension: string } & Record<CompetitorKey, string>;

const competitorColumns: { key: CompetitorKey; label: string; accent?: string }[] = [
  { key: 'spacesign', label: 'SpaceSign', accent: 'bg-indigo-600' },
  { key: 'docusign', label: 'DocuSign' },
  { key: 'adobesign', label: 'Adobe Sign' },
  { key: 'hellosign', label: 'HelloSign' },
];

const comparisonRows: ComparisonRow[] = [
  {
    dimension: 'الميزة الأساسية',
    spacesign: 'ذكاء المستندات المدعوم بالذكاء الاصطناعي والتوقيع الإلكتروني السلس',
    docusign: 'رائد في المجال مع ميزات امتثال شاملة',
    adobesign: 'التكامل مع منظومة Adobe وأدوات PDF',
    hellosign: 'واجهة بسيطة وسهلة الاستخدام للتوقيع السريع',
  },
  {
    dimension: 'نموذج التسعير',
    spacesign: 'مجاني مع خيارات مدفوعة، وطبقات شفافة وبأسعار معقولة',
    docusign: 'تسعير متدرج معقد مع رسوم خفية',
    adobesign: 'قائم على الاشتراك، وغالبًا ما يُحزم مع منتجات Adobe',
    hellosign: 'تسعير بسيط مع قيود في الطبقة المجانية',
  },
  {
    dimension: 'المستخدمون المستهدفون',
    spacesign: 'من الشركات الصغيرة والمتوسطة إلى فرق المؤسسات التي تحتاج إلى أتمتة بالذكاء الاصطناعي',
    docusign: 'الشركات الكبرى والقطاعات الخاضعة للتنظيم',
    adobesign: 'المحترفون المبدعون وسير العمل كثيف المستندات',
    hellosign: 'الفرق الصغيرة والمستقلون',
  },
  {
    dimension: 'الإعداد والتأهيل',
    spacesign: '🚀 إعداد فوري وتأهيل موجّه',
    docusign: 'إعداد معقد يتطلب مشاركة قسم تقنية المعلومات',
    adobesign: 'سهل إذا كان لديك حساب Adobe، ومعقد إن لم يكن',
    hellosign: 'بداية سهلة وسريعة',
  },
  {
    dimension: 'ميزات الذكاء الاصطناعي',
    spacesign: 'محادثة ذكاء اصطناعي متقدمة وتحليلات وأتمتة',
    docusign: 'ذكاء اصطناعي أساسي لملء النماذج وتوجيهها',
    adobesign: 'ذكاء اصطناعي للتعرف على المستندات وسير العمل',
    hellosign: 'ذكاء اصطناعي محدود، وغالبًا عمليات يدوية',
  },
  {
    dimension: 'الأنسب لـ...',
    spacesign: 'الفرق التي تريد سير عمل مستندات أذكى وأسرع',
    docusign: 'المؤسسات التي تحتاج إلى أقصى قدر من الامتثال والميزات',
    adobesign: 'المستخدمون الموجودون بالفعل في منظومة Adobe',
    hellosign: 'حالات الاستخدام البسيطة بأقل قدر من التعقيد',
  },
];

const aiComparisonRows: ComparisonRow[] = [
  {
    dimension: 'محادثة المستندات',
    spacesign: 'مساعد أصلي مع اقتباسات وسياق مساحة العمل وخيوط قابلة للمشاركة',
    docusign: 'وظيفة محادثة أساسية بذكاء اصطناعي محدود',
    adobesign: 'التكامل مع Adobe Sensei AI لتقديم مساعدة أساسية',
    hellosign: 'لا توجد ميزة محادثة بالذكاء الاصطناعي',
  },
  {
    dimension: 'تحليل المستندات',
    spacesign: 'استخراج البنود، ووسم المخاطر، ورؤى التجديد المرسلة تلقائيًا إلى المالك',
    docusign: 'تحليلات متقدمة مع ميزات إدارة دورة حياة العقود (CLM) (الطبقة المميزة)',
    adobesign: 'التعرف على المستندات وملء النماذج المدعوم بالذكاء الاصطناعي',
    hellosign: 'تحليل أساسي للقوالب',
  },
  {
    dimension: 'المحادثة مع التحليلات',
    spacesign: 'أسئلة متابعة حول نتائج الذكاء الاصطناعي مع سجل قابل للتدقيق',
    docusign: 'ذكاء اصطناعي حوار محدود في الطبقات المميزة',
    adobesign: 'سير عمل واقتراحات ذكاء اصطناعي أساسية',
    hellosign: 'لا يوجد',
  },
  {
    dimension: 'إبراز نتائج البحث',
    spacesign: 'بحث المستودع يعرض نتائج فورية للكلمات المفتاحية + ملخص بالذكاء الاصطناعي',
    docusign: 'بحث متقدم مع عوامل تصفية ووسوم',
    adobesign: 'بحث عبر المستندات مدمج مع Adobe',
    hellosign: 'بحث أساسي بالكلمات المفتاحية فقط',
  },
];

export default function Comparison(): JSX.Element {
  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-24 pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-3 rounded-full bg-indigo-50 px-3 py-1.5 mb-4">
                <Star className="h-4 w-4 text-indigo-600" />
                <span className="text-xs font-semibold text-indigo-700 uppercase">لماذا تختار SpaceSign</span>
              </div>

              <h1 className="bg-gradient-to-r from-slate-700 to-purple-800 bg-clip-text text-transparent text-4xl sm:text-5xl font-extrabold mb-4">
                خيار أذكى — أسرع وأكثر أمانًا وأبسط
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                يجمع SpaceSign بين تجربة مستخدم حديثة وذكاء العقود بالذكاء الاصطناعي وحوكمة المؤسسات لتمكين فرقك القانونية والمشتريات والمبيعات من إنجاز الاتفاقيات — دون التعقيدات المعتادة.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-sky-600 px-5 py-3 text-sm font-semibold text-white shadow hover:scale-[1.01] transition-transform"
                >
                  ابدأ التجربة المجانية
                </Link>

                <Link href="/ar/pricing" className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition">
                  عرض الأسعار
                </Link>

                <Link href="/ar/alternatives" className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 transition">
                  عرض البدائل
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image src="/images/comparison1.png" alt="معاينة SpaceSign" width={900} height={600} className="w-full h-auto object-cover" priority />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-3">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">مقارنة منصات التوقيع الإلكتروني</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              مقارنة مباشرة للميزات والتسعير والقدرات: اكتشف بديلاً أرخص وأفضل لـ DocuSign وحلول التوقيع الإلكتروني الأخرى.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl">
            <div className="bg-gradient-to-r from-slate-700 to-purple-800 px-6 py-4 text-white">
              <p className="mt-2 text-lg font-semibold text-white text-center">
                SpaceSign مقابل منصات التوقيع الإلكتروني الرائدة
              </p>
            </div>

            <div className="overflow-x-auto bg-white">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-6 py-4 w-48">البُعد</th>
                    {competitorColumns.map((col) => (
                      <th key={col.key} className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-slate-300" />
                          {col.label}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {comparisonRows.map((row, rowIdx) => (
                    <tr
                      key={row.dimension}
                      className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}
                    >
                      <td className="px-6 py-5 text-sm font-semibold text-slate-700 align-top">
                        {row.dimension}
                      </td>

                      {competitorColumns.map((col) => {
                        const value = row[col.key];
                        const isSpaceSign = col.key === 'spacesign';

                        return (
                          <td
                            key={`${row.dimension}-${col.key}`}
                            className={`px-6 py-5 align-top text-sm leading-relaxed ${
                              isSpaceSign
                                ? 'bg-indigo-50 text-indigo-900 font-semibold'
                                : 'text-slate-600'
                            }`}
                          >
                            <div className="flex flex-col gap-2">
                              {isSpaceSign && (
                                <span className="inline-flex w-fit items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                                  <Star className="h-3.5 w-3.5" />
                                  الخيار المفضل
                                </span>
                              )}
                              <span>{value}</span>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-indigo-500" /> ميزة SpaceSign
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-slate-300" /> مرجع المنافسين (بيانات عامة)
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">مقارنة سير عمل الذكاء الاصطناعي</h2>
            <p className="mt-2 text-gray-600 max-w-3xl mx-auto">
              يُضيف SpaceSign طبقات من محادثة المستندات وتحليل المستندات والمحادثة مع التحليلات وإبراز نتائج البحث في كل اتفاقية. إليك كيف تقارن ميزات الذكاء الاصطناعي المتقدمة لدينا بمنصات التوقيع الإلكتروني الأخرى.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl bg-white">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-900 text-start text-xs font-semibold uppercase tracking-wide text-white/80">
                    <th className="px-6 py-4 w-48">قدرات الذكاء الاصطناعي</th>
                    {competitorColumns.map((col) => (
                      <th key={`ai-${col.key}`} className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-white/60" />
                          {col.label}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {aiComparisonRows.map((row, rowIdx) => (
                    <tr key={`ai-${row.dimension}`} className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="px-6 py-5 text-sm font-semibold text-slate-700 align-top">
                        {row.dimension}
                      </td>
                      {competitorColumns.map((col) => {
                        const value = row[col.key];
                        const isSpaceSign = col.key === 'spacesign';
                        return (
                          <td
                            key={`ai-${row.dimension}-${col.key}`}
                            className={`px-6 py-5 align-top text-sm leading-relaxed ${
                              isSpaceSign ? 'bg-indigo-50 text-indigo-900 font-semibold' : 'text-slate-600'
                            }`}
                          >
                            {isSpaceSign && (
                              <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                                <Sparkles className="h-3.5 w-3.5" />
                                ميزة الذكاء الاصطناعي
                              </span>
                            )}
                            <span>{value}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
            <Link
              href="/ar/request-a-demo"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg"
            >
              احجز عرضًا توضيحيًا
            </Link>
            <Link
              href="https://sign.pmspace.ai/signin"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-base font-semibold text-gray-800 hover:bg-gray-50"
              target="_blank"
              rel="noreferrer"
            >
              جرّب SpaceSign
            </Link>
          </div>
        </div>
      </section>

      {/* COMPETITOR ADVANTAGES CARDS */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900">مزايا تتفوق على المنصات الأخرى</h3>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              فروق حقيقية تؤثر على عملك كل يوم.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Shield className="h-6 w-6 text-indigo-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">أمان يركز على التدقيق</h4>
                  <p className="text-sm text-gray-600 mt-1">سجلات تدقيق كاملة، وأختام مقاومة للتلاعب، وسياسات احتفاظ قابلة للتكوين من العميل — أدلة جاهزة قانونيًا.</p>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Zap className="h-6 w-6 text-emerald-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">أتمتة قابلة للتنفيذ</h4>
                  <p className="text-sm text-gray-600 mt-1">لا يكتشف الذكاء الاصطناعي المخاطر فحسب — بل يُفعّل التجديدات والمهام والموافقات للقضاء على العمل اليدوي.</p>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Users className="h-6 w-6 text-violet-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">تركيز على الفريق</h4>
                  <p className="text-sm text-gray-600 mt-1">قوائم الانتظار القائمة على الأدوار والقوالب والتفويض تجعل التوسع سهلاً.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <section className="py-6">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              {featuresList.map((f) => {
                const Icon = f.icon;
                return (
                  <motion.div key={f.id} whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm flex gap-4 items-start">
                    <div className="p-2 rounded-lg bg-indigo-50">
                      <Icon className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{f.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{f.blurb}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </section>

      {/* FINAL CTA */}
      <section className="py-6">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-sky-600 text-white p-8 shadow-2xl">
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div>
                <h3 className="text-2xl font-bold">هل أنت مستعد للتبديل؟</h3>
                <p className="mt-2 text-white/90">ابدأ تجربة، أو احجز عرضًا توضيحيًا، أو تحدث مع فريقنا لترى SpaceSign أثناء العمل.</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  ابدأ التجربة
                </Link>

                <Link
                  href="/ar/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-600 hover:scale-[1.02] transition-transform"
                >
                  احجز عرضًا توضيحيًا
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="pb-20" />
    </div>
  );
}
