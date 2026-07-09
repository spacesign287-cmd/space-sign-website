import type { Metadata } from 'next';
import IndustriesList from '@/components/IndustriesList';

// SEO 元数据
export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/industries',
        languages: {
            'en': 'https://space-sign.ai/industries',
            'de': 'https://space-sign.ai/de/industries',
            'ja': 'https://space-sign.ai/ja-jp/industries',
            'zh': 'https://space-sign.ai/chinese/industries',
            'x-default': 'https://space-sign.ai/industries',
        },
    },
  title: '我们服务的行业',
  description:
    '探索Space Sign如何为每个行业提供定制的电子签名解决方案，从医疗保健到房地产。',
  };

const industriesItems = [
  {
    name: '会计与税务',
    href: '/chinese/industries/accounting-and-tax',
    slug: 'accounting-and-tax',
    description: '节省时间并支持您的合规需求。',
  },
  {
    name: '建筑业',
    href: '/chinese/industries/construction',
    slug: 'construction',
    description: '构建数字化协议工作流程。',
  },
  {
    name: '教育',
    href: '/chinese/industries/education',
    slug: 'education',
    description: '加速学生和员工的文书工作。',
  },
  {
    name: '政府',
    href: '/chinese/industries/government',
    slug: 'government',
    description: '重新构想政府体验。',
  },
  {
    name: '医疗保健',
    href: '/chinese/industries/healthcare',
    slug: 'healthcare',
    description: '在整个护理过程中提供无缝的患者体验。',
  },
  {
    name: 'IT/运营',
    href: '/chinese/industries/it-operations',
    slug: 'it-operations',
    description: '通过投资技术来让您的公司适应未来。',
  },
  {
    name: '法律',
    href: '/chinese/industries/legal',
    slug: 'legal',
    description: '通过无缝数字协议为您的组织赋能。',
  },
  {
    name: '生命科学',
    href: '/chinese/industries/life-sciences',
    slug: 'life-sciences',
    description: '在满足合规义务的同时更高效地运营。',
  },
  {
    name: '非营利组织',
    href: '/chinese/industries/nonprofit',
    slug: 'nonprofit',
    description: '通过自动化流程加速影响力。',
  },
  {
    name: '房地产',
    href: '/chinese/industries/real-estate',
    slug: 'real-estate',
    description: '在一个地方管理您所有的房地产交易。',
  },
  {
    name: '运输',
    href: '/chinese/industries/transportation',
    slug: 'transportation',
    description: '简化物流和运营。',
  },
  {
    name: '基础设施',
    href: '/chinese/industries/infrastructure',
    slug: 'infrastructure',
    description: '高效构建和管理基础设施项目。',
  },
  {
    name: '国防',
    href: '/chinese/industries/defense',
    slug: 'defense',
    description: '安全简化国防运营。',
  },
  {
    name: '海运',
    href: '/chinese/industries/marine',
    slug: 'marine',
    description: '通过数字解决方案导航海事运营。',
  },
  {
    name: '石油和天然气',
    href: '/chinese/industries/oil-and-gas',
    slug: 'oil-and-gas',
    description: '优化能源行业运营。',
  },
  {
    name: '酒店业',
    href: '/chinese/industries/hospitality',
    slug: 'hospitality',
    description: '通过无缝工作流程增强客户体验。',
  },
  {
    name: '保险',
    href: '/chinese/industries/insurance',
    slug: 'insurance',
    description: '通过数字协议转型保险业。',
  },
  {
    name: '采购',
    href: '/chinese/industries/procurement',
    slug: 'procurement',
    description: '转型从源到付流程。',
  },
];

export default function ChineseIndustriesPage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 pt-24 pb-12 md:pt-32 md:pb-20">
        {/* 标题 */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2">
            <svg className="h-4 w-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span className="text-sm font-semibold text-purple-600">行业解决方案</span>
          </div>
          <h1 className="mb-4 text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              每个行业
            </span>
            的解决方案
          </h1>
          <p className="text-lg text-gray-600">
            Space Sign专为满足您所在行业的独特挑战和合规需求而构建。了解我们如何帮助您简化协议。
          </p>
        </div>

        {/* 传递简单的数据属性 */}
        <IndustriesList industries={industriesItems} />
      </div>
    </main>
  );
}
