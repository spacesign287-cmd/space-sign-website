'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FileSignature,
  ShieldCheck,
  Clock,
  Briefcase,
  Sparkles,
  CheckCircle,
  BarChart3,
  ClipboardList,
} from 'lucide-react';
import Integrations from '../Integrations';

export default function OilandGas() {
  const aiFeatures = [
    {
      icon: FileSignature,
      title: 'إدارة العقود',
      description:
        'أنشئ عقود النفط والغاز وراجعها وحسّنها باستخدام الذكاء الاصطناعي — من اتفاقيات الحفر إلى عقود الموردين.',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: ShieldCheck,
      title: 'الامتثال والتدقيق',
      description:
        'اضمن امتثال جميع الاتفاقيات لمعايير قطاع النفط والغاز من خلال سجلات التدقيق المدعومة بالذكاء الاصطناعي والتحكم في الإصدارات.',
      color: 'from-emerald-500 to-green-500',
    },
    {
      icon: Clock,
      title: 'تسريع العمليات',
      description:
        'سرّع تنفيذ العقود من خلال التوجيه والاعتماد الآلي، مما يقلل أوقات الانتظار ويزيد الإنتاجية إلى أقصى حد.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: BarChart3,
      title: 'التحليلات والتقارير',
      description:
        'احصل على رؤى تشغيلية أساسية من خلال تحليلات العقود ومؤشرات الأداء المدعومة بالذكاء الاصطناعي.',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const aiInAction = [
    {
      title: 'العمليات الأولية',
      items: [
        'إنشاء عقود الإيجار والامتياز المدعوم بالذكاء الاصطناعي',
        'أتمتة عقود الاستكشاف والحفر',
        'تقييم المخاطر المدعوم بالذكاء الاصطناعي',
        'الامتثال التنظيمي وإثباته',
      ],
    },
    {
      title: 'القطاعان الأوسط والنهائي',
      items: [
        'اتفاقيات النقل والتخزين',
        'عقود التكرير والتوزيع المراجعة بالذكاء الاصطناعي',
        'اتفاقيات الموردين والمشتريات',
        'تتبع أداء العقود في الوقت الفعلي',
      ],
    },
    {
      title: 'الامتثال والسلامة',
      items: [
        'وثائق الامتثال البيئي المدعومة بالذكاء الاصطناعي',
        'اتفاقيات السلامة والصحة',
        'سجلات التدقيق والتحكم في الإصدارات',
        'التقارير التنظيمية والأرشفة',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5">
                <Briefcase className="h-4 w-4 text-blue-600" />
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                  SpaceSign النفط والغاز
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                  عقود مدعومة بالذكاء الاصطناعي
                </span>{' '}
                النفط والغاز | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                يقوم SPACESIGN بأتمتة اتفاقيات النفط والغاز — من الحفر في المنبع إلى النقل في المصب — باستخدام المستندات والامتثال وسير العمل المدعومة بالذكاء الاصطناعي.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-700 hover:to-indigo-600 hover:shadow-lg"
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
                  src="/images/oil-and-gas.png"
                  alt="إدارة العقود المدعومة بالذكاء الاصطناعي للنفط والغاز"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5">
              <ClipboardList className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">ميزات معززة بالذكاء الاصطناعي</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              عزّز سير عمل النفط والغاز،{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                بأمان وموثوقية
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              سرّع عمليات النفط والغاز من خلال أتمتة الاتفاقيات الذكية.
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

      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              كيف تستخدم فرق النفط والغاز{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                SpaceSign
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              تعرّف على كيفية تسريع شركات النفط والغاز لعملياتها باستخدام أتمتة الاتفاقيات الذكية من SpaceSign.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Integrations/>
    </div>
  );
}
