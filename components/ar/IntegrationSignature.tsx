import {
  Bell,
  FolderOpen,
  GitBranch,
  Keyboard,
  Pen,
  Scale,
  TrendingUp,
  Upload,
  Users,
} from 'lucide-react';

export default function ArabicIntegrationSignature() {
  const cardGradient = 'from-indigo-50/80 to-purple-50/60';
  const cardBorder = 'border-purple-200/60';
  const iconAccent = 'text-purple-600';

  const integrations = [
    {
      icon: FolderOpen,
      title: 'إدارة المستندات',
      description:
        'احفظ العقود الإلكترونية النهائية تلقائيًا في نظام إدارة المستندات الحالي لديك.',
      iconColor: iconAccent,
    },
    {
      icon: TrendingUp,
      title: 'تحديثات المشاريع والحالات',
      description:
        'حدّث الجداول الزمنية للمشاريع تلقائيًا وأطلق المعالم وتتبّع معدلات إنجاز العقود.',
      iconColor: iconAccent,
    },
    {
      icon: GitBranch,
      title: 'سير عمل موافقات مخصّص',
      description:
        'أطلق عمليات موافقة متسلسلة أو متوازية في لحظة توقيع المستند.',
      iconColor: iconAccent,
    },
    {
      icon: Users,
      title: 'مزامنة CRM والمحاسبة',
      description:
        'زامن الاتفاقيات الموقّعة مباشرةً مع نظام CRM وأنظمة الشؤون المالية والمحاسبة لديك (مثل Salesforce وQuickBooks).',
      iconColor: iconAccent,
    },
    {
      icon: Scale,
      title: 'تتبّع تدقيق شامل',
      description:
        'أنشئ سجلات تتبّع تدقيق غير قابلة للتغيير ومتوافقة مع اللوائح لكل مستند وعملية توقيع.',
      iconColor: iconAccent,
    },
    {
      icon: Bell,
      title: 'إشعارات أصحاب المصلحة',
      description:
        'يتلقى الأطراف المعنية إشعارات فورية عند إرسال المستند أو عرضه أو إكماله.',
      iconColor: iconAccent,
    },
  ];

  const signatureMethods = [
    {
      icon: Keyboard,
      title: 'التوقيع المكتوب (المُنسَّق)',
      features: [
        'اختر من بين خطوط توقيع احترافية ومُعتمدة',
        'خصّص النمط والحجم واللون ليتوافق مع علامتك التجارية',
        'أقصى درجات الاتساق والوضوح',
      ],
    },
    {
      icon: Pen,
      title: 'التوقيع المرسوم يدويًا (الديناميكي)',
      features: [
        'ارسم باستخدام الماوس أو لوحة اللمس أو شاشة اللمس',
        'التقط بيانات حيوية فريدة من حركة يدك',
        'احصل على توقيع يدوي طبيعي ومخصّص',
      ],
    },
    {
      icon: Upload,
      title: 'تحميل التوقيع (الحالي)',
      features: [
        'امسح توقيعك بالحبر التقليدي ضوئيًا',
        'حمّل ملف صورة (PNG أو JPG)',
        'استخدم هوية توقيعك القائمة على الفور',
      ],
    },
  ];

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Automatic Integration Section */}
        <div className="mb-20">
          <div className="mx-auto mb-12 max-w-5xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
              اربط كل شيء:{' '}
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                تكاملات التوقيع الإلكتروني التلقائية
              </span>
            </h2>
            <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
              لا تقتصر Space Sign على إدارة التوقيعات فحسب؛ بل تُؤتمت سير عملك بالكامل، وتربط إنجاز المستندات مباشرةً بعملياتك التجارية — من الشؤون المالية إلى إدارة المشاريع.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {integrations.map((integration, index) => {
              const Icon = integration.icon;
              return (
                <div
                  key={index}
                  className={`group relative overflow-hidden rounded-xl bg-gradient-to-br p-6 ${cardGradient} border ${cardBorder} transition-all duration-300 hover:-translate-y-1 hover:border-purple-300/80 hover:shadow-lg`}
                >
                  {/* Decorative gradient orb */}
                  <div className="absolute -end-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-100/40 to-indigo-100/30 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"></div>

                  <div className="relative">
                    <div
                      className={`${integration.iconColor} mb-4 transform transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-8 w-8" strokeWidth={2} />
                    </div>

                    <h3 className="mb-2 text-lg font-semibold text-gray-900">
                      {integration.title}
                    </h3>

                    <p className="text-sm text-gray-600">{integration.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Digital Signature Section */}
        <div>
          <div className="mx-auto mb-8 max-w-5xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
              توقيعك، وقرارك
            </h2>
            <h3 className="mb-6 text-xl font-semibold text-purple-600 sm:text-2xl">
              أنشئ هوية رقمية فريدة ومتوافقة مع اللوائح في ثوانٍ.
            </h3>
            <p className="mx-auto max-w-3xl text-base text-gray-600 sm:text-lg">
              توفّر Space Sign ثلاث طرق سلسة لإنشاء نسخة إلكترونية من توقيعك تبدو احترافية وفريدة.
            </p>
          </div>

          {/* Signature Methods */}
          <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {signatureMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <div key={index} className="group relative">
                  {/* Arrow connector for desktop */}
                  {index < signatureMethods.length - 1 && (
                    <div className="absolute -end-4 top-1/2 z-10 hidden -translate-y-1/2 translate-x-full transform md:block">
                      <div className="h-0.5 w-8 bg-gradient-to-r from-purple-400 to-indigo-500"></div>
                      <div className="absolute end-0 top-1/2 h-0 w-0 -translate-y-1/2 translate-x-1 transform border-b-4 border-s-4 border-t-4 border-b-transparent border-s-indigo-500 border-t-transparent"></div>
                    </div>
                  )}

                  <div
                    className={`h-full rounded-xl border ${cardBorder} bg-gradient-to-br p-8 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300/80 hover:shadow-lg ${cardGradient}`}
                  >
                    <div className="mb-4 flex flex-col items-center text-center">
                      <div className="mb-3 rounded-lg bg-purple-100 p-3 transition-colors duration-300 group-hover:bg-purple-200">
                        <Icon className="h-8 w-8 text-purple-600" strokeWidth={2} />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900">{method.title}</h4>
                    </div>

                    <ul className="space-y-3 text-start">
                      {method.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-600">
                          <span className="me-2 mt-1 text-purple-600">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Info Box */}
          <div className="mx-auto max-w-3xl rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-indigo-50/80 p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="mt-1 shrink-0">
                <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-purple-600">
                  <div className="h-2 w-2 rounded-full bg-purple-600"></div>
                </div>
              </div>
              <div>
                <p className="text-sm leading-relaxed text-gray-700">
                  أيًّا كانت الطريقة التي تختارها، فإن توقيعك الإلكتروني في Space Sign
                  <span className="font-semibold text-purple-700">
                    {' '}
                    ملزم قانونيًا وآمن
                  </span>
                  . يلبّي القوانين العالمية الرئيسية للتوقيع الإلكتروني، مثل قانون ESIGN وUETA وeIDAS، ليمنحك الثقة بأن توقيعك صالح وقابل للتنفيذ.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
