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
    DollarSign,
    Users,
    Clock,
    Sparkles,
    TrendingDown,
    Award,
    ArrowRight,
    MessageSquare,
    FileSearch,
    Workflow,
    Lock,
} from 'lucide-react';

interface FeatureComparison {
    feature: string;
    spacesign: boolean | string;
    docusign: boolean | string;
    highlight?: boolean;
}

const featureComparisonData: FeatureComparison[] = [
    { feature: 'محادثة المستندات بالذكاء الاصطناعي', spacesign: true, docusign: false, highlight: true },
    { feature: 'كشف المخاطر بالذكاء الاصطناعي', spacesign: true, docusign: 'الطبقة المميزة فقط', highlight: true },
    { feature: 'تحليل العقود بالذكاء الاصطناعي', spacesign: true, docusign: 'محدود', highlight: true },
    { feature: 'مساعد ذكاء اصطناعي حواري', spacesign: true, docusign: false, highlight: true },
    { feature: 'بحث متقدم في المستندات', spacesign: true, docusign: true },
    { feature: 'التوقيع الإلكتروني', spacesign: true, docusign: true },
    { feature: 'التوثيق الإلكتروني', spacesign: true, docusign: 'محدود' },
    { feature: 'تطبيق الجوال', spacesign: true, docusign: true },
    { feature: 'API والتكاملات', spacesign: true, docusign: true },
    { feature: 'سجل التدقيق', spacesign: true, docusign: true },
    { feature: 'القوالب', spacesign: 'غير محدود', docusign: 'محدود بالطبقة' },
    { feature: 'الإرسال الجماعي', spacesign: true, docusign: 'الطبقة المميزة فقط' },
    { feature: 'العلامة التجارية المخصصة', spacesign: true, docusign: 'الطبقة التجارية+ فقط' },
    { feature: 'الامتثال لـ HIPAA', spacesign: true, docusign: true },
    { feature: 'SOC 2 Type II', spacesign: true, docusign: true },
    { feature: 'الامتثال لـ eIDAS', spacesign: true, docusign: true },
    { feature: 'الخطة المجانية', spacesign: 'نعم — سخية', docusign: false },
    { feature: 'تسعير شفاف', spacesign: true, docusign: false },
    { feature: 'لا رسوم خفية', spacesign: true, docusign: false },
    { feature: 'وقت الإعداد', spacesign: '< 5 دقائق', docusign: 'من أيام إلى أسابيع' },
];

const pricingComparison = [
    {
        tier: 'الخطة المجانية',
        spacesign: '$0/شهر - 5 مستندات',
        docusign: 'غير متاح',
        savings: 'ابدأ مجانًا',
    },
    {
        tier: 'الاحترافية',
        spacesign: '$15/مستخدم/شهر',
        docusign: '$25-$40/مستخدم/شهر',
        savings: 'وفّر 40-60%',
    },
    {
        tier: 'التجارية',
        spacesign: '$30/مستخدم/شهر',
        docusign: '$65+/مستخدم/شهر',
        savings: 'وفّر 54%+',
    },
    {
        tier: 'المؤسسات',
        spacesign: 'مخصص (تنافسي)',
        docusign: 'مخصص (عالي التكلفة)',
        savings: 'تفاوض أفضل',
    },
];

const whySwitchReasons = [
    {
        icon: DollarSign,
        title: 'وفّر 40-60% من التكاليف',
        description: 'احصل على ميزات أكثر بجزء بسيط من سعر DocuSign. لا رسوم خفية، تسعير شفاف، وطبقة مجانية سخية.',
        color: 'emerald',
    },
    {
        icon: Sparkles,
        title: 'ذكاء اصطناعي متقدم مدمج',
        description: 'محادثة المستندات وكشف المخاطر وتحليل الذكاء الاصطناعي مشمولة في كل خطة — وليست محصورة في الطبقة المميزة.',
        color: 'indigo',
    },
    {
        icon: Clock,
        title: 'انشر في دقائق، لا أسابيع',
        description: 'لا حاجة إلى إعداد معقد لتقنية المعلومات. سجّل، وادعُ فريقك، وابدأ التوقيع. التأهيل فوري، وليس مشروعًا.',
        color: 'blue',
    },
    {
        icon: Users,
        title: 'مصمم للفرق الحديثة',
        description: 'واجهة بديهية سيستخدمها فريقك فعلاً. لا حاجة إلى تدريب مكثف. تجربة تركز على الهاتف المحمول.',
        color: 'purple',
    },
    {
        icon: Shield,
        title: 'أمان على مستوى المؤسسات',
        description: 'نفس معايير الامتثال (HIPAA، SOC 2، eIDAS) دون تعقيد المؤسسات أو تكلفتها الباهظة.',
        color: 'red',
    },
    {
        icon: TrendingDown,
        title: 'لا احتكار من المورد',
        description: 'ترحيل سهل، وصدّر بياناتك في أي وقت، ويمكنك التبديل مجددًا إذا احتجت. نحن نكسب أعمالك كل يوم.',
        color: 'orange',
    },
];

