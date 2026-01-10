import { Brain, Cloud, FileText, Globe, Lock, Share2, Sparkles, Zap } from 'lucide-react';

export default function ChineseFeatures() {
  const features = [
    {
      icon: Zap,
      title: '闪电般快速的电子签名',
      description:
        '即时发送或接收电子合同，速度无与伦比，处理可靠，几乎零延迟，值得信赖。',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Cloud,
      title: '灵活的部署选项',
      description:
        '选择您的设置方式以获得完全控制。从我们的开源仓库自托管，或利用我们完全托管的云解决方案。',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Sparkles,
      title: '美观直观的设计',
      description:
        '我们相信签署文档应该无缝且优雅。我们的平台设计精美，关注每一个用户体验细节。',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Brain,
      title: '智能工作流自动化',
      description:
        '我们的文档模板内置智能规则和逻辑，可优化您的合同工作流程，为您的企业节省时间和金钱。',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Share2,
      title: '轻松安全的文档共享',
      description:
        '快速生成个性化、安全的链接，即时与客户、合作伙伴或任何需要的人分享您的文档。',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Lock,
      title: '银行级加密与隐私',
      description:
        '您的文档受到军事级加密保护。我们通过零知识架构和安全存储优先保护您的隐私。',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Globe,
      title: '全球合规与安全',
      description:
        '放心，您签署的文档符合关键的国际和地区合规标准，确保法律效力和安全性。',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: FileText,
      title: '集中式文档管理',
      description:
        '使用强大的搜索和组织工具，在一个地方跟踪每个文档、版本和签名历史记录。',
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
            为什么{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Space Sign
            </span>{' '}
            是电子签名的未来？
          </h2>
          <p className="text-lg text-gray-600 sm:text-xl">
            发现使 Space Sign 成为现代企业最灵活、最安全、最快速的电子签名平台的强大功能。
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
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-200/20 to-blue-200/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"></div>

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
