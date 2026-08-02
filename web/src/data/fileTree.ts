export interface FileNode {
  name: string;
  displayName: string;
  path: string;
  type: 'file' | 'folder';
  children?: FileNode[];
}

function humanize(filename: string): string {
  // Remove .md extension
  let name = filename.replace(/\.md$/, '');
  // Remove leading number prefixes like "01-" or "02-"
  name = name.replace(/^\d+-/, '');
  // Replace hyphens with spaces
  name = name.replace(/-/g, ' ');
  // Capitalize first letter of each word
  name = name
    .split(' ')
    .map((word) => {
      // Keep common abbreviations uppercase
      const uppercaseWords = ['clo', 'coo', 'cfo', 'nda', 'ip', 'gst', 'dpiit', 'msme', 'fdi', 'fema', 'esop', 'ugc', 'nep', 'posh', 'pf', 'esi', 'roc', 'tds', 'tcs', 'dpdp', 'hr', 'it'];
      if (uppercaseWords.includes(word.toLowerCase())) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
  return name;
}

function folderDisplayName(folderName: string): string {
  // Remove leading number prefix like "01-" or "04-"
  let name = folderName.replace(/^\d+-/, '');
  // Replace hyphens with spaces and capitalize
  name = name
    .split('-')
    .map((word) => {
      const uppercaseWords = ['clo', 'coo', 'cfo', 'nda', 'ip', 'gst', 'dpiit', 'msme', 'fdi', 'fema', 'esop', 'ugc', 'nep', 'posh', 'pf', 'esi', 'roc', 'tds', 'tcs', 'dpdp', 'hr', 'it', 'pre'];
      if (uppercaseWords.includes(word.toLowerCase())) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
  return name;
}

export const fileTree: FileNode[] = [
  {
    name: 'README.md',
    displayName: 'Overview',
    path: 'README.md',
    type: 'file',
  },
  {
    name: '01-CLO-Legal',
    displayName: 'CLO - Legal',
    path: '01-CLO-Legal',
    type: 'folder',
    children: [
      { name: 'README.md', displayName: 'Overview', path: '01-CLO-Legal/README.md', type: 'file' },
      {
        name: '01-company-incorporation',
        displayName: folderDisplayName('01-company-incorporation'),
        path: '01-CLO-Legal/01-company-incorporation',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '01-CLO-Legal/01-company-incorporation/README.md', type: 'file' },
          { name: 'choosing-entity-type.md', displayName: humanize('choosing-entity-type.md'), path: '01-CLO-Legal/01-company-incorporation/choosing-entity-type.md', type: 'file' },
          { name: 'company-registration.md', displayName: humanize('company-registration.md'), path: '01-CLO-Legal/01-company-incorporation/company-registration.md', type: 'file' },
          { name: 'post-incorporation-compliance.md', displayName: humanize('post-incorporation-compliance.md'), path: '01-CLO-Legal/01-company-incorporation/post-incorporation-compliance.md', type: 'file' },
        ],
      },
      {
        name: '02-intellectual-property',
        displayName: folderDisplayName('02-intellectual-property'),
        path: '01-CLO-Legal/02-intellectual-property',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '01-CLO-Legal/02-intellectual-property/README.md', type: 'file' },
          { name: 'copyright-protection.md', displayName: humanize('copyright-protection.md'), path: '01-CLO-Legal/02-intellectual-property/copyright-protection.md', type: 'file' },
          { name: 'patent-considerations.md', displayName: humanize('patent-considerations.md'), path: '01-CLO-Legal/02-intellectual-property/patent-considerations.md', type: 'file' },
          { name: 'trademark-registration.md', displayName: humanize('trademark-registration.md'), path: '01-CLO-Legal/02-intellectual-property/trademark-registration.md', type: 'file' },
          { name: 'trade-secrets-nda.md', displayName: humanize('trade-secrets-nda.md'), path: '01-CLO-Legal/02-intellectual-property/trade-secrets-nda.md', type: 'file' },
        ],
      },
      {
        name: '03-data-protection-privacy',
        displayName: folderDisplayName('03-data-protection-privacy'),
        path: '01-CLO-Legal/03-data-protection-privacy',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '01-CLO-Legal/03-data-protection-privacy/README.md', type: 'file' },
          { name: 'dpdp-act-compliance.md', displayName: humanize('dpdp-act-compliance.md'), path: '01-CLO-Legal/03-data-protection-privacy/dpdp-act-compliance.md', type: 'file' },
          { name: 'it-act-compliance.md', displayName: humanize('it-act-compliance.md'), path: '01-CLO-Legal/03-data-protection-privacy/it-act-compliance.md', type: 'file' },
          { name: 'privacy-policy-terms.md', displayName: humanize('privacy-policy-terms.md'), path: '01-CLO-Legal/03-data-protection-privacy/privacy-policy-terms.md', type: 'file' },
        ],
      },
      {
        name: '04-employment-labor-laws',
        displayName: folderDisplayName('04-employment-labor-laws'),
        path: '01-CLO-Legal/04-employment-labor-laws',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '01-CLO-Legal/04-employment-labor-laws/README.md', type: 'file' },
          { name: 'contractor-freelancer-engagement.md', displayName: humanize('contractor-freelancer-engagement.md'), path: '01-CLO-Legal/04-employment-labor-laws/contractor-freelancer-engagement.md', type: 'file' },
          { name: 'employment-agreements.md', displayName: humanize('employment-agreements.md'), path: '01-CLO-Legal/04-employment-labor-laws/employment-agreements.md', type: 'file' },
          { name: 'labor-code-compliance.md', displayName: humanize('labor-code-compliance.md'), path: '01-CLO-Legal/04-employment-labor-laws/labor-code-compliance.md', type: 'file' },
        ],
      },
      {
        name: '05-contracts-agreements',
        displayName: folderDisplayName('05-contracts-agreements'),
        path: '01-CLO-Legal/05-contracts-agreements',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '01-CLO-Legal/05-contracts-agreements/README.md', type: 'file' },
          { name: 'esop-scheme.md', displayName: humanize('esop-scheme.md'), path: '01-CLO-Legal/05-contracts-agreements/esop-scheme.md', type: 'file' },
          { name: 'founders-agreement.md', displayName: humanize('founders-agreement.md'), path: '01-CLO-Legal/05-contracts-agreements/founders-agreement.md', type: 'file' },
          { name: 'shareholders-agreement.md', displayName: humanize('shareholders-agreement.md'), path: '01-CLO-Legal/05-contracts-agreements/shareholders-agreement.md', type: 'file' },
          { name: 'vendor-customer-contracts.md', displayName: humanize('vendor-customer-contracts.md'), path: '01-CLO-Legal/05-contracts-agreements/vendor-customer-contracts.md', type: 'file' },
        ],
      },
      {
        name: '06-edtech-specific-regulations',
        displayName: folderDisplayName('06-edtech-specific-regulations'),
        path: '01-CLO-Legal/06-edtech-specific-regulations',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '01-CLO-Legal/06-edtech-specific-regulations/README.md', type: 'file' },
          { name: 'advertising-guidelines.md', displayName: humanize('advertising-guidelines.md'), path: '01-CLO-Legal/06-edtech-specific-regulations/advertising-guidelines.md', type: 'file' },
          { name: 'consumer-protection-edtech.md', displayName: humanize('consumer-protection-edtech.md'), path: '01-CLO-Legal/06-edtech-specific-regulations/consumer-protection-edtech.md', type: 'file' },
          { name: 'nep-2020-alignment.md', displayName: humanize('nep-2020-alignment.md'), path: '01-CLO-Legal/06-edtech-specific-regulations/nep-2020-alignment.md', type: 'file' },
          { name: 'ugc-regulations.md', displayName: humanize('ugc-regulations.md'), path: '01-CLO-Legal/06-edtech-specific-regulations/ugc-regulations.md', type: 'file' },
        ],
      },
      {
        name: '07-foreign-investment-compliance',
        displayName: folderDisplayName('07-foreign-investment-compliance'),
        path: '01-CLO-Legal/07-foreign-investment-compliance',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '01-CLO-Legal/07-foreign-investment-compliance/README.md', type: 'file' },
          { name: 'entity-structuring-foreign.md', displayName: humanize('entity-structuring-foreign.md'), path: '01-CLO-Legal/07-foreign-investment-compliance/entity-structuring-foreign.md', type: 'file' },
          { name: 'fdi-policy.md', displayName: humanize('fdi-policy.md'), path: '01-CLO-Legal/07-foreign-investment-compliance/fdi-policy.md', type: 'file' },
          { name: 'fema-compliance.md', displayName: humanize('fema-compliance.md'), path: '01-CLO-Legal/07-foreign-investment-compliance/fema-compliance.md', type: 'file' },
        ],
      },
    ],
  },
  {
    name: '02-COO-Operations',
    displayName: 'COO - Operations',
    path: '02-COO-Operations',
    type: 'folder',
    children: [
      { name: 'README.md', displayName: 'Overview', path: '02-COO-Operations/README.md', type: 'file' },
      {
        name: '01-startup-registration',
        displayName: folderDisplayName('01-startup-registration'),
        path: '02-COO-Operations/01-startup-registration',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '02-COO-Operations/01-startup-registration/README.md', type: 'file' },
          { name: 'dpiit-recognition.md', displayName: humanize('dpiit-recognition.md'), path: '02-COO-Operations/01-startup-registration/dpiit-recognition.md', type: 'file' },
          { name: 'msme-registration.md', displayName: humanize('msme-registration.md'), path: '02-COO-Operations/01-startup-registration/msme-registration.md', type: 'file' },
          { name: 'startup-india-benefits.md', displayName: humanize('startup-india-benefits.md'), path: '02-COO-Operations/01-startup-registration/startup-india-benefits.md', type: 'file' },
        ],
      },
      {
        name: '02-licenses-permits',
        displayName: folderDisplayName('02-licenses-permits'),
        path: '02-COO-Operations/02-licenses-permits',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '02-COO-Operations/02-licenses-permits/README.md', type: 'file' },
          { name: 'gst-registration.md', displayName: humanize('gst-registration.md'), path: '02-COO-Operations/02-licenses-permits/gst-registration.md', type: 'file' },
          { name: 'import-export-code.md', displayName: humanize('import-export-code.md'), path: '02-COO-Operations/02-licenses-permits/import-export-code.md', type: 'file' },
          { name: 'professional-tax.md', displayName: humanize('professional-tax.md'), path: '02-COO-Operations/02-licenses-permits/professional-tax.md', type: 'file' },
          { name: 'shops-establishment.md', displayName: humanize('shops-establishment.md'), path: '02-COO-Operations/02-licenses-permits/shops-establishment.md', type: 'file' },
        ],
      },
      {
        name: '03-technology-infrastructure',
        displayName: folderDisplayName('03-technology-infrastructure'),
        path: '02-COO-Operations/03-technology-infrastructure',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '02-COO-Operations/03-technology-infrastructure/README.md', type: 'file' },
          { name: 'domain-hosting-setup.md', displayName: humanize('domain-hosting-setup.md'), path: '02-COO-Operations/03-technology-infrastructure/domain-hosting-setup.md', type: 'file' },
          { name: 'payment-gateway-integration.md', displayName: humanize('payment-gateway-integration.md'), path: '02-COO-Operations/03-technology-infrastructure/payment-gateway-integration.md', type: 'file' },
          { name: 'security-certifications.md', displayName: humanize('security-certifications.md'), path: '02-COO-Operations/03-technology-infrastructure/security-certifications.md', type: 'file' },
        ],
      },
      {
        name: '04-compliance-management',
        displayName: folderDisplayName('04-compliance-management'),
        path: '02-COO-Operations/04-compliance-management',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '02-COO-Operations/04-compliance-management/README.md', type: 'file' },
          { name: 'annual-compliance-calendar.md', displayName: humanize('annual-compliance-calendar.md'), path: '02-COO-Operations/04-compliance-management/annual-compliance-calendar.md', type: 'file' },
          { name: 'board-meetings.md', displayName: humanize('board-meetings.md'), path: '02-COO-Operations/04-compliance-management/board-meetings.md', type: 'file' },
          { name: 'roc-filings.md', displayName: humanize('roc-filings.md'), path: '02-COO-Operations/04-compliance-management/roc-filings.md', type: 'file' },
          { name: 'statutory-registers.md', displayName: humanize('statutory-registers.md'), path: '02-COO-Operations/04-compliance-management/statutory-registers.md', type: 'file' },
        ],
      },
      {
        name: '05-hr-operations',
        displayName: folderDisplayName('05-hr-operations'),
        path: '02-COO-Operations/05-hr-operations',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '02-COO-Operations/05-hr-operations/README.md', type: 'file' },
          { name: 'hiring-compliance.md', displayName: humanize('hiring-compliance.md'), path: '02-COO-Operations/05-hr-operations/hiring-compliance.md', type: 'file' },
          { name: 'payroll-compliance.md', displayName: humanize('payroll-compliance.md'), path: '02-COO-Operations/05-hr-operations/payroll-compliance.md', type: 'file' },
          { name: 'pf-esi-registration.md', displayName: humanize('pf-esi-registration.md'), path: '02-COO-Operations/05-hr-operations/pf-esi-registration.md', type: 'file' },
          { name: 'posh-compliance.md', displayName: humanize('posh-compliance.md'), path: '02-COO-Operations/05-hr-operations/posh-compliance.md', type: 'file' },
        ],
      },
      {
        name: '06-vendor-procurement',
        displayName: folderDisplayName('06-vendor-procurement'),
        path: '02-COO-Operations/06-vendor-procurement',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '02-COO-Operations/06-vendor-procurement/README.md', type: 'file' },
          { name: 'outsourcing-guidelines.md', displayName: humanize('outsourcing-guidelines.md'), path: '02-COO-Operations/06-vendor-procurement/outsourcing-guidelines.md', type: 'file' },
          { name: 'vendor-due-diligence.md', displayName: humanize('vendor-due-diligence.md'), path: '02-COO-Operations/06-vendor-procurement/vendor-due-diligence.md', type: 'file' },
        ],
      },
    ],
  },
  {
    name: '03-CFO-Finance',
    displayName: 'CFO - Finance',
    path: '03-CFO-Finance',
    type: 'folder',
    children: [
      { name: 'README.md', displayName: 'Overview', path: '03-CFO-Finance/README.md', type: 'file' },
      {
        name: '01-banking-accounts',
        displayName: folderDisplayName('01-banking-accounts'),
        path: '03-CFO-Finance/01-banking-accounts',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '03-CFO-Finance/01-banking-accounts/README.md', type: 'file' },
          { name: 'current-account-setup.md', displayName: humanize('current-account-setup.md'), path: '03-CFO-Finance/01-banking-accounts/current-account-setup.md', type: 'file' },
          { name: 'foreign-remittance.md', displayName: humanize('foreign-remittance.md'), path: '03-CFO-Finance/01-banking-accounts/foreign-remittance.md', type: 'file' },
          { name: 'payment-gateway-merchant.md', displayName: humanize('payment-gateway-merchant.md'), path: '03-CFO-Finance/01-banking-accounts/payment-gateway-merchant.md', type: 'file' },
        ],
      },
      {
        name: '02-taxation',
        displayName: folderDisplayName('02-taxation'),
        path: '03-CFO-Finance/02-taxation',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '03-CFO-Finance/02-taxation/README.md', type: 'file' },
          { name: 'gst-compliance.md', displayName: humanize('gst-compliance.md'), path: '03-CFO-Finance/02-taxation/gst-compliance.md', type: 'file' },
          { name: 'income-tax-registration.md', displayName: humanize('income-tax-registration.md'), path: '03-CFO-Finance/02-taxation/income-tax-registration.md', type: 'file' },
          { name: 'startup-tax-exemptions.md', displayName: humanize('startup-tax-exemptions.md'), path: '03-CFO-Finance/02-taxation/startup-tax-exemptions.md', type: 'file' },
          { name: 'tds-tcs-compliance.md', displayName: humanize('tds-tcs-compliance.md'), path: '03-CFO-Finance/02-taxation/tds-tcs-compliance.md', type: 'file' },
          { name: 'transfer-pricing.md', displayName: humanize('transfer-pricing.md'), path: '03-CFO-Finance/02-taxation/transfer-pricing.md', type: 'file' },
        ],
      },
      {
        name: '03-accounting-bookkeeping',
        displayName: folderDisplayName('03-accounting-bookkeeping'),
        path: '03-CFO-Finance/03-accounting-bookkeeping',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '03-CFO-Finance/03-accounting-bookkeeping/README.md', type: 'file' },
          { name: 'accounting-software-setup.md', displayName: humanize('accounting-software-setup.md'), path: '03-CFO-Finance/03-accounting-bookkeeping/accounting-software-setup.md', type: 'file' },
          { name: 'auditor-appointment.md', displayName: humanize('auditor-appointment.md'), path: '03-CFO-Finance/03-accounting-bookkeeping/auditor-appointment.md', type: 'file' },
          { name: 'books-of-accounts.md', displayName: humanize('books-of-accounts.md'), path: '03-CFO-Finance/03-accounting-bookkeeping/books-of-accounts.md', type: 'file' },
        ],
      },
      {
        name: '04-fundraising-readiness',
        displayName: folderDisplayName('04-fundraising-readiness'),
        path: '03-CFO-Finance/04-fundraising-readiness',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '03-CFO-Finance/04-fundraising-readiness/README.md', type: 'file' },
          { name: 'cap-table-management.md', displayName: humanize('cap-table-management.md'), path: '03-CFO-Finance/04-fundraising-readiness/cap-table-management.md', type: 'file' },
          { name: 'due-diligence-preparation.md', displayName: humanize('due-diligence-preparation.md'), path: '03-CFO-Finance/04-fundraising-readiness/due-diligence-preparation.md', type: 'file' },
          { name: 'fundraising-instruments.md', displayName: humanize('fundraising-instruments.md'), path: '03-CFO-Finance/04-fundraising-readiness/fundraising-instruments.md', type: 'file' },
          { name: 'valuation-report.md', displayName: humanize('valuation-report.md'), path: '03-CFO-Finance/04-fundraising-readiness/valuation-report.md', type: 'file' },
        ],
      },
      {
        name: '05-government-incentives',
        displayName: folderDisplayName('05-government-incentives'),
        path: '03-CFO-Finance/05-government-incentives',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '03-CFO-Finance/05-government-incentives/README.md', type: 'file' },
          { name: 'msme-benefits.md', displayName: humanize('msme-benefits.md'), path: '03-CFO-Finance/05-government-incentives/msme-benefits.md', type: 'file' },
          { name: 'startup-india-tax-benefits.md', displayName: humanize('startup-india-tax-benefits.md'), path: '03-CFO-Finance/05-government-incentives/startup-india-tax-benefits.md', type: 'file' },
          { name: 'state-specific-incentives.md', displayName: humanize('state-specific-incentives.md'), path: '03-CFO-Finance/05-government-incentives/state-specific-incentives.md', type: 'file' },
        ],
      },
      {
        name: '06-financial-projections',
        displayName: folderDisplayName('06-financial-projections'),
        path: '03-CFO-Finance/06-financial-projections',
        type: 'folder',
        children: [
          { name: 'README.md', displayName: 'Overview', path: '03-CFO-Finance/06-financial-projections/README.md', type: 'file' },
          { name: 'burn-rate-runway.md', displayName: humanize('burn-rate-runway.md'), path: '03-CFO-Finance/06-financial-projections/burn-rate-runway.md', type: 'file' },
          { name: 'financial-model-template.md', displayName: humanize('financial-model-template.md'), path: '03-CFO-Finance/06-financial-projections/financial-model-template.md', type: 'file' },
        ],
      },
    ],
  },
  {
    name: '04-Pre-Fundraising-Checklist',
    displayName: 'PRE Fundraising Checklist',
    path: '04-Pre-Fundraising-Checklist',
    type: 'folder',
    children: [
      { name: 'README.md', displayName: 'Overview', path: '04-Pre-Fundraising-Checklist/README.md', type: 'file' },
      { name: 'cost-estimation.md', displayName: humanize('cost-estimation.md'), path: '04-Pre-Fundraising-Checklist/cost-estimation.md', type: 'file' },
      { name: 'master-checklist.md', displayName: humanize('master-checklist.md'), path: '04-Pre-Fundraising-Checklist/master-checklist.md', type: 'file' },
      { name: 'timeline-roadmap.md', displayName: humanize('timeline-roadmap.md'), path: '04-Pre-Fundraising-Checklist/timeline-roadmap.md', type: 'file' },
    ],
  },
];
