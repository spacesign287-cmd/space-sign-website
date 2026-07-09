import Education from '@/components/chinese/Education';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/education',
        languages: {
            'en': 'https://space-sign.ai/industries/education',
            'de': 'https://space-sign.ai/de/industries/education',
            'ja': 'https://space-sign.ai/ja-jp/industries/education',
            'zh': 'https://space-sign.ai/chinese/industries/education',
            'x-default': 'https://space-sign.ai/industries/education',
        },
    },
  title: '智能文档签署教育 | SpaceSign',
  description: '简化工作流程、自动化审批并利用 AI 洞察减少文书工作，让您的员工专注于提供卓越的教育。',
};

export default function EducationPage() {
  return <Education />;
}
