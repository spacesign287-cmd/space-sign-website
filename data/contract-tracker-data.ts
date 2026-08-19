export interface Contract {
  id: string;
  name: string;
  counterparty: string;
  type: ContractType;
  status: ContractStatus;
  startDate: string;
  endDate: string;
  value: number;
  autoRenew: boolean;
  renewalTerm: number;
  renewalTermUnit: 'months' | 'years';
  noticePeriod: number;
  noticePeriodUnit: 'days' | 'months';
  owner: string;
  department: string;
  notes: string;
}

export type ContractType =
  | 'Software License'
  | 'Service Agreement'
  | 'Non-Disclosure'
  | 'Employment'
  | 'Lease'
  | 'Vendor'
  | 'Partnership'
  | 'Insurance'
  | 'Consulting'
  | 'Other';

export type ContractStatus = 'active' | 'pending-renewal' | 'expired' | 'terminated';

export interface ReminderSuggestion {
  id: string;
  contractId: string;
  daysBefore: number;
  type: 'renewal' | 'notice' | 'review' | 'expir';
  message: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
}

export interface RenewalBottleneck {
  id: string;
  contractId: string;
  type: 'approval-delay' | 'legal-review' | 'budget-allocation' | 'stakeholder-alignment' | 'vendor-delay';
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  suggestedAction: string;
}

export const contractTypes: ContractType[] = [
  'Software License',
  'Service Agreement',
  'Non-Disclosure',
  'Employment',
  'Lease',
  'Vendor',
  'Partnership',
  'Insurance',
  'Consulting',
  'Other',
];

