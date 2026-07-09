import OilandGas from '@/components/chinese/OilandGas';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/oil-and-gas',
        languages: {
            'en': 'https://space-sign.ai/industries/oil-and-gas',
            'de': 'https://space-sign.ai/de/industries/oil-and-gas',
            'ja': 'https://space-sign.ai/ja-jp/industries/oil-and-gas',
            'zh': 'https://space-sign.ai/chinese/industries/oil-and-gas',
            'x-default': 'https://space-sign.ai/industries/oil-and-gas',
        },
    },
  title: 'AI 驱动的合同石油和天然气 | SpaceSign',
  description: 'SPACESIGN 自动化石油和天然气协议——从上游钻探到下游运输——使用 AI 驱动的文档、合规和工作流程。',
};

export default function OilandGasPage() {
  return <OilandGas />;
}
