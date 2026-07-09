import Government from '@/components/chinese/government';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/government',
        languages: {
            'en': 'https://space-sign.ai/industries/government',
            'de': 'https://space-sign.ai/de/industries/government',
            'ja': 'https://space-sign.ai/ja-jp/industries/government',
            'zh': 'https://space-sign.ai/chinese/industries/government',
            'x-default': 'https://space-sign.ai/industries/government',
        },
    },
  title: '安全智能文档签署政府 | SpaceSign',
  description: '使用专为政府机构设计的 AI 驱动电子签名工作流程简化管理、确保合规性并提高透明度。',
};

export default function GovernmentPage() {
  return <Government />;
}
