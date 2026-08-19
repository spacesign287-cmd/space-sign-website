export interface Industry {
  id: string;
  name: string;
  icon: string;
  description: string;
  frameworks: string[];
}

export interface Jurisdiction {
  id: string;
  name: string;
  code: string;
  flag: string;
}

export interface ComplianceFramework {
  id: string;
  name: string;
  fullName: string;
  description: string;
  jurisdictions: string[];
  categories: string[];
}

export interface ComplianceChecklistItem {
  id: string;
  category: string;
  requirement: string;
  description: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  framework: string;
}

export interface AuditTrailEntry {
  id: string;
  action: string;
  description: string;
  timestamp: string;
  status: 'Complete' | 'Pending' | 'In Progress';
}

export interface DocumentTemplate {
  id: string;
  title: string;
  type: 'Checklist' | 'Audit Trail' | 'Regulatory Adherence';
  description: string;
  frameworks: string[];
  industries: string[];
  sections: string[];
}

export const industries: Industry[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: '🏥',
    description: 'HIPAA, HITECH, and healthcare data protection compliance',
    frameworks: ['hipaa', 'hitech', 'hitrust'],
  },
  {
    id: 'finance',
    name: 'Finance & Banking',
    icon: '🏦',
    description: 'SOX, PCI-DSS, GLBA, and financial regulatory compliance',
    frameworks: ['sox', 'pci-dss', 'glba', 'basel-iii'],
  },
  {
    id: 'technology',
    name: 'Technology',
    icon: '💻',
    description: 'SOC 2, ISO 27001, and technology security compliance',
    frameworks: ['soc2', 'iso27001', 'fedramp'],
  },
  {
    id: 'legal',
    name: 'Legal',
    icon: '⚖️',
    description: 'Bar association rules, client confidentiality, and legal hold requirements',
    frameworks: ['aba-rules', 'gdpr'],
  },
  {
    id: 'government',
    name: 'Government',
    icon: '🏛️',
    description: 'Federal, state, and local government compliance requirements',
    frameworks: ['fedramp', 'fisma', 'itar'],
  },
  {
    id: 'education',
    name: 'Education',
    icon: '🎓',
    description: 'FERPA, COPPA, and student data protection compliance',
    frameworks: ['ferpa', 'coppa'],
  },
  {
    id: 'retail',
    name: 'Retail & E-Commerce',
    icon: '🛒',
    description: 'PCI-DSS, consumer protection, and data privacy compliance',
    frameworks: ['pci-dss', 'ccpa', 'gdpr'],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: '🏭',
    description: 'ISO 9001, OSHA, and supply chain compliance',
    frameworks: ['iso9001', 'osha'],
  },
  {
    id: 'energy',
    name: 'Energy & Utilities',
    icon: '⚡',
    description: 'NERC CIP, EPA, and energy sector regulatory compliance',
    frameworks: ['nerc-cip', 'epa'],
  },
  {
    id: 'insurance',
    name: 'Insurance',
    icon: '🛡️',
    description: 'State insurance regulations, NAIC, and actuarial compliance',
    frameworks: ['naic', 'state-insurance'],
  },
];

export const jurisdictions: Jurisdiction[] = [
  { id: 'us', name: 'United States', code: 'US', flag: '🇺🇸' },
  { id: 'uk', name: 'United Kingdom', code: 'UK', flag: '🇬🇧' },
  { id: 'eu', name: 'European Union', code: 'EU', flag: '🇪🇺' },
  { id: 'ca', name: 'Canada', code: 'CA', flag: '🇨🇦' },
  { id: 'au', name: 'Australia', code: 'AU', flag: '🇦🇺' },
  { id: 'sg', name: 'Singapore', code: 'SG', flag: '🇸🇬' },
  { id: 'jp', name: 'Japan', code: 'JP', flag: '🇯🇵' },
  { id: 'in', name: 'India', code: 'IN', flag: '🇮🇳' },
  { id: 'br', name: 'Brazil', code: 'BR', flag: '🇧🇷' },
  { id: 'ae', name: 'UAE', code: 'AE', flag: '🇦🇪' },
];

