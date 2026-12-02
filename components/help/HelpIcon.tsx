import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  Code2,
  Compass,
  FileText,
  GraduationCap,
  HelpCircle,
  LifeBuoy,
  ShieldCheck,
  Signature,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import type { HelpIconName } from '@/data/help-center';

const iconMap: Record<HelpIconName, LucideIcon> = {
  BookOpen,
  GraduationCap,
  Compass,
  Code2,
  HelpCircle,
  LifeBuoy,
  Wrench,
  ShieldCheck,
  FileText,
  Signature,
  Sparkles,
  Users,
};

export default function HelpIcon({
  name,
  className,
}: {
  name: HelpIconName;
  className?: string;
}) {
  const Icon = iconMap[name] ?? BookOpen;
  return <Icon className={className} aria-hidden="true" />;
}
