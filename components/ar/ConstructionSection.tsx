'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FileText,
  ShieldCheck,
  Clock,
  Briefcase,
  Sparkles,
  CheckCircle,
  Layers,
  ClipboardList,
} from 'lucide-react';
import Integrations from '../Integrations';

export default function Construction() {
  const aiFeatures = [
    {
      icon: FileText,
      title: 'أتمتة العقود المدعومة بالذكاء الاصطناعي',
      description:
        'أنشئ اتفاقيات البناء وراجعها ووجّهها باستخدام الذكاء الاصطناعي — مع تقليل الصياغة اليدوية والعمل الإداري بنسبة تصل إلى 80%.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: ShieldCheck,
      title: 'الامتثال وإدارة المخاطر',
      description:
        'تأكد من توافق جميع العقود مع اللوائح الإقليمية ومعايير المشروع من خلال مسارات التدقيق والتحكم في الإصدارات المدعومة بالذكاء الاصطناعي.',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Clock,
      title: 'تسريع الموافقات',
      description:
        'بسّط موافقات أصحاب المصلحة المتعددين لتسريع الجداول الزمنية للمشاريع وتقليل التأخيرات الإدارية المكلفة.',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: Layers,
      title: 'تعاون سلس في المستندات',
      description:
        'وحّد المهندسين المعماريين والمهندسين والمقاولين في منصة آمنة واحدة لتحقيق تعاون فعال وشفافية في البيانات.',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const aiInAction = [
    {
      title: 'العطاءات والمرحلة السابقة للبناء',
      items: [
        'إنشاء عروض العطاءات المدعوم بالذكاء الاصطناعي',
        'أتمتة إدماج المقاولين واتفاقيات عدم الإفصاح',
        'مراجعة طلبات العروض الرقمية والتحقق من الامتثال',
        'تعاون فوري في مستندات المناقصة',
      ],
    },
    {
      title: 'تنفيذ المشروع',
      items: [
        'اتفاقيات المقاولين من الباطن وقوائم فحص السلامة',
        'تتبع أوامر التغيير والتوقيع الإلكتروني',
        'الفوترة المرحلية والتحقق من الفواتير',
        'تقارير الحوادث والامتثال التأميني',
      ],
    },
    {
      title: 'الإغلاق والتسليم',
      items: [
        'أرشفة المستندات المدعومة بالذكاء الاصطناعي',
        'مستندات الضمان والصيانة',
        'أتمتة تقارير الأداء',
        'الاستعداد للتدقيق التنظيمي',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* ================= قسم البطل ================= */}
      <section className="pt-28 pb-10 md:pt-32 md:pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* المحتوى الجانبي */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1.5">
                <Briefcase className="h-4 w-4 text-orange-600" />
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">
                  SpaceSign لقطاع البناء
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                  منصة الاتفاقيات بالذكاء الاصطناعي
                </span>{' '}
                قطاع البناء | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                يعمل SPACESIGN على رقمنة العقود وتسريع الموافقات وضمان الامتثال في سير عمل الهندسة والبناء — من العطاء إلى إغلاق المشروع.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-600 to-red-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-orange-700 hover:to-red-600 hover:shadow-lg"
                >
                  ابدأ مجانًا
                  <Sparkles className="h-4 w-4" />
                </Link>
                <Link
                  href="/ar/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-800 bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition-all duration-300 hover:bg-gray-900 hover:text-white hover:shadow-lg"
                >
                  اطلب عرضًا توضيحيًا
                </Link>
              </div>
            </motion.div>

            {/* الصورة الجانبية */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/construction.png"
                  alt="أتمتة العقود المدعومة بالذكاء الاصطناعي في البناء"
                  width={700}
                  height={500}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= ميزات الذكاء الاصطناعي ================= */}
      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5">
              <ClipboardList className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-semibold text-orange-600">ميزات معززة بالذكاء الاصطناعي</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              ارتقِ بسير العمل الحديث،{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                بأمان وموثوقية
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              سرّع الاتفاقيات وعزّز الامتثال وحسّن التعاون — كل ذلك مدعوم بالذكاء الاصطناعي.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {aiFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03, y: -3 }}
                  transition={{ duration: 0.3 }}
                  className="cursor-pointer rounded-xl border border-orange-200 bg-white p-6 shadow-md transition-all hover:border-orange-300 hover:shadow-lg"
                >
                  <div
                    className={`mb-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} p-2.5`}
                  >
                    <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= تطبيقات الذكاء الاصطناعي العملية ================= */}
      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              كيف تستخدم فرق البناء{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                SpaceSign
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              اكتشف كيف تسرّع مؤسسات AEC عملياتها باستخدام أتمتة الاتفاقيات الذكية من SpaceSign.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {aiInAction.map((section, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="cursor-pointer rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg"
              >
                <h3 className="mb-4 text-lg font-semibold text-gray-900">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-orange-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* قسم الموارد */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              موارد قطاع البناء
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              رؤى الخبراء حول التوقيع الإلكتروني وأوامر التغيير وتقنيات البناء
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Link href="/ar/blog/legal-validity-esignatures-construction" className="group">
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-md hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-100">
                    <ShieldCheck className="h-8 w-8 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      الأثر القانوني للتوقيعات الإلكترونية في البناء
                    </h3>
                    <p className="text-gray-600 mb-4">
                      دليل شامل لعام 2026 يغطي قانون ESIGN وUETA وأوامر التغيير وتنازلات الامتياز ولوائح الولايات.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-orange-600 font-semibold">
                      اقرأ المقال ←
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>

            <Link href="/ar/blog/automating-change-orders-construction" className="group">
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-md hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-blue-100">
                    <Clock className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      أتمتة أوامر التغيير: توفير 80% من وقت الإدارة
                    </h3>
                    <p className="text-gray-600 mb-4">
                      قلّص موافقات أوامر التغيير من أيام إلى ساعات عبر سير العمل الآلي والتوقيع الإلكتروني المدعوم بالذكاء الاصطناعي.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-orange-600 font-semibold">
                      اقرأ المقال ←
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </section>

      <Integrations/>

    </div>
  );
}
