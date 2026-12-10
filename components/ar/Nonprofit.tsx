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

export default function Nonprofit() {
  const aiFeatures = [
    {
      icon: FileText,
      title: 'اتفاقيات منح مدعومة بالذكاء الاصطناعي',
      description:
        'أنشئ عقود المنظمات غير الربحية وراجعها ووجّهها باستخدام الذكاء الاصطناعي — مع تقليل العمل اليدوي والإداري بنسبة تصل إلى 80%.',
      color: 'from-emerald-500 to-green-500',
    },
    {
      icon: ShieldCheck,
      title: 'الامتثال والشفافية',
      description:
        'اضمن امتثال جميع الاتفاقيات لمعايير المنظمات غير الربحية من خلال مسارات تدقيق مدعومة بالذكاء الاصطناعي والتحكم في الإصدارات.',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Clock,
      title: 'تسريع الشراكات',
      description:
        'بسّط اتفاقيات المتبرعين والشركاء لتسريع جداول التمويل والتعاون.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Layers,
      title: 'تعاون سلس مع أصحاب المصلحة',
      description:
        'وحّد المتبرعين والشركاء والمتطوعين في منصة آمنة واحدة لتحقيق تعاون فعّال وشفافية في البيانات.',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const aiInAction = [
    {
      title: 'التمويل والمنح',
      items: [
        'إنشاء طلبات المنح والاتفاقيات بالاعتماد على الذكاء الاصطناعي',
        'أتمتة الامتثال والتقارير',
        'التفاوض على عقود المتبرعين والتوقيع الإلكتروني',
        'تعاون في الوقت الفعلي على مستندات التمويل',
      ],
    },
    {
      title: 'الشراكات',
      items: [
        'اتفاقيات الشراكة والرعاية',
        'تقييم المخاطر والعناية الواجبة بدعم الذكاء الاصطناعي',
        'عقود التعاون في الفعاليات والمشاريع',
        'تقارير الشفافية ومسارات التدقيق',
      ],
    },
    {
      title: 'العمليات',
      items: [
        'اتفاقيات المتطوعين والموظفين المدعومة بالذكاء الاصطناعي',
        'عقود الموردين ومزودي الخدمات',
        'اتفاقيات الملكية الفكرية والترخيص',
        'تتبّع الأداء والامتثال',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1.5">
                <Briefcase className="h-4 w-4 text-emerald-600" />
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wide">
                  SpaceSign للمنظمات غير الربحية
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">
                  الاتفاقيات الرقمية
                </span>{' '}
                المنظمات غير الربحية | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                تُرقمن SPACESIGN اتفاقيات المنح، وتُسرّع الشراكات، وتضمن الشفافية في سير عمل المنظمات غير الربحية — من التمويل إلى العمليات.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-green-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-emerald-700 hover:to-green-600 hover:shadow-lg"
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
                  src="/images/nonprofit.png"
                  alt="أتمتة اتفاقيات المنح المدعومة بالذكاء الاصطناعي للمنظمات غير الربحية"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5">
              <ClipboardList className="h-4 w-4 text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-600">ميزات معززة بالذكاء الاصطناعي</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              عزّز سير العمل الحديث،{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">
                بأمان وموثوقية
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              سرّع الاتفاقيات، وعزّز الشفافية، وحسّن التعاون — كل ذلك مدعوم بالذكاء الاصطناعي.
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
                  className="cursor-pointer rounded-xl border border-emerald-200 bg-white p-6 shadow-md transition-all hover:border-emerald-300 hover:shadow-lg"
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
              كيف تستخدم فرق المنظمات غير الربحية{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">
                SpaceSign
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              اكتشف كيف تُسرّع المنظمات غير الربحية عملياتها باستخدام أتمتة الاتفاقيات الذكية من SpaceSign.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-emerald-600" />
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
