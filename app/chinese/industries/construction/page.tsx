import Construction from '@/components/chinese/ConstructionSection';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/construction',
        languages: {
            'en': 'https://space-sign.ai/industries/construction',
            'de': 'https://space-sign.ai/de/industries/construction',
            'ja': 'https://space-sign.ai/ja-jp/industries/construction',
            'zh': 'https://space-sign.ai/chinese/industries/construction',
            'x-default': 'https://space-sign.ai/industries/construction',
        },
    },
  title: 'AI 协议平台建筑行业 | SpaceSign',
  description: 'SPACESIGN 数字化合同、加快审批并确保建筑、工程和施工工作流程的合规性——从投标到项目收尾。',
};

export default function ConstructionPage() {
  return <Construction />;
}
