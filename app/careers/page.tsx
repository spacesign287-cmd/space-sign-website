import Careers from "@/components/careers";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Careers | Space Sign',
    description: 'Join the Space Sign team and help shape the future of digital document solutions. Explore our current job openings and career opportunities.',
    alternates: {
        canonical: '/careers',
    },
};

export default function CareersPage() {
     return (
      <main className="min-h-screen grid-pattern-bg">
        <Careers />
      </main>
    );
}
