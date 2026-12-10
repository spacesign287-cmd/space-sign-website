'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Building,
  FileCheck,
  Shield,
  Zap,
  Brain,
  CheckCircle,
  Sparkles,
  HardHat,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Infrastructure() {
  const aiFeatures = [
    {
      icon: HardHat,
      title: 'مستندات مشاريع ذكية',
      description:
        'يبسّط الذكاء الاصطناعي إنشاء مستندات المشاريع ومراجعتها والموافقة عليها — من المناقصات إلى المخططات المعمارية.',
      color: 'from-green-600 to-emerald-700',
    },
    {
      icon: Brain,
      title: 'تتبع الامتثال المدعوم بالذكاء الاصطناعي',
      description:
        'التحقق تلقائيًا من الامتثال للمعايير التنظيمية وقواعد السلامة والبروتوكولات البيئية.',
      color: 'from-slate-600 to-green-600',
    },
    {
      icon: Shield,
      title: 'إدارة عقود آمنة',
      description:
        'ضمان قابلية تتبع كاملة عبر مسارات التدقيق المدعومة بالذكاء الاصطناعي وأمان التوقيع الإلكتروني والموافقات الخاضعة للتحكم بالإصدارات.',
      color: 'from-emerald-600 to-green-700',
    },
    {
      icon: Zap,
      title: 'توجيه تلقائي لسير العمل',
      description:
        'توجيه مستندات المشاريع تلقائيًا إلى المقاولين والمهندسين والمدققين لتحقيق تعاون فوري.',
      color: 'from-slate-700 to-emerald-600',
    },
  ];

  const aiInAction = [
    {
      title: 'البناء والهندسة',
      items: [
        'ينشئ الذكاء الاصطناعي العقود وأوامر العمل تلقائيًا',
        'توجيه ذكي للتوقيع الإلكتروني للمقاولين والموردين',
        'تقارير تقدم تلقائية مع التحقق من البيانات',
        'فحوصات امتثال لشهادات السلامة',
      ],
    },
    {
      title: 'مشاريع البنية التحتية',
      items: [
        'يحلل الذكاء الاصطناعي الجداول الزمنية للمشاريع ومخاطرها',
        'تتبع تلقائي لإصدارات المستندات وحالتها',
        'سجلات تدقيق رقمية للموافقات والفحوصات',
        'تنبيهات ذكية للتراخيص المنتهية والمواعيد النهائية',
      ],
    },
    {
      title: 'الحكومة والأشغال العامة',
      items: [
        'سير عمل شفاف للتوقيع الإلكتروني للمناقصات والعطاءات',
        'يتحقق الذكاء الاصطناعي من مستندات الموردين ومؤهلاتهم',
        'أرشفة آمنة لتقارير المشاريع والفحوصات',
        'أتمتة السياسات والامتثال مدعومة بالذكاء الاصطناعي',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      <section className="pt-28 pb-10 md:pt-32 md:pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1.5">
                <Building className="h-4 w-4 text-green-700" />
                <span className="text-xs font-bold text-green-700 uppercase tracking-wide">
                  SpaceSign للبنية التحتية
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-slate-700 to-green-600 bg-clip-text text-transparent">
                  توقيع المستندات بالذكاء الاصطناعي
                </span>{' '}
                البنية التحتية | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                بسّط موافقات المشاريع وفحوصات الامتثال والمستندات باستخدام الأتمتة الذكية من SpaceSign المصممة لقطاع البنية التحتية والبناء.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-slate-700 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-green-700 hover:to-slate-800 hover:shadow-lg"
                >
                  ابدأ مجانًا
                  <Sparkles className="h-4 w-4" />
                </Link>
                <Link
                  href="/chinese/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-800 bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition-all duration-300 hover:bg-gray-900 hover:text-white hover:shadow-lg"
                >
                  اطلب عرضًا توضيحيًا
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/infrastructure.png"
                  alt="أتمتة البنية التحتية والبناء بالذكاء الاصطناعي"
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

      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-green-700" />
              <span className="text-sm font-semibold text-green-700">مدعوم بالذكاء الاصطناعي</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              ابنِ بذكاء أكبر عبر{' '}
              <span className="bg-gradient-to-r from-slate-700 to-green-600 bg-clip-text text-transparent">
                الأتمتة بالذكاء الاصطناعي
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              أتمتة سير عمل البنية التحتية — من الامتثال والعقود إلى الفحوصات وتتبع التقدم.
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
                  className="cursor-pointer rounded-xl border border-green-200 bg-white p-6 shadow-md transition-all hover:border-green-300 hover:shadow-lg"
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

      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              الذكاء الاصطناعي في{' '}
              <span className="bg-gradient-to-r from-slate-700 to-green-600 bg-clip-text text-transparent">
                مشاريع البنية التحتية
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              اكتشف كيف تحوّل SpaceSign مستندات البنية التحتية وامتثال السلامة وسير عمل التعاون.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-green-700" />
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
