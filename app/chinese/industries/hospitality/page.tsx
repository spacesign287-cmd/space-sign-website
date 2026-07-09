import Hospitality from '@/components/chinese/Hospitality';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/hospitality',
        languages: {
            'en': 'https://space-sign.ai/industries/hospitality',
            'de': 'https://space-sign.ai/de/industries/hospitality',
            'ja': 'https://space-sign.ai/ja-jp/industries/hospitality',
            'zh': 'https://space-sign.ai/chinese/industries/hospitality',
            'x-default': 'https://space-sign.ai/industries/hospitality',
        },
    },
  title: 'AI 电子签名和工作流程自动化酒店业 | SpaceSign',
  description: '使用 SpaceSign 的 AI 驱动文档管理平台数字化客人服务、自动化后台运营并确保所有部门的合规性。',
};

export default function HospitalityPage() {
  return <Hospitality />;
}
