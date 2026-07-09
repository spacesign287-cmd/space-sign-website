import Legal from '@/components/chinese/Legal';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/legal',
        languages: {
            'en': 'https://space-sign.ai/industries/legal',
            'de': 'https://space-sign.ai/de/industries/legal',
            'ja': 'https://space-sign.ai/ja-jp/industries/legal',
            'zh': 'https://space-sign.ai/chinese/industries/legal',
            'x-default': 'https://space-sign.ai/industries/legal',
        },
    },
  title: 'SPACESIGN: 使用 AI 改变法律工作流程 | SpaceSign',
  description: 'SPACESIGN 数字化法律文件、加快案件准备并确保法律工作流程的合规性——从起草到诉讼。',
};

export default function LegalPage() {
  return <Legal />;
}
