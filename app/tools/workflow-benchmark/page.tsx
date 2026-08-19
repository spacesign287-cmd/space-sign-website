import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import DocumentWorkflowBenchmark from '@/components/DocumentWorkflowBenchmark';

export const metadata: Metadata = {
  title: 'Document Workflow Benchmark Tool | SpaceSign',
  description:
    'Assess your document workflow efficiency. Answer 10 questions about team size, volume, tools, and turnaround time to get a personalized score, industry benchmark comparison, maturity rating, and prioritized improvement recommendations.',
  keywords: [
    'document workflow benchmark',
    'workflow efficiency assessment',
    'document process maturity',
    'team productivity benchmark',
    'e-signature workflow optimization',
    'document automation assessment',
  ],
  alternates: {
    canonical: 'https://space-sign.ai/tools/workflow-benchmark',
  },
};

export default function WorkflowBenchmarkPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <DocumentWorkflowBenchmark />
      </main>
    </EnglishWrapper>
  );
}
