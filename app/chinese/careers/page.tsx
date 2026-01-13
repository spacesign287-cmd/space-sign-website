import type { Metadata } from 'next';
import Careers from '@/components/chinese/careers';

export const metadata: Metadata = {
  title: '招聘职位 | Space Sign - 加入我们的团队',
  description: '在Space Sign开始您的职业生涯。我们正在招聘安全专家、全栈工程师、数据工程师、DevOps工程师和产品设计师。探索开放职位并加入我们创新的团队。',
  keywords: '招聘, 职位空缺, 安全专家, MERN开发, Python开发, 数据工程师, DevOps, 产品设计师, 科技职位, space sign招聘',
  alternates: {
    canonical: '/chinese/careers',
  },
};

export default function ChineseCareersPage() {
  return <Careers />;
}