export const complianceFrameworks: ComplianceFramework[] = [
  {
    id: 'hipaa',
    name: 'HIPAA',
    fullName: 'Health Insurance Portability and Accountability Act',
    description: 'Protects sensitive patient health information from being disclosed without patient consent.',
    jurisdictions: ['us'],
    categories: ['Privacy Rule', 'Security Rule', 'Breach Notification', 'Enforcement Rule'],
  },
  {
    id: 'gdpr',
    name: 'GDPR',
    fullName: 'General Data Protection Regulation',
    description: 'EU regulation on data protection and privacy in the European Union and European Economic Area.',
    jurisdictions: ['eu', 'uk'],
    categories: ['Data Processing', 'Consent Management', 'Data Subject Rights', 'Data Protection Impact'],
  },
  {
    id: 'sox',
    name: 'SOX',
    fullName: 'Sarbanes-Oxley Act',
    description: 'Federal law that established sweeping auditing and financial regulations for public companies.',
    jurisdictions: ['us'],
    categories: ['Internal Controls', 'Financial Reporting', 'Auditor Independence', 'Corporate Responsibility'],
  },
  {
    id: 'pci-dss',
    name: 'PCI-DSS',
    fullName: 'Payment Card Industry Data Security Standard',
    description: 'Information security standard for organizations that handle branded credit cards.',
    jurisdictions: ['us', 'uk', 'eu', 'ca', 'au'],
    categories: ['Network Security', 'Data Protection', 'Vulnerability Management', 'Access Control'],
  },
  {
    id: 'soc2',
    name: 'SOC 2',
    fullName: 'Service Organization Control 2',
    description: 'Security framework for managing customer data based on five trust service criteria.',
    jurisdictions: ['us', 'ca'],
    categories: ['Security', 'Availability', 'Processing Integrity', 'Confidentiality', 'Privacy'],
  },
  {
    id: 'iso27001',
    name: 'ISO 27001',
    fullName: 'ISO/IEC 27001',
    description: 'International standard for managing information security.',
    jurisdictions: ['us', 'uk', 'eu', 'ca', 'au', 'sg', 'jp', 'in'],
    categories: ['Information Security Management', 'Risk Assessment', 'Access Control', 'Cryptography'],
  },
  {
    id: 'ferpa',
    name: 'FERPA',
    fullName: 'Family Educational Rights and Privacy Act',
    description: 'Federal law that protects the privacy of student education records.',
    jurisdictions: ['us'],
    categories: ['Student Records', 'Parent Rights', 'Directory Information', 'Enforcement'],
  },
  {
    id: 'ccpa',
    name: 'CCPA',
    fullName: 'California Consumer Privacy Act',
    description: 'State statute intended to enhance privacy rights and consumer protection for residents of California.',
    jurisdictions: ['us'],
    categories: ['Consumer Rights', 'Data Collection', 'Opt-Out Rights', 'Data Minimization'],
  },
  {
    id: 'basel-iii',
    name: 'Basel III',
    fullName: 'Basel III Accord',
    description: 'International regulatory framework for banks, focusing on capital adequacy and risk management.',
    jurisdictions: ['us', 'uk', 'eu', 'ca', 'au', 'sg', 'jp', 'in'],
    categories: ['Capital Requirements', 'Leverage Ratio', 'Liquidity Requirements', 'Risk Management'],
  },
  {
    id: 'hitrust',
    name: 'HITRUST',
    fullName: 'HITRUST Common Security Framework',
    description: 'Certifiable framework that harmonizes requirements from multiple standards and regulations.',
    jurisdictions: ['us'],
    categories: ['Information Protection', 'Incident Management', 'Risk Management', 'Third Party Assurance'],
  },
  {
    id: 'fisma',
    name: 'FISMA',
    fullName: 'Federal Information Security Management Act',
    description: 'United States federal law that defines a comprehensive framework to protect government information.',
    jurisdictions: ['us'],
    categories: ['Risk Assessment', 'Security Controls', 'Continuous Monitoring', 'Incident Response'],
  },
  {
    id: 'fedramp',
    name: 'FedRAMP',
    fullName: 'Federal Risk and Authorization Management Program',
    description: 'Government-wide program that provides a standardized approach to security assessment for cloud services.',
    jurisdictions: ['us'],
    categories: ['Cloud Security', 'Authorization', 'Continuous Monitoring', 'Incident Response'],
  },
];

export const complianceChecklistTemplates: DocumentTemplate[] = [
  {
    id: 'hipaa-checklist',
    title: 'HIPAA Compliance Checklist',
    type: 'Checklist',
    description: 'Complete HIPAA compliance checklist covering Privacy Rule, Security Rule, and Breach Notification requirements.',
    frameworks: ['hipaa'],
    industries: ['healthcare'],
    sections: [
      'Administrative Safeguards',
      'Physical Safeguards',
      'Technical Safeguards',
      'Organizational Requirements',
      'Policies and Procedures',
      'Documentation Requirements',
      'Breach Notification Procedures',
      'Business Associate Agreements',
    ],
  },
  {
    id: 'gdpr-checklist',
    title: 'GDPR Compliance Checklist',
    type: 'Checklist',
    description: 'Comprehensive GDPR compliance checklist for organizations processing EU personal data.',
    frameworks: ['gdpr'],
    industries: ['technology', 'retail', 'finance', 'legal'],
    sections: [
      'Data Protection Principles',
      'Lawful Basis for Processing',
      'Data Subject Rights',
      'Data Protection Impact Assessment',
      'Data Protection Officer',
      'International Data Transfers',
      'Records of Processing Activities',
      'Data Breach Notification',
    ],
  },
  {
    id: 'sox-checklist',
    title: 'SOX Compliance Checklist',
    type: 'Checklist',
    description: 'Sarbanes-Oxley Act compliance checklist for financial reporting and internal controls.',
    frameworks: ['sox'],
    industries: ['finance'],
    sections: [
      'Internal Control Assessment',
      'Financial Reporting Controls',
      'Management Assessment',
      'Auditor Independence',
      'Corporate Responsibility',
      'Enhanced Financial Disclosures',
      'CEO/CFO Certification',
      'Document Retention',
    ],
  },
  {
    id: 'pci-dss-checklist',
    title: 'PCI-DSS Compliance Checklist',
    type: 'Checklist',
    description: 'Payment Card Industry Data Security Standard compliance checklist for cardholder data.',
    frameworks: ['pci-dss'],
    industries: ['finance', 'retail'],
    sections: [
      'Install and Maintain Network Security Controls',
      'Apply Secure Configurations',
      'Protect Stored Account Data',
      'Encrypt Transmission of Cardholder Data',
      'Protect Against Malicious Software',
      'Develop Secure Systems',
      'Restrict Access to Need-to-Know',
      'Identify Users and Authenticate Access',
    ],
  },
  {
    id: 'soc2-checklist',
    title: 'SOC 2 Compliance Checklist',
    type: 'Checklist',
    description: 'SOC 2 Type II compliance checklist based on five trust service criteria.',
    frameworks: ['soc2'],
    industries: ['technology'],
    sections: [
      'Security Controls',
      'Availability Monitoring',
      'Processing Integrity',
      'Confidentiality Policies',
      'Privacy Practices',
      'Risk Assessment',
      'Vendor Management',
      'Incident Response Plan',
    ],
  },
  {
    id: 'iso27001-checklist',
    title: 'ISO 27001 Compliance Checklist',
    type: 'Checklist',
    description: 'ISO/IEC 27001 certification readiness checklist for information security management.',
    frameworks: ['iso27001'],
    industries: ['technology', 'manufacturing', 'energy'],
    sections: [
      'ISMS Scope Definition',
      'Information Security Policy',
      'Risk Assessment Methodology',
      'Statement of Applicability',
      'Asset Management',
      'Access Control Policies',
      'Cryptography Controls',
      'Incident Management',
    ],
  },
  {
    id: 'ferpa-checklist',
    title: 'FERPA Compliance Checklist',
    type: 'Checklist',
    description: 'Family Educational Rights and Privacy Act compliance checklist for educational institutions.',
    frameworks: ['ferpa'],
    industries: ['education'],
    sections: [
      'Student Record Access',
      'Directory Information Policy',
      'Consent Requirements',
      'Record Amendment Procedures',
      'Transfer Students',
      'Third-Party Disclosures',
      'Annual Notification',
      'Training and Documentation',
    ],
  },
];

