'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  FileCheck,
  Shield,
  Zap,
  Brain,
  CheckCircle,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Education() {
  const aiFeatures = [
    {
      icon: Brain,
      title: 'معالجة ذكية للمستندات',
      description:
        'يستخرج الذكاء الاصطناعي معلومات الطلاب ويتحقق منها تلقائيًا، مما يقلل إدخال البيانات اليدوي بنسبة 90%.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Zap,
      title: 'أتمتة ذكية لسير العمل',
      description:
        'يوجّه نماذج التسجيل وأذونات المغادرة والمستندات الإدارية تلقائيًا إلى أصحاب المصلحة المناسبين.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Shield,
      title: 'الامتثال لـ FERPA أصبح سهلاً',
      description:
        'تضمن مراقبة الامتثال المدعومة بالذكاء الاصطناعي توافق جميع المستندات مع متطلبات FERPA وسياسات المؤسسة.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FileCheck,
      title: 'رؤى تنبؤية للمستندات',
      description:
        'احصل على رؤى مدعومة بالذكاء الاصطناعي حول أنماط التوقيع والاختناقات ومعدلات الإنجاز لتحسين عملياتك.',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const aiInAction = [
    {
      title: 'تسجيل الطلاب',
      items: [
        'يتحقق الذكاء الاصطناعي من معلومات الطلاب فورًا',
        'تعبئة النماذج تلقائيًا من الطلبات السابقة',
        'توجيه ذكي إلى مكتب التسجيل والمساعدة المالية',
        'تحديثات فورية للحالة للطلاب وأولياء الأمور',
      ],
    },
    {
      title: 'إدماج أعضاء هيئة التدريس والموظفين',
      items: [
        'إنشاء العقود تلقائيًا باستخدام الذكاء الاصطناعي',
        'توزيع ذكي للمستندات حسب الدور',
        'التحقق من الامتثال للاعتمادات',
        'تكامل وتتبع فحوصات الخلفية',
      ],
    },
    {
      title: 'العمليات الإدارية',
      items: [
        'سير عمل الموافقات المدعوم بالذكاء الاصطناعي',
        'فحوصات تلقائية للامتثال للسياسات',
        'تذكيرات ذكية وإدارة المواعيد النهائية',
        'أتمتة موافقات الميزانية مع التنبيهات',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5">
                <GraduationCap className="h-4 w-4 text-purple-600" />
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wide">
                  SpaceSign للتعليم
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  توقيع ذكي للمستندات
                </span>{' '}
                التعليم
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                بسّط سير العمل وأتمت الموافقات واستفد من رؤى الذكاء الاصطناعي لتقليل الأعمال الورقية، حتى يركز فريقك على تقديم تعليم متميز.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-purple-700 hover:to-blue-700 hover:shadow-lg"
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
                  src="/images/education.png"
                  alt="توقيع المستندات بالذكاء الاصطناعي في التعليم"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">مدعوم بالذكاء الاصطناعي</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              غيّر{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                ميزات الذكاء الاصطناعي
              </span>
              مستقبل التعليم
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              أتمت وسرّع وحلّل باستخدام تقنيات الذكاء الاصطناعي المتقدمة.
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
                  className="cursor-pointer rounded-xl border border-purple-200 bg-white p-6 shadow-md transition-all hover:border-purple-300 hover:shadow-lg"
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
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                الحرم الجامعي
              </span>
              وتطبيقاته
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              استكشف كيف يرفع الذكاء الاصطناعي إنتاجية الأدوار والأقسام المختلفة.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-purple-600" />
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
