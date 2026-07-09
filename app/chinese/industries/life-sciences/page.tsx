import LifeScience from '@/components/chinese/LifeScience';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/life-sciences',
        languages: {
            'en': 'https://space-sign.ai/industries/life-sciences',
            'de': 'https://space-sign.ai/de/industries/life-sciences',
            'ja': 'https://space-sign.ai/ja-jp/industries/life-sciences',
            'zh': 'https://space-sign.ai/chinese/industries/life-sciences',
            'x-default': 'https://space-sign.ai/industries/life-sciences',
        },
    },
  title: '智能协议生命科学 | SpaceSign',
  description: 'SPACESIGN 数字化研究协议、加快临床试验并确保生命科学工作流程的合规性——从研发到商业化。',
};

export default function LifeSciencePage() {
  return <LifeScience />;
}