export const auditTrailTemplates: DocumentTemplate[] = [
  {
    id: 'compliance-audit-trail',
    title: 'General Compliance Audit Trail',
    type: 'Audit Trail',
    description: 'Comprehensive audit trail template for tracking compliance activities, changes, and verification.',
    frameworks: ['hipaa', 'gdpr', 'sox', 'pci-dss', 'soc2', 'iso27001'],
    industries: ['healthcare', 'finance', 'technology', 'legal', 'government', 'education', 'retail', 'manufacturing'],
    sections: [
      'Document Access Log',
      'Modification History',
      'Approval Chain',
      'Review Schedule',
      'Non-Conformance Records',
      'Corrective Actions',
      'Verification Checkpoints',
      'Sign-off Registry',
    ],
  },
  {
    id: 'data-access-audit',
    title: 'Data Access Audit Trail',
    type: 'Audit Trail',
    description: 'Audit trail for tracking access to sensitive data and information systems.',
    frameworks: ['hipaa', 'gdpr', 'soc2', 'iso27001', 'fisma'],
    industries: ['healthcare', 'technology', 'government', 'finance'],
    sections: [
      'User Access Records',
      'Privileged Access Logs',
      'Data Export Tracking',
      'Authentication Events',
      'Authorization Changes',
      'Session Management',
      'Anomaly Detection',
      'Review and Attestation',
    ],
  },
  {
    id: 'document-signing-audit',
    title: 'Document Signing Audit Trail',
    type: 'Audit Trail',
    description: 'Audit trail for electronic document signing events and signature verification.',
    frameworks: ['hipaa', 'sox', 'pci-dss', 'soc2'],
    industries: ['healthcare', 'finance', 'technology', 'legal', 'government'],
    sections: [
      'Signature Event Log',
      'Document Integrity Hash',
      'Signer Identity Verification',
      'Timestamp Certification',
      'IP Address and Location',
      'Signing Ceremony Record',
      'Certificate Chain Verification',
      'Non-Repudiation Evidence',
    ],
  },
];

export const regulatoryAdherenceTemplates: DocumentTemplate[] = [
  {
    id: 'regulatory-adherence-plan',
    title: 'Regulatory Adherence Plan',
    type: 'Regulatory Adherence',
    description: 'Comprehensive regulatory adherence plan documenting compliance strategy, controls, and monitoring.',
    frameworks: ['hipaa', 'gdpr', 'sox', 'pci-dss', 'soc2', 'iso27001'],
    industries: ['healthcare', 'finance', 'technology', 'legal', 'government', 'education', 'retail'],
    sections: [
      'Compliance Scope and Objectives',
      'Regulatory Landscape Analysis',
      'Risk Assessment Summary',
      'Control Framework',
      'Implementation Timeline',
      'Roles and Responsibilities',
      'Monitoring and Reporting',
      'Continuous Improvement',
    ],
  },
  {
    id: 'data-protection-plan',
    title: 'Data Protection Adherence Plan',
    type: 'Regulatory Adherence',
    description: 'Data protection regulatory adherence plan for GDPR, CCPA, and privacy regulations.',
    frameworks: ['gdpr', 'ccpa'],
    industries: ['technology', 'retail', 'finance', 'healthcare'],
    sections: [
      'Data Inventory and Classification',
      'Privacy Impact Assessment',
      'Consent Management Framework',
      'Data Subject Rights Procedures',
      'Cross-Border Transfer Safeguards',
      'Data Retention Schedule',
      'Incident Response Protocol',
      'Training and Awareness',
    ],
  },
  {
    id: 'financial-compliance-plan',
    title: 'Financial Regulatory Adherence Plan',
    type: 'Regulatory Adherence',
    description: 'Financial regulatory adherence plan for SOX, Basel III, and financial industry regulations.',
    frameworks: ['sox', 'basel-iii', 'pci-dss'],
    industries: ['finance', 'insurance'],
    sections: [
      'Regulatory Requirements Matrix',
      'Internal Control Framework',
      'Financial Reporting Procedures',
      'Risk Management Strategy',
      'Audit Committee Charter',
      'Whistleblower Policy',
      'Regulatory Filing Schedule',
      'Board Oversight Documentation',
    ],
  },
];

export function getFrameworksByIndustry(industryId: string): ComplianceFramework[] {
  const industry = industries.find((i) => i.id === industryId);
  if (!industry) return [];
  return complianceFrameworks.filter((f) => industry.frameworks.includes(f.id));
}

export function getFrameworksByJurisdiction(jurisdictionId: string): ComplianceFramework[] {
  return complianceFrameworks.filter((f) => f.jurisdictions.includes(jurisdictionId));
}

export function getTemplatesByType(type: DocumentTemplate['type']): DocumentTemplate[] {
  switch (type) {
    case 'Checklist':
      return complianceChecklistTemplates;
    case 'Audit Trail':
      return auditTrailTemplates;
    case 'Regulatory Adherence':
      return regulatoryAdherenceTemplates;
  }
}