export default function DocuSignComparisonChinese(): JSX.Element {
    return (
        <div className="min-h-screen bg-white">
            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 pt-24 pb-20">
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />

                <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
                            <Award className="h-4 w-4 text-yellow-400" />
                            <span className="text-sm font-semibold text-white">بديل ذكي لـ DocuSign</span>
                        </div>

                        <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Space Sign مقابل DocuSign:<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                                ذكاء اصطناعي أفضل، وتكلفة أقل
                            </span>
                        </h1>

                        <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                            احصل على توقيع إلكتروني على مستوى المؤسسات وذكاء مستندات متقدم بالذكاء الاصطناعي مع توفير 40-60% مقارنةً بـ DocuSign.
                            لا رسوم خفية. لا إعداد معقد. فقط توقيع قوي وبأسعار معقولة.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                            <Link
                                href="https://sign.pmspace.ai/signin"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl hover:scale-105 transition-transform"
                            >
                                ابدأ التجربة المجانية
                                <ArrowRight className="h-5 w-5" />
                            </Link>

                            <Link
                                href="/ar/request-a-demo"
                                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
                            >
                                احجز عرضًا توضيحيًا
                            </Link>
                        </div>

                        {/* Social Proof */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-300">
                            <div className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-green-400" />
                                <span>لا حاجة إلى بطاقة ائتمان</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-green-400" />
                                <span>5 مستندات مجانية شهريًا، إلى الأبد</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-green-400" />
                                <span>الإعداد خلال 5 دقائق</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* PRICING COMPARISON */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">مقارنة الأسعار: وفّر 40-60%</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            احصل على ميزات أكثر بتكلفة أقل. لا رسوم خفية، ولا مفاجآت.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-xl bg-white">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gradient-to-r from-slate-800 to-indigo-900 text-white">
                                    <th className="px-6 py-4 text-start font-semibold">الخطة</th>
                                    <th className="px-6 py-4 text-start font-semibold">
                                        <div className="flex items-center gap-2">
                                            <Star className="h-5 w-5 text-yellow-400" />
                                            Space Sign
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-start font-semibold">DocuSign</th>
                                    <th className="px-6 py-4 text-start font-semibold">مدخراتك</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {pricingComparison.map((row, idx) => (
                                    <tr key={row.tier} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                        <td className="px-6 py-5 font-semibold text-gray-900">{row.tier}</td>
                                        <td className="px-6 py-5 text-emerald-700 font-semibold bg-emerald-50">{row.spacesign}</td>
                                        <td className="px-6 py-5 text-gray-600">{row.docusign}</td>
                                        <td className="px-6 py-5">
                                            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                                                <TrendingDown className="h-4 w-4" />
                                                {row.savings}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="text-center text-sm text-gray-500 mt-6">
                        * يعتمد تسعير DocuSign على الأسعار المعلنة في يناير 2026. قد تختلف التكلفة الفعلية حسب الإضافات وعقود المؤسسات.
                    </p>
                </div>
            </section>

            {/* FEATURE COMPARISON TABLE */}
            <section className="py-20 bg-white">
                <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">مقارنة الميزات بندًا بندًا</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            اطّلع على الميزات الدقيقة لكل منصة. تم إبراز ميزات الذكاء الاصطناعي.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-xl bg-white">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-slate-900 text-white">
                                    <th className="px-6 py-4 text-start font-semibold">الميزة</th>
                                    <th className="px-6 py-4 text-center font-semibold">
                                        <div className="flex items-center justify-center gap-2">
                                            <Star className="h-5 w-5 text-yellow-400" />
                                            Space Sign
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-center font-semibold">DocuSign</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {featureComparisonData.map((row, idx) => (
                                    <tr
                                        key={row.feature}
                                        className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} ${row.highlight ? 'border-s-4 border-s-indigo-500' : ''}`}
                                    >
                                        <td className={`px-6 py-4 ${row.highlight ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                                            <div className="flex items-center gap-2">
                                                {row.highlight && <Sparkles className="h-4 w-4 text-indigo-600" />}
                                                {row.feature}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center bg-emerald-50">
                                            {typeof row.spacesign === 'boolean' ? (
                                                row.spacesign ? (
                                                    <Check className="h-6 w-6 text-emerald-600 mx-auto" />
                                                ) : (
                                                    <X className="h-6 w-6 text-gray-400 mx-auto" />
                                                )
                                            ) : (
                                                <span className="text-sm font-semibold text-emerald-700">{row.spacesign}</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {typeof row.docusign === 'boolean' ? (
                                                row.docusign ? (
                                                    <Check className="h-6 w-6 text-gray-600 mx-auto" />
                                                ) : (
                                                    <X className="h-6 w-6 text-red-500 mx-auto" />
                                                )
                                            ) : (
                                                <span className="text-sm font-medium text-gray-600">{row.docusign}</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-indigo-500" />
                            <span>ميزات مدعومة بالذكاء الاصطناعي</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHY SWITCH */}
            <section className="py-20 bg-gradient-to-br from-slate-50 to-indigo-50">
                <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">لماذا تنتقل الفرق من DocuSign</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            الأسباب الحقيقية التي تدفع الشركات للانتقال إلى Space Sign.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {whySwitchReasons.map((reason) => {
                            const Icon = reason.icon;
                            return (
                                <motion.div
                                    key={reason.title}
                                    whileHover={{ y: -8, scale: 1.02 }}
                                    className="rounded-2xl bg-white p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
                                >
                                    <div className={`inline-flex p-3 rounded-xl bg-${reason.color}-100 mb-4`}>
                                        <Icon className={`h-7 w-7 text-${reason.color}-600`} />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{reason.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* AI ADVANTAGE SECTION */}
            <section className="py-20 bg-white">
                <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            الفرق في الذكاء الاصطناعي: Space Sign يذهب أبعد
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            ميزات الذكاء الاصطناعي الأساسية في DocuSign محصورة في الطبقات المميزة. أما Space Sign فيضمّن ذكاءً اصطناعيًا متقدمًا في كل خطة.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                        <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 p-8 border border-indigo-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-indigo-600">
                                    <MessageSquare className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">محادثة المستندات بالذكاء الاصطناعي</h3>
                            </div>
                            <p className="text-gray-700 mb-4">
                                اطرح أسئلة على عقودك بلغة طبيعية. «ما هو بند الإنهاء؟»
                                «متى يتم التجديد؟» احصل على إجابات فورية ودقيقة.
                            </p>
                            <div className="flex items-center gap-2 text-sm">
                                <Check className="h-5 w-5 text-emerald-600" />
                                <span className="font-semibold text-emerald-700">Space Sign: مشمول</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm mt-2">
                                <X className="h-5 w-5 text-red-600" />
                                <span className="font-medium text-gray-600">DocuSign: غير متاح</span>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 p-8 border border-cyan-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-cyan-600">
                                    <FileSearch className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">كشف المخاطر بالذكاء الاصطناعي</h3>
                            </div>
                            <p className="text-gray-700 mb-4">
                                حدّد تلقائيًا البنود المحفوفة بالمخاطر والشروط غير المواتية ومشكلات الامتثال قبل التوقيع.
                                احمِ عملك مع كل عقد.
                            </p>
                            <div className="flex items-center gap-2 text-sm">
                                <Check className="h-5 w-5 text-emerald-600" />
                                <span className="font-semibold text-emerald-700">Space Sign: مشمول</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm mt-2">
                                <span className="h-5 w-5 text-orange-600 font-bold text-center">$</span>
                                <span className="font-medium text-gray-600">DocuSign: الطبقة المميزة فقط</span>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-8 border border-purple-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-purple-600">
                                    <Workflow className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">تحليل العقود بالذكاء الاصطناعي</h3>
                            </div>
                            <p className="text-gray-700 mb-4">
                                استخرج تلقائيًا البنود الرئيسية والالتزامات والتواريخ والأطراف. حوّل العقود إلى
                                بيانات منظمة قابلة للبحث والإدارة.
                            </p>
                            <div className="flex items-center gap-2 text-sm">
                                <Check className="h-5 w-5 text-emerald-600" />
                                <span className="font-semibold text-emerald-700">Space Sign: مشمول</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm mt-2">
                                <span className="h-5 w-5 text-yellow-600 font-bold text-center">~</span>
                                <span className="font-medium text-gray-600">DocuSign: محدود/CLM فقط</span>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-8 border border-emerald-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-emerald-600">
                                    <Lock className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">البحث والاسترجاع الذكي</h3>
                            </div>
                            <p className="text-gray-700 mb-4">
                                اعثر على أي عقد أو بند فورًا باستخدام البحث باللغة الطبيعية. «اعرض جميع
                                اتفاقيات عدم الإفصاح (NDA) المستحقة في الربع الثاني» — تم.
                            </p>
                            <div className="flex items-center gap-2 text-sm">
                                <Check className="h-5 w-5 text-emerald-600" />
                                <span className="font-semibold text-emerald-700">Space Sign: بحث ذكاء اصطناعي متقدم</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm mt-2">
                                <Check className="h-5 w-5 text-gray-400" />
                                <span className="font-medium text-gray-600">DocuSign: بحث أساسي بالكلمات المفتاحية</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* MIGRATION SECTION */}
            <section className="py-20 bg-slate-900 text-white">
                <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">ترحيل سهل من DocuSign</h2>
                    <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                        قلق بشأن التبديل؟ لقد جعلناه سهلاً. استورد قوالبك، ورحّل مستنداتك،
                        وجهّز فريقك في أيام لا أشهر.
                    </p>

                    <div className="grid gap-6 md:grid-cols-3 text-start mb-12">
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
                            <div className="text-3xl font-bold text-cyan-400 mb-2">الخطوة 1</div>
                            <h3 className="text-lg font-semibold mb-2">التصدير من DocuSign</h3>
                            <p className="text-gray-300 text-sm">نزّل قوالبك ومستنداتك من DocuSign.</p>
                        </div>
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
                            <div className="text-3xl font-bold text-cyan-400 mb-2">الخطوة 2</div>
                            <h3 className="text-lg font-semibold mb-2">الاستيراد إلى Space Sign</h3>
                            <p className="text-gray-300 text-sm">استخدم أداة الترحيل لدينا أو استورد يدويًا في غضون دقائق.</p>
                        </div>
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
                            <div className="text-3xl font-bold text-cyan-400 mb-2">الخطوة 3</div>
                            <h3 className="text-lg font-semibold mb-2">درّب فريقك</h3>
                            <p className="text-gray-300 text-sm">واجهة بديهية تعني تدريبًا أقل. ابدأ التوقيع فورًا.</p>
                        </div>
                    </div>

                    <Link
                        href="/ar/request-a-demo"
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-slate-900 hover:scale-105 transition-transform shadow-xl"
                    >
                        احصل على مساعدة في الترحيل
                        <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
                <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center text-white">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                        هل أنت مستعد لتوفير 40-60% مقارنةً بـ DocuSign؟
                    </h2>
                    <p className="text-xl mb-8 text-white/90">
                        انضم إلى مئات الفرق التي انتقلت إلى Space Sign للحصول على ذكاء اصطناعي أفضل وتكلفة أقل ومستخدمين أكثر رضاً.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                        <Link
                            href="https://sign.pmspace.ai/signin"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-indigo-600 hover:scale-105 transition-transform shadow-2xl"
                        >
                            ابدأ التجربة المجانية
                            <ArrowRight className="h-5 w-5" />
                        </Link>

                        <Link
                            href="/ar/pricing"
                            className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
                        >
                            عرض الأسعار
                        </Link>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
                        <div className="flex items-center gap-2">
                            <Check className="h-5 w-5" />
                            <span>لا حاجة إلى بطاقة ائتمان</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Check className="h-5 w-5" />
                            <span>إلغاء في أي وقت</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Check className="h-5 w-5" />
                            <span>يتضمن دعم الترحيل</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
