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

export default function ChineseIntegrationSignature() {
  const cardGradient = 'from-indigo-50/80 to-purple-50/60';
  const cardBorder = 'border-purple-200/60';
  const iconAccent = 'text-purple-600';

  const integrations = [
    {
      icon: FolderOpen,
      title: '文档管理',
      description:
        '自动将最终确定的电子合同保存到您现有的文档管理系统。',
      iconColor: iconAccent,
    },
    {
      icon: TrendingUp,
      title: '项目和状态更新',
      description:
        '自动更新项目时间线、触发里程碑并跟踪合同完成率。',
      iconColor: iconAccent,
    },
    {
      icon: GitBranch,
      title: '自定义审批工作流程',
      description:
        '在文档签署的那一刻触发顺序或并行审批流程。',
      iconColor: iconAccent,
    },
    {
      icon: Users,
      title: 'CRM 和会计同步',
      description:
        '将已签署的协议直接同步到您的 CRM 和财务/会计系统（如 Salesforce、QuickBooks）。',
      iconColor: iconAccent,
    },
    {
      icon: Scale,
      title: '全面的审计追踪',
      description:
        '为每个文档和签名操作创建不可更改的、符合法律规定的审计追踪记录。',
      iconColor: iconAccent,
    },
    {
      icon: Bell,
      title: '利益相关者通知',
      description:
        '当文档被发送、查看或完成时，相关方会立即收到实时通知。',
      iconColor: iconAccent,
    },
  ];

  const signatureMethods = [
    {
      icon: Keyboard,
      title: '输入签名（样式化）',
      features: [
        '从专业、经过验证的签名字体中选择',
        '自定义样式、大小和颜色以符合品牌',
        '最大程度保持一致性和可读性',
      ],
    },
    {
      icon: Pen,
      title: '手绘签名（动态）',
      features: [
        '使用鼠标、触控板或触摸屏输入',
        '捕获您手部动作的独特生物特征数据',
        '提供自然、个性化的手写签名',
      ],
    },
    {
      icon: Upload,
      title: '上传签名（现有）',
      features: [
        '扫描您的传统墨水签名',
        '上传图像文件（PNG、JPG）',
        '立即使用您已建立的签名身份',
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
              连接一切：{' '}
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                自动电子签名集成
              </span>
            </h2>
            <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
              Space Sign 不仅管理签名；它还自动化您的整个工作流程，将文档完成直接连接到您的业务流程——从财务到项目管理。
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
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-100/40 to-indigo-100/30 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"></div>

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
              您的签名，您做主
            </h2>
            <h3 className="mb-6 text-xl font-semibold text-purple-600 sm:text-2xl">
              在几秒钟内创建独特的、符合法律规定的数字身份。
            </h3>
            <p className="mx-auto max-w-3xl text-base text-gray-600 sm:text-lg">
              Space Sign 提供三种无缝方法来生成您签名的电子版本，看起来专业且独一无二。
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
                    <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 translate-x-full transform md:block">
                      <div className="h-0.5 w-8 bg-gradient-to-r from-purple-400 to-indigo-500"></div>
                      <div className="absolute right-0 top-1/2 h-0 w-0 -translate-y-1/2 translate-x-1 transform border-b-4 border-l-4 border-t-4 border-b-transparent border-l-indigo-500 border-t-transparent"></div>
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

                    <ul className="space-y-3 text-left">
                      {method.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-600">
                          <span className="mr-2 mt-1 text-purple-600">•</span>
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
                  无论您选择哪种方法，您的 Space Sign 电子签名都是
                  <span className="font-semibold text-purple-700">
                    {' '}
                    具有法律约束力且安全
                  </span>
                  。满足主要的全球电子签名法律，如 ESIGN 法案、UETA 和 eIDAS，给您信心确保您的签名有效且可执行。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