export function getMatchingTemplates(
  industryId: string,
  jurisdictionId: string,
  frameworkIds: string[]
): DocumentTemplate[] {
  const allTemplates = [
    ...complianceChecklistTemplates,
    ...auditTrailTemplates,
    ...regulatoryAdherenceTemplates,
  ];

  return allTemplates.filter((template) => {
    const matchesIndustry = template.industries.includes(industryId);
    const matchesFramework = frameworkIds.some((fid) => template.frameworks.includes(fid));
    return matchesIndustry && matchesFramework;
  });
}

// ─── E-Signature Compliance Checker Data ─────────────────────────────────────

export interface ESignatureFramework {
  id: string;
  name: string;
  fullName: string;
  description: string;
  jurisdictions: string[];
  categories: string[];
}

export interface ESignatureRequirement {
  id: string;
  framework: string;
  category: string;
  requirement: string;
  description: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  applicableDocTypes: string[];
  applicableJurisdictions: string[];
}

export interface USState {
  id: string;
  name: string;
  code: string;
  uetaAdopted: boolean;
}

export const eSignatureFrameworks: ESignatureFramework[] = [
  {
    id: 'esign',
    name: 'ESIGN Act',
    fullName: 'Electronic Signatures in Global and National Commerce Act',
    description: 'US federal law that grants electronic signatures the same legal standing as handwritten signatures in interstate and foreign commerce.',
    jurisdictions: ['us'],
    categories: ['Consumer Consent', 'Record Retention', 'Technology Neutrality', 'Legal Validity'],
  },
  {
    id: 'ueta',
    name: 'UETA',
    fullName: 'Uniform Electronic Transactions Act',
    description: 'Model state law adopted by 49 US states that provides legal framework for electronic signatures and records in state-level transactions.',
    jurisdictions: ['us'],
    categories: ['Consent to Transact', 'Attribution', 'Effect of Change', 'Record Retention'],
  },
  {
    id: 'euidas',
    name: 'eIDAS',
    fullName: 'Electronic Identification, Authentication and Trust Services Regulation',
    description: 'EU regulation establishing standards for electronic identification, electronic signatures, seals, and trust services across member states.',
    jurisdictions: ['eu'],
    categories: ['Electronic Signatures', 'Advanced Signatures', 'Qualified Signatures', 'Trust Services', 'Electronic Seals'],
  },
  {
    id: 'uketa',
    name: 'UK ETA',
    fullName: 'Electronic Communications Act 2000 & Electronic Trade Documents Act 2022',
    description: 'UK legislation providing legal recognition for electronic signatures and electronic trade documents.',
    jurisdictions: ['uk'],
    categories: ['Electronic Signatures', 'Encryption', 'Certification Services', 'Trade Documents'],
  },
  {
    id: 'pipeda',
    name: 'PIPEDA',
    fullName: 'Personal Information Protection and Electronic Documents Act',
    description: 'Canadian federal law governing how private-sector organizations collect, use, and disclose personal information in the course of commercial activities, including electronic signatures.',
    jurisdictions: ['ca'],
    categories: ['Consent', 'Data Protection', 'Electronic Documents', 'Cross-border Transfer'],
  },
  {
    id: 'eta-sg',
    name: 'ETA Singapore',
    fullName: 'Electronic Transactions Act (Singapore)',
    description: 'Singapore legislation providing legal recognition for electronic signatures and electronic records.',
    jurisdictions: ['sg'],
    categories: ['Legal Recognition', 'Secure Electronic Signatures', 'Certification', 'Records'],
  },
  {
    id: 'ita-india',
    name: 'ITA India',
    fullName: 'Information Technology Act 2000 (India)',
    description: 'Indian law providing legal recognition for electronic signatures, digital signatures, and electronic records.',
    jurisdictions: ['in'],
    categories: ['Digital Signatures', 'Electronic Records', 'Certifying Authorities', 'Attribution'],
  },
  {
    id: 'eta-au',
    name: 'ETA Australia',
    fullName: 'Electronic Transactions Act 1999 (Australia)',
    description: 'Australian federal law ensuring that electronic signatures and electronic transactions are not denied legal effect.',
    jurisdictions: ['au'],
    categories: ['Legal Recognition', 'Consent', 'Electronic Communication', 'Attribution'],
  },
  {
    id: 'jeta',
    name: 'JETA Japan',
    fullName: 'Act on Electronic Signatures and Certification Business',
    description: 'Japanese law establishing the legal equivalence of electronic signatures to handwritten signatures.',
    jurisdictions: ['jp'],
    categories: ['Electronic Signatures', 'Certification Business', 'Technical Standards', 'Trust Services'],
  },
];