export const contractTypeColors: Record<ContractType, { bg: string; text: string; border: string }> = {
  'Software License': { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200' },
  'Service Agreement': { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200' },
  'Non-Disclosure': { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200' },
  'Employment': { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' },
  Lease: { bg: 'bg-rose-100', text: 'text-rose-700', border: 'border-rose-200' },
  Vendor: { bg: 'bg-indigo-100', text: 'text-indigo-700', border: 'border-indigo-200' },
  Partnership: { bg: 'bg-teal-100', text: 'text-teal-700', border: 'border-teal-200' },
  Insurance: { bg: 'bg-cyan-100', text: 'text-cyan-700', border: 'border-cyan-200' },
  Consulting: { bg: 'bg-violet-100', text: 'text-violet-700', border: 'border-violet-200' },
  Other: { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-200' },
};

export const statusConfig: Record<ContractStatus, { color: string; bg: string; label: string }> = {
  active: { color: 'text-green-700', bg: 'bg-green-100', label: 'Active' },
  'pending-renewal': { color: 'text-amber-700', bg: 'bg-amber-100', label: 'Pending Renewal' },
  expired: { color: 'text-red-700', bg: 'bg-red-100', label: 'Expired' },
  terminated: { color: 'text-gray-700', bg: 'bg-gray-100', label: 'Terminated' },
};

export const riskLevels = {
  critical: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', label: 'Critical', gradient: 'from-red-500 to-red-600' },
  high: { color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', label: 'High', gradient: 'from-orange-500 to-orange-600' },
  medium: { color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', label: 'Medium', gradient: 'from-amber-500 to-amber-600' },
  low: { color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', label: 'Low', gradient: 'from-green-500 to-green-600' },
};

export const departments = ['Legal', 'Finance', 'Operations', 'HR', 'IT', 'Sales', 'Marketing', 'Procurement'];

export const sampleContracts: Contract[] = [
  {
    id: 'c1',
    name: 'Microsoft 365 Enterprise',
    counterparty: 'Microsoft Corporation',
    type: 'Software License',
    status: 'active',
    startDate: '2025-01-01',
    endDate: '2026-12-31',
    value: 48000,
    autoRenew: true,
    renewalTerm: 12,
    renewalTermUnit: 'months',
    noticePeriod: 30,
    noticePeriodUnit: 'days',
    owner: 'Sarah Chen',
    department: 'IT',
    notes: 'Includes Teams, SharePoint, and Exchange Online for 200 users.',
  },
  {
    id: 'c2',
    name: 'AWS Cloud Infrastructure',
    counterparty: 'Amazon Web Services',
    type: 'Service Agreement',
    status: 'pending-renewal',
    startDate: '2025-03-01',
    endDate: '2026-02-28',
    value: 125000,
    autoRenew: false,
    renewalTerm: 24,
    renewalTermUnit: 'months',
    noticePeriod: 60,
    noticePeriodUnit: 'days',
    owner: 'James Rodriguez',
    department: 'IT',
    notes: 'Reserved instances for production workloads. Price lock expires with contract.',
  },
  {
    id: 'c3',
    name: 'Office Lease - HQ',
    counterparty: 'Meridian Properties LLC',
    type: 'Lease',
    status: 'active',
    startDate: '2023-06-01',
    endDate: '2026-05-31',
    value: 540000,
    autoRenew: false,
    renewalTerm: 36,
    renewalTermUnit: 'months',
    noticePeriod: 90,
    noticePeriodUnit: 'days',
    owner: 'Emily Watson',
    department: 'Operations',
    notes: '15,000 sq ft Class A office space. Escalation clause: 3% annually.',
  },
  {
    id: 'c4',
    name: 'Annual Cyber Insurance',
    counterparty: 'Hartford Financial',
    type: 'Insurance',
    status: 'active',
    startDate: '2025-07-01',
    endDate: '2026-06-30',
    value: 32000,
    autoRenew: true,
    renewalTerm: 12,
    renewalTermUnit: 'months',
    noticePeriod: 45,
    noticePeriodUnit: 'days',
    owner: 'David Park',
    department: 'Finance',
    notes: '$5M coverage limit. Cyber liability and data breach response.',
  },
  {
    id: 'c5',
    name: 'NDA - TechVentures Inc.',
    counterparty: 'TechVentures Inc.',
    type: 'Non-Disclosure',
    status: 'expired',
    startDate: '2024-01-15',
    endDate: '2025-01-14',
    value: 0,
    autoRenew: false,
    renewalTerm: 12,
    renewalTermUnit: 'months',
    noticePeriod: 0,
    noticePeriodUnit: 'days',
    owner: 'Sarah Chen',
    department: 'Legal',
    notes: 'Mutual NDA for joint product development discussions.',
  },
  {
    id: 'c6',
    name: 'Salesforce CRM Platform',
    counterparty: 'Salesforce.com Inc.',
    type: 'Software License',
    status: 'active',
    startDate: '2025-04-01',
    endDate: '2026-03-31',
    value: 84000,
    autoRenew: true,
    renewalTerm: 12,
    renewalTermUnit: 'months',
    noticePeriod: 30,
    noticePeriodUnit: 'days',
    owner: 'Lisa Thompson',
    department: 'Sales',
    notes: 'Enterprise Edition with 150 seats. Includes Einstein AI add-on.',
  },
  {
    id: 'c7',
    name: 'Strategic Partnership Agreement',
    counterparty: 'GlobalNet Solutions',
    type: 'Partnership',
    status: 'active',
    startDate: '2024-09-01',
    endDate: '2026-08-31',
    value: 200000,
    autoRenew: false,
    renewalTerm: 24,
    renewalTermUnit: 'months',
    noticePeriod: 90,
    noticePeriodUnit: 'days',
    owner: 'Michael Brown',
    department: 'Operations',
    notes: 'Revenue sharing model. Quarterly business reviews required.',
  },
  {
    id: 'c8',
    name: 'HR Consulting Services',
    counterparty: 'TalentBridge Advisory',
    type: 'Consulting',
    status: 'pending-renewal',
    startDate: '2025-02-01',
    endDate: '2026-01-31',
    value: 75000,
    autoRenew: false,
    renewalTerm: 12,
    renewalTermUnit: 'months',
    noticePeriod: 30,
    noticePeriodUnit: 'days',
    owner: 'Rachel Kim',
    department: 'HR',
    notes: 'Executive recruitment and organizational development support.',
  },
  {
    id: 'c9',
    name: 'Data Processing Agreement',
    counterparty: 'CloudAnalytics Corp.',
    type: 'Service Agreement',
    status: 'active',
    startDate: '2025-05-15',
    endDate: '2026-05-14',
    value: 45000,
    autoRenew: true,
    renewalTerm: 12,
    renewalTermUnit: 'months',
    noticePeriod: 60,
    noticePeriodUnit: 'days',
    owner: 'David Park',
    department: 'Legal',
    notes: 'GDPR-compliant DPA for customer analytics processing.',
  },
  {
    id: 'c10',
    name: 'Fleet Vehicle Lease',
    counterparty: 'AutoFleet Management',
    type: 'Lease',
    status: 'active',
    startDate: '2024-10-01',
    endDate: '2026-09-30',
    value: 96000,
    autoRenew: false,
    renewalTerm: 36,
    renewalTermUnit: 'months',
    noticePeriod: 60,
    noticePeriodUnit: 'days',
    owner: 'Tom Harris',
    department: 'Operations',
    notes: '12 delivery vehicles. Maintenance included in lease terms.',
  },
];

export function getDaysUntilExpiration(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diff = end.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getContractRisk(endDate: string): 'critical' | 'high' | 'medium' | 'low' {
  const days = getDaysUntilExpiration(endDate);
  if (days <= 0) return 'critical';
  if (days <= 30) return 'critical';
  if (days <= 60) return 'high';
  if (days <= 90) return 'medium';
  return 'low';
}

export function generateReminders(contract: Contract): ReminderSuggestion[] {
  const reminders: ReminderSuggestion[] = [];
  const daysUntil = getDaysUntilExpiration(contract.endDate);

  if (contract.autoRenew) {
    if (contract.noticePeriodUnit === 'days' && daysUntil <= contract.noticePeriod + 30 && daysUntil > contract.noticePeriod) {
      reminders.push({
        id: `r-${contract.id}-opt`,
        contractId: contract.id,
        daysBefore: contract.noticePeriod,
        type: 'notice',
        message: `Opt-out window approaching. You have ${daysUntil - contract.noticePeriod} days to notify ${contract.counterparty} if you do not wish to auto-renew.`,
        priority: daysUntil <= contract.noticePeriod + 7 ? 'critical' : 'high',
      });
    }
  } else {
    if (daysUntil <= 90 && daysUntil > 60) {
      reminders.push({
        id: `r-${contract.id}-90`,
        contractId: contract.id,
        daysBefore: 90,
        type: 'renewal',
        message: `Begin renewal discussions with ${contract.counterparty}. Initiate internal budget and stakeholder alignment.`,
        priority: 'medium',
      });
    }
    if (daysUntil <= 60 && daysUntil > 30) {
      reminders.push({
        id: `r-${contract.id}-60`,
        contractId: contract.id,
        daysBefore: 60,
        type: 'review',
        message: `Finalize renewal terms and submit for legal review. Current value: $${contract.value.toLocaleString()}.`,
        priority: 'high',
      });
    }
    if (daysUntil <= 30 && daysUntil > 0) {
      reminders.push({
        id: `r-${contract.id}-30`,
        contractId: contract.id,
        daysBefore: 30,
        type: 'renewal',
        message: `Urgent: Contract expires in ${daysUntil} days. Execute renewed agreement or negotiate extension.`,
        priority: 'critical',
      });
    }
  }

  if (daysUntil <= 0) {
    reminders.push({
      id: `r-${contract.id}-exp`,
      contractId: contract.id,
      daysBefore: 0,
      type: 'expir',
      message: `Contract has expired. Immediate action required to avoid service disruption or legal exposure.`,
      priority: 'critical',
    });
  }

  return reminders;
}

export function identifyBottlenecks(contracts: Contract[]): RenewalBottleneck[] {
  const bottlenecks: RenewalBottleneck[] = [];
  const now = new Date();

  contracts.forEach((contract) => {
    if (contract.status === 'terminated') return;
    const daysUntil = getDaysUntilExpiration(contract.endDate);

    if (daysUntil <= 30 && daysUntil > 0 && !contract.autoRenew) {
      bottlenecks.push({
        id: `b-${contract.id}-tight`,
        contractId: contract.id,
        type: 'approval-delay',
        severity: 'critical',
        description: `${contract.name} expires in ${daysUntil} days but renewal has not been initiated. Risk of service disruption.`,
        suggestedAction: 'Escalate to department head immediately. Request expedited legal review.',
      });
    }

    if (daysUntil <= 60 && daysUntil > 30 && contract.value > 50000) {
      bottlenecks.push({
        id: `b-${contract.id}-budget`,
        contractId: contract.id,
        type: 'budget-allocation',
        severity: 'high',
        description: `High-value contract ($${contract.value.toLocaleString()}) requires budget approval before renewal deadline.`,
        suggestedAction: 'Submit budget request to CFO. Prepare cost-benefit analysis for renewal.',
      });
    }

    if (daysUntil <= 90 && daysUntil > 60 && contract.type === 'Service Agreement') {
      bottlenecks.push({
        id: `b-${contract.id}-legal`,
        contractId: contract.id,
        type: 'legal-review',
        severity: 'medium',
        description: `Service agreement terms may have changed. Legal review recommended before committing to renewal.`,
        suggestedAction: 'Request updated terms from counterparty. Schedule legal review meeting.',
      });
    }

    if (daysUntil <= 45 && daysUntil > 15 && contract.department !== 'Legal') {
      bottlenecks.push({
        id: `b-${contract.id}-stake`,
        contractId: contract.id,
        type: 'stakeholder-alignment',
        severity: 'medium',
        description: `Contract managed by ${contract.department} but cross-functional alignment may be needed for renewal.`,
        suggestedAction: 'Schedule alignment meeting with Legal, Finance, and relevant stakeholders.',
      });
    }

    if (contract.autoRenew && contract.noticePeriod > 0) {
      const optOutDeadline = daysUntil - contract.noticePeriod;
      if (optOutDeadline <= 7 && optOutDeadline > 0) {
        bottlenecks.push({
          id: `b-${contract.id}-optout`,
          contractId: contract.id,
          type: 'approval-delay',
          severity: 'high',
          description: `Auto-renewal opt-out deadline in ${optOutDeadline} days. Decision needed on whether to continue.`,
          suggestedAction: 'Conduct cost-benefit review. Gather stakeholder input before opt-out deadline.',
        });
      }
    }
  });

  return bottlenecks;
}

export function getMonthlyTimeline(contracts: Contract[]): { month: string; count: number; value: number; contracts: Contract[] }[] {
  const months: { month: string; count: number; value: number; contracts: Contract[] }[] = [];
  const now = new Date();

  for (let i = 0; i < 12; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const monthStr = date.toLocaleString('en-US', { month: 'short', year: 'numeric' });
    const monthContracts = contracts.filter((c) => {
      const end = new Date(c.endDate);
      return end.getMonth() === date.getMonth() && end.getFullYear() === date.getFullYear();
    });

    months.push({
      month: monthStr,
      count: monthContracts.length,
      value: monthContracts.reduce((sum, c) => sum + c.value, 0),
      contracts: monthContracts,
    });
  }

  return months;
}
