'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Hotel,
  Shield,
  FileCheck,
  Brain,
  Zap,
  CheckCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Hospitality() {
  const aiFeatures = [
    {
      icon: Users,
      title: 'إعداد ذكي للضيوف',
      description:
        'يبسّط الذكاء الاصطناعي تسجيل الضيوف والتحقق من الهوية وتوقيع النماذج لتجربة وصول سلسة.',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: Brain,
      title: 'إدارة عمليات مدعومة بالذكاء الاصطناعي',
      description:
        'أتمتة تأكيدات الحجز والاتفاقيات والموافقات على الخدمات عبر أقسام متعددة في الوقت الفعلي.',
      color: 'from-orange-500 to-amber-600',
    },
    {
      icon: Shield,
      title: 'مستندات آمنة للموردين والموارد البشرية',
      description:
        'إدارة عقود الموظفين واتفاقيات الموردين ونماذج الامتثال رقميًا مع أمان كامل للبيانات.',
      color: 'from-yellow-600 to-orange-600',
    },
    {
      icon: Zap,
      title: 'أتمتة سير العمل في قطاع الضيافة',
      description:
        'توجيه الموافقات تلقائيًا لطلبات المشتريات والصيانة والضيوف باستخدام كفاءة مدعومة بالذكاء الاصطناعي.',
      color: 'from-orange-600 to-yellow-500',
    },
  ];

  const aiInAction = [
    {
      title: 'خدمة الضيوف والعمليات',
      items: [
        'يتحقق الذكاء الاصطناعي فورًا من نماذج الضيوف وإثباتات الهوية',
        'أتمتة حجوزات الغرف وإدارة نماذج الموافقة',
        'توقيع إلكتروني فوري لتسجيل الوصول أو حجوزات السبا أو الجولات',
        'رؤى مدعومة بالذكاء الاصطناعي حول اتجاهات مستندات الضيوف',
      ],
    },
    {
      title: 'إدارة الموظفين والموردين',
      items: [
        'سير عمل إعداد تلقائي للموظفين الجدد',
        'توجيه ذكي للمستندات لموافقات الموارد البشرية',
        'إدارة العقود الرقمية للموردين والشركاء',
        'تنبيهات بالذكاء الاصطناعي للتجديدات وشهادات الامتثال',
      ],
    },
    {
      title: 'الامتثال والإدارة',
      items: [
        'يفحص الذكاء الاصطناعي مستندات السلامة والنظافة',
        'مستودع مركزي لجميع التراخيص والتصاريح',
        'تنبيهات ذكية للفحوصات أو التجديدات القادمة',
        'مسار تدقيق كامل للامتثال القانوني والتشغيلي',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1.5">
                <Hotel className="h-4 w-4 text-amber-700" />
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wide">
                  SpaceSign لقطاع الضيافة
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  التوقيع الإلكتروني وأتمتة سير العمل بالذكاء الاصطناعي
                </span>{' '}
                في قطاع الضيافة
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                قم برقمنة خدمات الضيوف وأتمتة العمليات الخلفية وضمان الامتثال عبر جميع الأقسام باستخدام منصة SpaceSign لإدارة المستندات المدعومة بالذكاء الاصطناعي.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-amber-700 hover:to-orange-700 hover:shadow-lg"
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
                  src="/images/hospitality.png"
                  alt="توقيع المستندات بالذكاء الاصطناعي في قطاع الضيافة"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-amber-700" />
              <span className="text-sm font-semibold text-amber-700">مدعوم بالذكاء الاصطناعي</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              عزّز كفاءة الضيافة عبر{' '}
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                ميزات الذكاء الاصطناعي
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              أتمتة خدمة الضيوف وإدارة سير عمل الموظفين وتبسيط الامتثال باستخدام إدارة المستندات الذكية.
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
                  className="cursor-pointer rounded-xl border border-amber-200 bg-white p-6 shadow-md transition-all hover:border-amber-300 hover:shadow-lg"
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
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                عمليات الضيافة
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              اكتشف كيف تساعد SpaceSign الفنادق والمنتجعات على تقديم تجارب سلسة وخالية من الورق للموظفين والضيوف.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-amber-700" />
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