export const usStates: USState[] = [
  { id: 'al', name: 'Alabama', code: 'AL', uetaAdopted: true },
  { id: 'ak', name: 'Alaska', code: 'AK', uetaAdopted: true },
  { id: 'az', name: 'Arizona', code: 'AZ', uetaAdopted: true },
  { id: 'ar', name: 'Arkansas', code: 'AR', uetaAdopted: true },
  { id: 'ca', name: 'California', code: 'CA', uetaAdopted: true },
  { id: 'co', name: 'Colorado', code: 'CO', uetaAdopted: true },
  { id: 'ct', name: 'Connecticut', code: 'CT', uetaAdopted: true },
  { id: 'de', name: 'Delaware', code: 'DE', uetaAdopted: true },
  { id: 'fl', name: 'Florida', code: 'FL', uetaAdopted: true },
  { id: 'ga', name: 'Georgia', code: 'GA', uetaAdopted: true },
  { id: 'hi', name: 'Hawaii', code: 'HI', uetaAdopted: true },
  { id: 'id', name: 'Idaho', code: 'ID', uetaAdopted: true },
  { id: 'il', name: 'Illinois', code: 'IL', uetaAdopted: true },
  { id: 'in', name: 'Indiana', code: 'IN', uetaAdopted: true },
  { id: 'ia', name: 'Iowa', code: 'IA', uetaAdopted: true },
  { id: 'ks', name: 'Kansas', code: 'KS', uetaAdopted: true },
  { id: 'ky', name: 'Kentucky', code: 'KY', uetaAdopted: true },
  { id: 'la', name: 'Louisiana', code: 'LA', uetaAdopted: false },
  { id: 'me', name: 'Maine', code: 'ME', uetaAdopted: true },
  { id: 'md', name: 'Maryland', code: 'MD', uetaAdopted: true },
  { id: 'ma', name: 'Massachusetts', code: 'MA', uetaAdopted: true },
  { id: 'mi', name: 'Michigan', code: 'MI', uetaAdopted: true },
  { id: 'mn', name: 'Minnesota', code: 'MN', uetaAdopted: true },
  { id: 'ms', name: 'Mississippi', code: 'MS', uetaAdopted: true },
  { id: 'mo', name: 'Missouri', code: 'MO', uetaAdopted: true },
  { id: 'mt', name: 'Montana', code: 'MT', uetaAdopted: true },
  { id: 'ne', name: 'Nebraska', code: 'NE', uetaAdopted: true },
  { id: 'nv', name: 'Nevada', code: 'NV', uetaAdopted: true },
  { id: 'nh', name: 'New Hampshire', code: 'NH', uetaAdopted: true },
  { id: 'nj', name: 'New Jersey', code: 'NJ', uetaAdopted: true },
  { id: 'nm', name: 'New Mexico', code: 'NM', uetaAdopted: true },
  { id: 'ny', name: 'New York', code: 'NY', uetaAdopted: false },
  { id: 'nc', name: 'North Carolina', code: 'NC', uetaAdopted: true },
  { id: 'nd', name: 'North Dakota', code: 'ND', uetaAdopted: true },
  { id: 'oh', name: 'Ohio', code: 'OH', uetaAdopted: true },
  { id: 'ok', name: 'Oklahoma', code: 'OK', uetaAdopted: true },
  { id: 'or', name: 'Oregon', code: 'OR', uetaAdopted: true },
  { id: 'pa', name: 'Pennsylvania', code: 'PA', uetaAdopted: true },
  { id: 'ri', name: 'Rhode Island', code: 'RI', uetaAdopted: true },
  { id: 'sc', name: 'South Carolina', code: 'SC', uetaAdopted: true },
  { id: 'sd', name: 'South Dakota', code: 'SD', uetaAdopted: true },
  { id: 'tn', name: 'Tennessee', code: 'TN', uetaAdopted: true },
  { id: 'tx', name: 'Texas', code: 'TX', uetaAdopted: true },
  { id: 'ut', name: 'Utah', code: 'UT', uetaAdopted: true },
  { id: 'vt', name: 'Vermont', code: 'VT', uetaAdopted: true },
  { id: 'va', name: 'Virginia', code: 'VA', uetaAdopted: true },
  { id: 'wa', name: 'Washington', code: 'WA', uetaAdopted: true },
  { id: 'wv', name: 'West Virginia', code: 'WV', uetaAdopted: true },
  { id: 'wi', name: 'Wisconsin', code: 'WI', uetaAdopted: true },
  { id: 'wy', name: 'Wyoming', code: 'WY', uetaAdopted: true },
  { id: 'dc', name: 'District of Columbia', code: 'DC', uetaAdopted: true },
];

