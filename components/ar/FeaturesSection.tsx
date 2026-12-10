import { Brain, Cloud, FileText, Globe, Lock, Share2, Sparkles, Zap } from 'lucide-react';

export default function ArabicFeatures() {
  const features = [
    {
      icon: Zap,
      title: 'توقيع إلكتروني بسرعة البرق',
      description:
        'أرسل العقود الإلكترونية أو استقبلها فورًا بسرعة لا تُضاهى ومعالجة موثوقة دون تأخير يُذكر.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Cloud,
      title: 'خيارات نشر مرنة',
      description:
        'استفد من حلولنا السحابية المُدارة بالكامل على مستوى المؤسسات لتحصل على تحكّم كامل وأمان تام.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Sparkles,
      title: 'تصميم أنيق وبديهي',
      description:
        'نؤمن بأن توقيع المستندات ينبغي أن يكون سلسًا وأنيقًا. منصتنا مصممة بعناية فائقة مع الاهتمام بكل تفصيلة من تجربة المستخدم.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Brain,
      title: 'أتمتة ذكية لسير العمل',
      description:
        'تتضمن قوالب مستنداتنا قواعد ومنطقًا ذكيًا مدمجًا يعمل على تحسين سير عمل عقودك ويوفّر الوقت والمال لمؤسستك.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Share2,
      title: 'مشاركة مستندات سهلة وآمنة',
      description:
        'أنشئ روابط مخصّصة وآمنة بسرعة وشارك مستنداتك فورًا مع العملاء أو الشركاء أو أي شخص يحتاج إليها.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Lock,
      title: 'تشفير وخصوصية بمستوى البنوك',
      description:
        'مستنداتك محمية بتشفير بمستوى عسكري. نضع خصوصيتك في المقام الأول عبر بنية معرفة صفرية وتخزين آمن.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Globe,
      title: 'امتثال وأمان عالميان',
      description:
        'كن مطمئنًا إلى أن المستندات التي توقّعها تتوافق مع معايير الامتثال الدولية والإقليمية الرئيسية، بما يضمن الصلاحية القانونية والأمان.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: FileText,
      title: 'إدارة مركزية للمستندات',
      description:
        'تتبّع كل مستند ونسخة وسجل توقيع في مكان واحد باستخدام أدوات بحث وتنظيم فعّالة.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
  ];

  return (
    <section
      id="features"
      className="relative py-12 md:py-20"
    >
      {/* Background gradient effect */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(140,69,255,0.03),transparent_50%)]"></div>

      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Header - SEO Optimized with H1/H2 and descriptive text */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
            لماذا تُعدّ{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Space Sign
            </span>{' '}
            مستقبل التوقيع الإلكتروني؟
          </h2>
          <p className="text-lg text-gray-600 sm:text-xl">
            اكتشف الميزات القوية التي تجعل Space Sign أكثر منصات التوقيع الإلكتروني مرونة وأمانًا وسرعةً للشركات الحديثة.
          </p>
        </div>

        {/* Features Grid - 4 columns on large screens */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl border p-6 shadow-sm ${feature.borderColor} bg-gradient-to-br ${feature.gradient} ${feature.hoverBg} transform transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg`}
              >
                {/* Decorative gradient orb */}
                <div className="absolute -end-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-200/20 to-blue-200/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"></div>

                <div className="relative">
                  <div
                    className={`${feature.iconColor} mb-4 transform transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-8 w-8" strokeWidth={2} />
                  </div>

                  <h3 className="mb-3 text-xl font-semibold text-gray-900">{feature.title}</h3>

                  <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
