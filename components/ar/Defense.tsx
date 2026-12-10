'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  FileCheck,
  Brain,
  Radar,
  Lock,
  CheckCircle,
  Sparkles,
  Zap,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Defense() {
  const aiFeatures = [
    {
      icon: Shield,
      title: 'توقيع مستندات آمن من البداية إلى النهاية',
      description:
        'يحمي التشفير على مستوى عسكري والتحقق بالذكاء الاصطناعي المستندات السرية، مما يضمن عدم تسريب أي بيانات.',
      color: 'from-slate-800 to-blue-900',
    },
    {
      icon: Brain,
      title: 'كشف التهديدات بالذكاء الاصطناعي داخل سير العمل',
      description:
        'يراقب الذكاء الاصطناعي تدفقات المستندات في الوقت الفعلي، ويكتشف الحالات الشاذة والوصول غير المصرح به والتهديدات السيبرانية المحتملة.',
      color: 'from-blue-700 to-slate-900',
    },
    {
      icon: Lock,
      title: 'التحكم في الوصول وأتمتة التصاريح',
      description:
        'تضمن أنظمة الوصول الذكية أن الأفراد المصرح لهم فقط يمكنهم عرض المستندات المتعلقة بالدفاع أو توقيعها أو الموافقة عليها.',
      color: 'from-gray-700 to-blue-700',
    },
    {
      icon: Zap,
      title: 'أتمتة ذكية لسير عمل المهام',
      description:
        'بسّط الموافقات وسجلات الصيانة والمشتريات عبر التوجيه واتخاذ القرار المدعومين بالذكاء الاصطناعي.',
      color: 'from-blue-900 to-slate-800',
    },
  ];

  const aiInAction = [
    {
      title: 'العمليات الآمنة ومستندات المهام',
      items: [
        'يتحقق الذكاء الاصطناعي من مستويات التصاريح السرية قبل الوصول',
        'توجيه ذكي لأوامر العمليات وخطط المهام',
        'التحقق من التوقيعات الرقمية للأوامر الميدانية',
        'تتبع تلقائي لمراجعات المستندات وسجلات الأمان',
      ],
    },
    {
      title: 'المشتريات واللوجستيات الدفاعية',
      items: [
        'مسارات تدقيق مدعومة بالذكاء الاصطناعي لموافقات الموردين',
        'سير عمل آلي لطلبات العروض وعروض الأسعار والمناقصات',
        'رؤية فورية لسلسلة التوريد',
        'تنبيهات ذكية للمواعيد النهائية للامتثال والمشتريات',
      ],
    },
    {
      title: 'الامتثال والاستخبارات',
      items: [
        'يفحص الذكاء الاصطناعي المستندات لاكتشاف تسريبات البيانات الحساسة',
        'أتمتة اتفاقيات عدم الإفصاح والتحقق من الامتثال',
        'أرشفة آمنة بسجلات بلوكشين غير قابلة للتغيير',
        'إنفاذ السياسات الدفاعية بواسطة الذكاء الاصطناعي',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5">
                <Radar className="h-4 w-4 text-blue-800" />
                <span className="text-xs font-bold text-blue-800 uppercase tracking-wide">
                  SpaceSign للدفاع
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-blue-900 to-slate-700 bg-clip-text text-transparent">
                  توقيع إلكتروني آمن وأتمتة بالذكاء الاصطناعي
                </span>{' '}
                للعمليات الدفاعية
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                احمِ مستندات الدفاع ويسّرها وسرّعها باستخدام منصة SpaceSign المدعومة بالذكاء الاصطناعي — المصممة للأمان والدقة والامتثال.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-900 to-slate-700 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-950 hover:to-slate-800 hover:shadow-lg"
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
                  src="/images/defense.png"
                  alt="إدارة آمنة للمستندات الدفاعية مدعومة بالذكاء الاصطناعي"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-blue-800" />
              <span className="text-sm font-semibold text-blue-800">مدعوم بالذكاء الاصطناعي</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              عزّز{' '}
              <span className="bg-gradient-to-r from-blue-900 to-slate-700 bg-clip-text text-transparent">
                الذكاء الاصطناعي
              </span>
              الأمن الوطني
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              أتمت مستندات الدفاع واحمها مع الحفاظ على السيطرة الكاملة على البيانات السرية وسلامة العمليات.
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
                  className="cursor-pointer rounded-xl border border-blue-200 bg-white p-6 shadow-md transition-all hover:border-blue-300 hover:shadow-lg"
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
              الذكاء الاصطناعي في{' '}
              <span className="bg-gradient-to-r from-blue-900 to-slate-700 bg-clip-text text-transparent">
                الأنظمة الدفاعية
              </span>
              وتطبيقاته
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              اكتشف كيف يعزز SpaceSign الأمان والدقة والتعاون في المؤسسات الدفاعية.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-blue-800" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Integrations />
    </div>
  );
}