export const eSignatureRequirements: ESignatureRequirement[] = [
  // ─── ESIGN Act (US Federal) ────────────────────────────────────
  {
    id: 'esign-001',
    framework: 'esign',
    category: 'Consumer Consent',
    requirement: 'Affirmative consent to electronic records',
    description: 'Consumers must affirmatively consent to receive records electronically. The consent must be disclosed before signing and must clearly explain the right to receive records in non-electronic form.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'esign-002',
    framework: 'esign',
    category: 'Consumer Consent',
    requirement: 'Withdrawal of consent mechanism',
    description: 'Signers must be able to withdraw consent to electronic records at any time. The process for withdrawal must be clearly communicated and any consequences of withdrawal must be disclosed.',
    priority: 'High',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'esign-003',
    framework: 'esign',
    category: 'Record Retention',
    requirement: 'Accurate retention of electronic records',
    description: 'Electronic records must be accurately retained and faithfully reflect the information in the original record. Records must be accessible for their required retention period.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'esign-004',
    framework: 'esign',
    category: 'Record Retention',
    requirement: 'Record retention period compliance',
    description: 'Electronic records must be retained for the legally required period specific to the document type. Financial records: 7 years. Employment records: 3-7 years. Healthcare: 6 years.',
    priority: 'High',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'esign-005',
    framework: 'esign',
    category: 'Technology Neutrality',
    requirement: 'No specific technology mandated',
    description: 'The ESIGN Act does not require any specific technology for electronic signatures. Any electronic sound, symbol, or process attached to a record is acceptable as a signature.',
    priority: 'Medium',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'esign-006',
    framework: 'esign',
    category: 'Legal Validity',
    requirement: 'Legal equivalence to handwritten signatures',
    description: 'Electronic signatures must be given the same legal effect as handwritten signatures. Cannot be denied legal effect solely because they are in electronic form.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'esign-007',
    framework: 'esign',
    category: 'Consumer Consent',
    requirement: 'Hardware/software requirements disclosure',
    description: 'Before consent, consumers must be informed of the hardware and software requirements for accessing and retaining electronic records.',
    priority: 'High',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'esign-008',
    framework: 'esign',
    category: 'Record Retention',
    requirement: 'Audit trail integrity',
    description: 'A complete audit trail must be maintained showing who signed, when they signed, and the integrity of the document from creation to final signature.',
    priority: 'Critical',
    applicableDocTypes: ['financial', 'healthcare', 'legal', 'government'],
    applicableJurisdictions: ['us'],
  },

  // ─── UETA (US State-Level) ────────────────────────────────────
  {
    id: 'ueta-001',
    framework: 'ueta',
    category: 'Consent to Transact',
    requirement: 'Parties must agree to conduct transactions electronically',
    description: 'Both parties must consent to conduct a particular transaction by electronic means. Consent can be inferred from context and surrounding circumstances.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'ueta-002',
    framework: 'ueta',
    category: 'Attribution',
    requirement: 'Signature attribution to the signer',
    description: 'An electronic signature must be attributable to a specific person. The effect of an electronic signature may be attributed to the person if it was the act of the person.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'ueta-003',
    framework: 'ueta',
    category: 'Effect of Change',
    requirement: 'Document integrity after signing',
    description: 'If the information in an electronic record is altered after signing, the electronic signature is presumed to be invalid. Document tamper detection is essential.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'ueta-004',
    framework: 'ueta',
    category: 'Record Retention',
    requirement: 'Accessible and retainable records',
    description: 'Electronic records must be retained in a form that accurately reflects the information in the record after it was first generated in its final form.',
    priority: 'High',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'ueta-005',
    framework: 'ueta',
    category: 'Consent to Transact',
    requirement: 'Opt-out right for electronic transactions',
    description: 'Signers must have the right to opt out of electronic transactions and receive paper documents instead, without fees or penalties.',
    priority: 'High',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'ueta-006',
    framework: 'ueta',
    category: 'Attribution',
    requirement: 'Identity verification of signers',
    description: 'The signing platform must provide reasonable measures to verify the identity of the person signing and ensure the signature is authentic.',
    priority: 'High',
    applicableDocTypes: ['financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },
  {
    id: 'ueta-007',
    framework: 'ueta',
    category: 'Record Retention',
    requirement: 'Record retention for 3+ years',
    description: 'Electronic records and signatures must be retained for at least 3 years from the date of the transaction, or longer if required by specific state law.',
    priority: 'Medium',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['us'],
  },

  // ─── eIDAS (EU) ────────────────────────────────────────────────
  {
    id: 'euidas-001',
    framework: 'euidas',
    category: 'Electronic Signatures',
    requirement: 'Legal recognition of electronic signatures',
    description: 'An electronic signature shall not be denied legal effect and admissibility as evidence in legal proceedings solely on the grounds that it is in electronic form.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['eu'],
  },
  {
    id: 'euidas-002',
    framework: 'euidas',
    category: 'Advanced Signatures',
    requirement: 'Advanced electronic signature requirements',
    description: 'Advanced electronic signatures must be uniquely linked to the signatory, capable of identifying the signatory, created under the sole control of the signatory, and linked to the data in such a way that any subsequent change is detectable.',
    priority: 'Critical',
    applicableDocTypes: ['financial', 'healthcare', 'legal', 'government'],
    applicableJurisdictions: ['eu'],
  },
  {
    id: 'euidas-003',
    framework: 'euidas',
    category: 'Qualified Signatures',
    requirement: 'Qualified electronic signature for high-value transactions',
    description: 'Qualified electronic signatures based on a qualified certificate have the equivalent legal effect of handwritten signatures. Required for contracts above certain value thresholds.',
    priority: 'High',
    applicableDocTypes: ['financial', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['eu'],
  },
  {
    id: 'euidas-004',
    framework: 'euidas',
    category: 'Trust Services',
    requirement: 'Qualified trust service provider (QTSP)',
    description: 'Qualified electronic signatures must be provided by a Qualified Trust Service Provider that is supervised by the relevant national supervisory body.',
    priority: 'High',
    applicableDocTypes: ['financial', 'legal', 'government'],
    applicableJurisdictions: ['eu'],
  },
  {
    id: 'euidas-005',
    framework: 'euidas',
    category: 'Electronic Seals',
    requirement: 'Electronic seal legal effect',
    description: 'Electronic seals shall not be denied legal effect and admissibility as evidence in legal proceedings. Legal persons must be able to use electronic seals for document authentication.',
    priority: 'Medium',
    applicableDocTypes: ['financial', 'legal', 'government'],
    applicableJurisdictions: ['eu'],
  },
  {
    id: 'euidas-006',
    framework: 'euidas',
    category: 'Trust Services',
    requirement: 'Timestamping for temporal proof',
    description: 'Qualified timestamps must be issued by a QTSP and provide the exact date and time of the signing event. Required for legal validity of time-sensitive documents.',
    priority: 'High',
    applicableDocTypes: ['financial', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['eu'],
  },
  {
    id: 'euidas-007',
    framework: 'euidas',
    category: 'Advanced Signatures',
    requirement: 'Data integrity protection',
    description: 'The signing process must ensure data integrity. Any change to the signed data after the signature is applied must be detectable.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['eu'],
  },
  {
    id: 'euidas-008',
    framework: 'euidas',
    category: 'Electronic Signatures',
    requirement: 'Cross-border recognition within EU',
    description: 'Electronic signatures from one EU member state must be recognized in all other member states. No member state may refuse to recognize an electronic signature solely for cross-border reasons.',
    priority: 'High',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['eu'],
  },

  // ─── UK ETA ────────────────────────────────────────────────────
  {
    id: 'uketa-001',
    framework: 'uketa',
    category: 'Electronic Signatures',
    requirement: 'Legal recognition of electronic signatures',
    description: 'Electronic signatures are legally valid in the UK. An electronic signature is admissible as evidence in legal proceedings.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['uk'],
  },
  {
    id: 'uketa-002',
    framework: 'uketa',
    category: 'Encryption',
    requirement: 'Adequate encryption for signed documents',
    description: 'Signed electronic documents must be protected with adequate encryption to ensure integrity and confidentiality. Industry-standard encryption (AES-256) is recommended.',
    priority: 'High',
    applicableDocTypes: ['financial', 'healthcare', 'legal', 'government'],
    applicableJurisdictions: ['uk'],
  },
  {
    id: 'uketa-003',
    framework: 'uketa',
    category: 'Trade Documents',
    requirement: 'Electronic trade document validity',
    description: 'Under the Electronic Trade Documents Act 2022, trade documents (bills of lading, promissory notes, etc.) can be issued, transferred, and held electronically.',
    priority: 'Medium',
    applicableDocTypes: ['financial', 'legal'],
    applicableJurisdictions: ['uk'],
  },
  {
    id: 'uketa-004',
    framework: 'uketa',
    category: 'Certification Services',
    requirement: 'Qualified certificate requirements',
    description: 'Electronic signatures based on qualified certificates issued by approved certification service providers carry additional legal weight.',
    priority: 'Medium',
    applicableDocTypes: ['financial', 'legal', 'government'],
    applicableJurisdictions: ['uk'],
  },

  // ─── PIPEDA (Canada) ──────────────────────────────────────────
  {
    id: 'pipeda-001',
    framework: 'pipeda',
    category: 'Consent',
    requirement: 'Meaningful consent for electronic documents',
    description: 'Organizations must obtain meaningful consent before collecting, using, or disclosing personal information in electronic signature processes.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['ca'],
  },
  {
    id: 'pipeda-002',
    framework: 'pipeda',
    category: 'Data Protection',
    requirement: 'Data minimization in signature data',
    description: 'Only the minimum amount of personal information necessary for the electronic signature process should be collected and retained.',
    priority: 'High',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['ca'],
  },
  {
    id: 'pipeda-003',
    framework: 'pipeda',
    category: 'Electronic Documents',
    requirement: 'Legal validity of electronic signatures',
    description: 'Electronic signatures are legally valid in Canada under PIPEDA and provincial electronic commerce legislation (e.g., Ontario ESTA).',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['ca'],
  },
  {
    id: 'pipeda-004',
    framework: 'pipeda',
    category: 'Cross-border Transfer',
    requirement: 'Cross-border data transfer safeguards',
    description: 'When signature data is transferred across borders, organizations must ensure comparable levels of protection through contractual arrangements or other safeguards.',
    priority: 'High',
    applicableDocTypes: ['financial', 'healthcare', 'legal', 'government'],
    applicableJurisdictions: ['ca'],
  },

  // ─── Singapore ETA ─────────────────────────────────────────────
  {
    id: 'eta-sg-001',
    framework: 'eta-sg',
    category: 'Legal Recognition',
    requirement: 'Legal recognition of electronic signatures',
    description: 'Electronic signatures are legally recognized in Singapore. A signature cannot be denied legal effect solely because it is in electronic form.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['sg'],
  },
  {
    id: 'eta-sg-002',
    framework: 'eta-sg',
    category: 'Secure Electronic Signatures',
    requirement: 'Secure electronic signature standards',
    description: 'Secure electronic signatures must include a method to identify the signatory and indicate approval of the information. Must be as reliable as appropriate for the purpose.',
    priority: 'High',
    applicableDocTypes: ['financial', 'legal', 'government'],
    applicableJurisdictions: ['sg'],
  },
  {
    id: 'eta-sg-003',
    framework: 'eta-sg',
    category: 'Certification',
    requirement: 'Certification service provider requirements',
    description: 'Certification service providers must comply with Singaporean regulations and may need to be accredited by the Infocomm Media Development Authority (IMDA).',
    priority: 'Medium',
    applicableDocTypes: ['financial', 'legal', 'government'],
    applicableJurisdictions: ['sg'],
  },

  // ─── India ITA ─────────────────────────────────────────────────
  {
    id: 'ita-india-001',
    framework: 'ita-india',
    category: 'Digital Signatures',
    requirement: 'Digital signature certificate requirements',
    description: 'Digital signatures must use asymmetric crypto systems and hash functions. Certificates must be issued by licensed Certifying Authorities under the Controller of Certifying Authorities (CCA).',
    priority: 'Critical',
    applicableDocTypes: ['financial', 'legal', 'government'],
    applicableJurisdictions: ['in'],
  },
  {
    id: 'ita-india-002',
    framework: 'ita-india',
    category: 'Electronic Records',
    requirement: 'Legal recognition of electronic records',
    description: 'Electronic records have legal validity under Section 4 of the ITA 2000. Where any law requires information to be in writing, an electronic record satisfies this requirement.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['in'],
  },
  {
    id: 'ita-india-003',
    framework: 'ita-india',
    category: 'Certifying Authorities',
    requirement: 'Licensed Certifying Authority',
    description: 'Digital signatures must be obtained from Certifying Authorities licensed under the ITA 2000. The CCA maintains a registry of licensed CAs.',
    priority: 'High',
    applicableDocTypes: ['financial', 'legal', 'government'],
    applicableJurisdictions: ['in'],
  },
  {
    id: 'ita-india-004',
    framework: 'ita-india',
    category: 'Attribution',
    requirement: 'Origin and integrity verification',
    description: 'The electronic signature process must provide reliable means to verify the origin of the record and detect whether the information has been altered.',
    priority: 'High',
    applicableDocTypes: ['financial', 'healthcare', 'legal', 'government'],
    applicableJurisdictions: ['in'],
  },

  // ─── Australia ETA ─────────────────────────────────────────────
  {
    id: 'eta-au-001',
    framework: 'eta-au',
    category: 'Legal Recognition',
    requirement: 'Legal validity of electronic signatures',
    description: 'Electronic signatures are legally valid in Australia. A signature cannot be denied legal effect solely because of its electronic form.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['au'],
  },
  {
    id: 'eta-au-002',
    framework: 'eta-au',
    category: 'Consent',
    requirement: 'Consent to electronic transactions',
    description: 'Parties must consent to use electronic signatures for a particular transaction. Consent can be inferred from the circumstances.',
    priority: 'High',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['au'],
  },
  {
    id: 'eta-au-003',
    framework: 'eta-au',
    category: 'Electronic Communication',
    requirement: 'Receipt and dispatch of electronic signatures',
    description: 'The time and place of sending and receiving electronic signatures must be determinable. Dispatch occurs when the signature is properly addressed and sent.',
    priority: 'Medium',
    applicableDocTypes: ['employment', 'financial', 'legal', 'real-estate'],
    applicableJurisdictions: ['au'],
  },

  // ─── Japan JETA ────────────────────────────────────────────────
  {
    id: 'jeta-001',
    framework: 'jeta',
    category: 'Electronic Signatures',
    requirement: 'Legal equivalence to handwritten signatures',
    description: 'Electronic signatures have legal equivalence to handwritten signatures when they use a method that can identify the signatory and verify the integrity of the signed content.',
    priority: 'Critical',
    applicableDocTypes: ['employment', 'financial', 'healthcare', 'legal', 'real-estate', 'government'],
    applicableJurisdictions: ['jp'],
  },
  {
    id: 'jeta-002',
    framework: 'jeta',
    category: 'Certification Business',
    requirement: 'Certified trust service provider',
    description: 'Electronic signatures with certified trust services must be provided by providers registered with the Ministry of Economy, Trade and Industry (METI).',
    priority: 'High',
    applicableDocTypes: ['financial', 'legal', 'government'],
    applicableJurisdictions: ['jp'],
  },
  {
    id: 'jeta-003',
    framework: 'jeta',
    category: 'Technical Standards',
    requirement: 'Technical security requirements',
    description: 'Electronic signature systems must meet technical security standards including secure key management, tamper detection, and reliable identity verification.',
    priority: 'High',
    applicableDocTypes: ['financial', 'healthcare', 'legal', 'government'],
    applicableJurisdictions: ['jp'],
  },
];

export const documentTypes = [
  { id: 'employment', name: 'Employment & HR', icon: '👔', description: 'Offer letters, NDAs, employment contracts, onboarding documents' },
  { id: 'financial', name: 'Financial & Banking', icon: '💰', description: 'Loan agreements, account opening, investment documents, insurance' },
  { id: 'healthcare', name: 'Healthcare', icon: '🏥', description: 'Patient consent, HIPAA forms, insurance claims, medical records' },
  { id: 'legal', name: 'Legal & Contracts', icon: '⚖️', description: 'Contracts, NDAs, settlements, power of attorney, wills' },
  { id: 'real-estate', name: 'Real Estate', icon: '🏠', description: 'Purchase agreements, lease contracts, title documents, disclosures' },
  { id: 'government', name: 'Government', icon: '🏛️', description: 'Permits, licenses, regulatory filings, public records' },
];

export const euCountries = [
  { id: 'at', name: 'Austria', flag: '🇦🇹' },
  { id: 'be', name: 'Belgium', flag: '🇧🇪' },
  { id: 'bg', name: 'Bulgaria', flag: '🇧🇬' },
  { id: 'hr', name: 'Croatia', flag: '🇭🇷' },
  { id: 'cy', name: 'Cyprus', flag: '🇨🇾' },
  { id: 'cz', name: 'Czech Republic', flag: '🇨🇿' },
  { id: 'dk', name: 'Denmark', flag: '🇩🇰' },
  { id: 'ee', name: 'Estonia', flag: '🇪🇪' },
  { id: 'fi', name: 'Finland', flag: '🇫🇮' },
  { id: 'fr', name: 'France', flag: '🇫🇷' },
  { id: 'de', name: 'Germany', flag: '🇩🇪' },
  { id: 'gr', name: 'Greece', flag: '🇬🇷' },
  { id: 'hu', name: 'Hungary', flag: '🇭🇺' },
  { id: 'ie', name: 'Ireland', flag: '🇮🇪' },
  { id: 'it', name: 'Italy', flag: '🇮🇹' },
  { id: 'lv', name: 'Latvia', flag: '🇱🇻' },
  { id: 'lt', name: 'Lithuania', flag: '🇱🇹' },
  { id: 'lu', name: 'Luxembourg', flag: '🇱🇺' },
  { id: 'mt', name: 'Malta', flag: '🇲🇹' },
  { id: 'nl', name: 'Netherlands', flag: '🇳🇱' },
  { id: 'pl', name: 'Poland', flag: '🇵🇱' },
  { id: 'pt', name: 'Portugal', flag: '🇵🇹' },
  { id: 'ro', name: 'Romania', flag: '🇷🇴' },
  { id: 'sk', name: 'Slovakia', flag: '🇸🇰' },
  { id: 'si', name: 'Slovenia', flag: '🇸🇮' },
  { id: 'es', name: 'Spain', flag: '🇪🇸' },
  { id: 'se', name: 'Sweden', flag: '🇸🇪' },
];

export function getESignatureFrameworksByJurisdiction(jurisdictionId: string): ESignatureFramework[] {
  return eSignatureFrameworks.filter((f) => f.jurisdictions.includes(jurisdictionId));
}

export function getESignatureRequirements(
  jurisdictionId: string,
  docType: string
): ESignatureRequirement[] {
  return eSignatureRequirements.filter(
    (r) =>
      r.applicableJurisdictions.includes(jurisdictionId) &&
      r.applicableDocTypes.includes(docType)
  );
}
