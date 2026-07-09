import type { Metadata } from 'next';
import AIDocumentIntelligence from '@/components/chinese/AIDocumentIntelligence';

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/products/ai-document-intelligence',
        languages: {
            'en': 'https://space-sign.ai/products/ai-document-intelligence',
            'de': 'https://space-sign.ai/de/products/ai-document-intelligence',
            'ja': 'https://space-sign.ai/ja-jp/products/ai-document-intelligence',
            'zh': 'https://space-sign.ai/chinese/products/ai-document-intelligence',
            'x-default': 'https://space-sign.ai/products/ai-document-intelligence',
        },
    },
  title: 'AI文档智能 | SpaceSign由PACE AI驱动',
  description: '上传任何文档，让PACE AI提取元数据、分析条款、与您的合同对话，并以95%+的准确率比较版本。即时查看文档差异、义务和风险。',
  keywords: 'ai文档分析, 文档对话, 元数据提取, ai文档比较, 合同智能, 文档ai, pace ai, 条款提取, 文档洞察',
  };

export default function ChineseAIDocumentIntelligencePage() {
  return <AIDocumentIntelligence />;
}
