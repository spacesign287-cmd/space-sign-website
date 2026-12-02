export type HelpAccent = 'purple' | 'blue' | 'emerald' | 'amber';

export const accentStyles: Record<
  HelpAccent,
  {
    iconWrap: string;
    label: string;
    hoverBorder: string;
    hoverText: string;
    gradient: string;
    softBg: string;
  }
> = {
  purple: {
    iconWrap: 'bg-purple-100 text-purple-700',
    label: 'text-purple-600',
    hoverBorder: 'hover:border-purple-300',
    hoverText: 'group-hover:text-purple-700',
    gradient: 'from-purple-600 to-indigo-600',
    softBg: 'bg-purple-50',
  },
  blue: {
    iconWrap: 'bg-blue-100 text-blue-700',
    label: 'text-blue-600',
    hoverBorder: 'hover:border-blue-300',
    hoverText: 'group-hover:text-blue-700',
    gradient: 'from-blue-600 to-cyan-600',
    softBg: 'bg-blue-50',
  },
  emerald: {
    iconWrap: 'bg-emerald-100 text-emerald-700',
    label: 'text-emerald-600',
    hoverBorder: 'hover:border-emerald-300',
    hoverText: 'group-hover:text-emerald-700',
    gradient: 'from-emerald-500 to-teal-600',
    softBg: 'bg-emerald-50',
  },
  amber: {
    iconWrap: 'bg-amber-100 text-amber-700',
    label: 'text-amber-600',
    hoverBorder: 'hover:border-amber-300',
    hoverText: 'group-hover:text-amber-700',
    gradient: 'from-amber-500 to-orange-600',
    softBg: 'bg-amber-50',
  },
};

export function asAccent(value: string): HelpAccent {
  if (value === 'blue' || value === 'emerald' || value === 'amber') return value;
  return 'purple';
}
