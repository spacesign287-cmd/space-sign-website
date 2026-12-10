'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart,
  Hospital,
  Brain,
  FileCheck,
  Zap,
  CheckCircle,
  Sparkles,
  Shield,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Healthcare() {
  const coreBenefits = [
    {
      icon: Heart,
      title: 'تعزيز رضا المرضى',
      description:
        'كل نقطة تواصل مع المرضى تعزز الثقة. قدّم تجارب رقمية آمنة ومحسّنة للجوال يحتاجها المرضى المعاصرون.',
      color: 'from-teal-600 to-blue-600',
    },
    {
      icon: Zap,
      title: 'تحسين سير العمل الإداري',
      description:
        'مكّن الموظفين من العمل بكفاءة أكبر وتقليل التكاليف إلى الحد الأدنى من خلال أتمتة تسجيل المرضى والتفويض والاتفاقيات الخلفية.',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: FileCheck,
      title: 'دمج وأتمتة عمليات السجلات الصحية الإلكترونية',
      description:
        'اربط SpaceSign بسجلك الصحي الإلكتروني لمزامنة سجلات المرضى وسير عمل العمليات — وإلغاء التدخل اليدوي.',
      color: 'from-cyan-600 to-blue-700',
    },
  ];

  const healthcareUseCases = [
    {
      title: 'تسجيل المرضى والتفويض',
      items: [
        'تحويل مستندات المرضى إلى نماذج رقمية موجّهة',
        'التعبئة التلقائية للنماذج باستخدام بيانات المريض السابقة',
        'الإكمال عبر البريد الإلكتروني أو الرسائل النصية أو الوصول إلى البوابة',
        'ضمان الامتثال لإمكانية الوصول والدقة',
      ],
    },
    {
      title: 'التوظيف ودمج الموظفين',
      items: [
        'تسريع التوظيف عبر اتفاقيات الإعداد الرقمي',
        'أتمتة التحقق من الاعتمادات والمستندات',
        'تمكين عمليات التوقيع الآمن عن بُعد',
        'مركزة سير عمل الموارد البشرية الرقمي',
      ],
    },
    {
      title: 'الامتثال التنظيمي: HIPAA وBAA وCMS',
      items: [
        'ضمان مسار تدقيق مقاوم للتلاعب لكل توقيع',
        'تنفيذ الامتثال لـ HIPAA وBAA وCMS رقميًا',
        'صيانة سجلات قابلة للتدقيق',
        'تقليل الأخطاء البشرية في عمليات الامتثال الحساسة إلى الحد الأدنى',
      ],
    },
    {
      title: 'البحث السريري',
      items: [
        'صيانة سجلات متوافقة مع FDA 21 CFR Part 11',
        'تتبع نماذج الموافقة والموافقات رقميًا',
        'توفير مستندات قابلة للتدقيق',
        'تبسيط سير العمل التنظيمي باستخدام التوقيعات الإلكترونية',
      ],
    },
    {
      title: 'سير عمل ذكي',
      items: [
        'أتمتة مستندات الأطباء ومواد التعليم الطبي المستمر (CME)',
        'رقمنة إعداد الأطباء المقيمين والنماذج الداخلية',
        'إعادة الوقت الثمين للأطباء السريريين لرعاية المرضى',
        'تمكين التعاون السلس بين الأقسام',
      ],
    },
    {
      title: 'اتفاقيات BAA وعمليات الاستحواذ',
      items: [
        'رقمنة اتفاقيات BAA والعقود واتفاقيات الأطباء',
        'استخدام الذكاء الاصطناعي لاستخلاص الرؤى من العقود',
        'تسريع المفاوضات وتقليل المخاطر',
        'أتمتة سير عمل الموافقات بأمان',
      ],
    },
    {
      title: 'الزيارات الافتراضية للمرضى',
      items: [
        'التكامل مع EHR لجمع المستندات عن بُعد',
        'تمكين المرضى من توقيع نماذج القبول رقميًا من أي مكان',
        'إلغاء الأعمال الورقية على الحوامل عند الوصول',
        'المزامنة التلقائية للمستندات الموقعة إلى ملف EHR الخاص بالمريض',
      ],
    },
    {
      title: 'التعبئة التلقائية لمستندات المرضى',
      items: [
        'التعبئة المسبقة للبيانات الديموغرافية ومعلومات التغطية والحساسية',
        'تقليل إدخال البيانات المتكرر من قبل المرضى',
        'تبسيط إنشاء القوالب للموظفين',
        'تحسين دقة المستندات وسرعتها',
      ],
    },
    {
      title: 'أساليب رعاية مبتكرة',
      items: [
        'دعم التوقيع الرقمي بجانب السرير أو عن بُعد',
        'تسهيل الاستشارات الافتراضية والتفويض',
        'الوصول بسهولة إلى المرضى المحرومين من الخدمات أو النائيين',
        'إشراك مرضى الجيل Z الرقميين بفعالية',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1.5">
                <Hospital className="h-4 w-4 text-teal-700" />
                <span className="text-xs font-bold text-teal-700 uppercase tracking-wide">
                  SpaceSign للرعاية الصحية
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                  تحويل رعاية المرضى
                </span>{' '}
                عبر رحلة الرعاية الصحية
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                استخدم SpaceSign لمنح المرضى الأولوية وتحقيق نمو مستدام. عزّز كفاءة السجلات الصحية الإلكترونية والتنسيق والوصول من خلال التحليلات المدعومة بالذكاء الاصطناعي وسير العمل الذكي وواجهات API والتكاملات السلسة.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-teal-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-teal-700 hover:to-blue-700 hover:shadow-lg"
                >
                  ابدأ مجانًا
                  <Sparkles className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/healthcare.png"
                  alt="سير عمل رقمي للرعاية الصحية بالذكاء الاصطناعي"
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

      <section className="py-10 border-t border-gray-100 bg-white grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl mb-3">
              تسريع{' '}
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                عمليات الرعاية الصحية
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              حسّن تجربة المرضى وأتمت سير العمل عبر منظومة الرعاية الصحية بأكملها.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {coreBenefits.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03, y: -3 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl border border-teal-200 bg-white p-6 shadow-md hover:shadow-lg"
                >
                  <div
                    className={`mb-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} p-2.5`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 border-t border-gray-100 bg-white grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              تطبيقات SpaceSign في{' '}
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                منظومة الرعاية الصحية
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              تمكّن SpaceSign مؤسسات الرعاية الصحية من تحسين العمليات بأمان ورقمنة المستندات وتوسيع نطاق الوصول إلى الرعاية.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {healthcareUseCases.map((section, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="cursor-pointer rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg"
              >
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-teal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 border-t border-gray-100 bg-white grid-pattern-bg">
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-3 flex justify-center items-center gap-2">
            💻 اتصال SpaceSign بالسجلات الصحية الإلكترونية
          </h3>
          <p className="text-gray-600 max-w-3xl mx-auto mb-6">
            غيّر تجربة مرضاك وموظفيك من خلال تنفيذ سير عمل القبول الرقمي للزوار عن بُعد وفي العيادة. انقل نماذج المرضى تلقائيًا من EHR إلى المرضى عبر الرسائل النصية أو البريد الإلكتروني، واجمع التوقيعات الإلكترونية وزامنها مرة أخرى إلى سجلات المرضى — كل ذلك دون أي تدخل يدوي.
          </p>
        </div>
      </section>

      <Integrations />
    </div>
  );
}
