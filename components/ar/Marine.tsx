'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Anchor,
  Shield,
  FileCheck,
  Brain,
  Waves,
  CheckCircle,
  Sparkles,
  Zap,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Marine() {
  const aiFeatures = [
    {
      icon: Anchor,
      title: 'مستندات سفن رقمية',
      description:
        'تؤتمت تقنية الذكاء الاصطناعي تقارير الإبحار والشهادات ونماذج الامتثال — لتبسيط التخليص الجمركي في الموانئ والتفتيش.',
      color: 'from-blue-800 to-cyan-700',
    },
    {
      icon: Brain,
      title: 'فحوصات امتثال مدعومة بالذكاء الاصطناعي',
      description:
        'اكتشف تلقائيًا البيانات الناقصة أو التراخيص منتهية الصلاحية أو سجلات السفن غير الممتثلة قبل التدقيق.',
      color: 'from-cyan-600 to-blue-700',
    },
    {
      icon: Shield,
      title: 'السلامة البحرية وسلامة البيانات',
      description:
        'تضمن إدارة المستندات المشفرة من طرف إلى طرف الأمان والأصالة وإمكانية التتبع عبر الأسطول بأكمله.',
      color: 'from-blue-700 to-slate-800',
    },
    {
      icon: Zap,
      title: 'أتمتة ذكية لسير العمل',
      description:
        'وجّه قوائم البضائع ووثائق الطاقم والموافقات تلقائيًا إلى الجهات المختصة في الوقت الفعلي.',
      color: 'from-cyan-700 to-blue-800',
    },
  ];

  const aiInAction = [
    {
      title: 'عمليات الأسطول',
      items: [
        'تنظيم مستندات السفن وتتبّعها بالاعتماد على الذكاء الاصطناعي',
        'اعتماد ذكي لتأهيل الطاقم وتراخيصه',
        'تنبيهات استباقية لتجديد الشهادات',
        'تحقق آلي من الامتثال قبل الإبحار',
      ],
    },
    {
      title: 'الموانئ واللوجستيات',
      items: [
        'تقديم رقمي لتصاريح دخول الموانئ',
        'تحقق آلي بالذكاء الاصطناعي من البضائع والنماذج الجمركية',
        'اعتماد التوقيع الإلكتروني للقوائم وأوامر التسليم',
        'تتبّع الحالة في الوقت الفعلي للمسارات العالمية',
      ],
    },
    {
      title: 'الامتثال والسلامة البحرية',
      items: [
        'تدقيق بالذكاء الاصطناعي لفحوصات السلامة وسجلات الصيانة',
        'كشف تلقائي للتراخيص القديمة والسجلات منتهية الصلاحية',
        'تخزين مركزي لمستندات السفن',
        'توقيع رقمي آلي للجهات المختصة والمفتشين',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-3 py-1.5">
                <Waves className="h-4 w-4 text-cyan-700" />
                <span className="text-xs font-bold text-cyan-700 uppercase tracking-wide">
                  SpaceSign للقطاع البحري
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent">
                  التوقيع على المستندات بالذكاء الاصطناعي
                </span>{' '}
                القطاع البحري | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                بسّط سير العمل البحري، وأتمت مستندات السفن، واضمن الامتثال التنظيمي باستخدام منصة التوقيع الرقمي المدعومة بالذكاء الاصطناعي من SpaceSign.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-800 to-cyan-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-900 hover:to-cyan-700 hover:shadow-lg"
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

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/marine.png"
                  alt="إدارة المستندات البحرية المدعومة بالذكاء الاصطناعي"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-cyan-700" />
              <span className="text-sm font-semibold text-cyan-700">مدعوم بالذكاء الاصطناعي</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              أحدث نقلة نوعية بفضل{' '}
              <span className="bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent">
                الذكاء الاصطناعي
              </span>
              في العمليات البحرية
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              أتمت سير عمل الأسطول والموانئ والبضائع باستخدام إدارة مستندات آمنة مدعومة بالذكاء الاصطناعي.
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
                  className="cursor-pointer rounded-xl border border-cyan-200 bg-white p-6 shadow-md transition-all hover:border-cyan-300 hover:shadow-lg"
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
              تطبيقات{' '}
              <span className="bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent">
                الذكاء الاصطناعي
              </span>
              في العمليات البحرية
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              اكتشف كيف يجلب SpaceSign الأتمتة والامتثال إلى كل جانب من جوانب العمليات البحرية.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-cyan-700" />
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
