# Vendor Due Diligence for EdTech Companies

## Overview

Vendor due diligence is a systematic process for evaluating and monitoring third-party service providers, suppliers, and technology partners. For EdTech startups, this is particularly critical because vendors often process student personal data, host educational content, and provide critical infrastructure. Under the Digital Personal Data Protection Act, 2023 (DPDP Act), data fiduciaries (your company) remain responsible for data processed by data processors (vendors). Robust vendor due diligence protects the company from regulatory penalties, data breaches, operational disruptions, and reputational damage.

## Legal Framework

- **Digital Personal Data Protection Act, 2023 (DPDP Act)**
  - Section 8(4) - Data Fiduciary must implement appropriate technical and organizational measures
  - Section 8(7) - Data Processor obligations (must process only as per contract)
  - Section 9 - Additional obligations for processing children's data
  - Section 15 - Breach notification obligations
- **Information Technology Act, 2000**
  - Section 43A - Compensation for failure to protect data
  - Section 72A - Punishment for breach of confidentiality
- **IT (Reasonable Security Practices and Procedures and Sensitive Personal Data) Rules, 2011**
  - Rule 5 - Collection and disclosure of sensitive personal data
  - Rule 8 - Reasonable security practices (ISO 27001 or equivalent)
- **CERT-In Directions, April 2022** - Incident reporting obligations extend to vendor systems
- **Indian Contract Act, 1872** - Contractual obligations and indemnity
- **Companies Act, 2013, Section 188** - Related party transaction provisions (if vendor is related party)

## Relevant Government Portals

| Portal | URL | Relevance |
|--------|-----|-----------|
| CERT-In | [https://www.cert-in.org.in](https://www.cert-in.org.in) | Incident reporting for vendor breaches |
| MeitY | [https://www.meity.gov.in](https://www.meity.gov.in) | DPDP Act implementation |
| GeM (Government e-Marketplace) | [https://gem.gov.in](https://gem.gov.in) | Government vendor standards reference |
| STQC (Standardisation Testing) | [https://www.stqc.gov.in](https://www.stqc.gov.in) | Quality certification for IT vendors |
| BIS (Bureau of Indian Standards) | [https://www.bis.gov.in](https://www.bis.gov.in) | Standards compliance verification |

## Vendor Categories for EdTech

### Category 1: Critical Technology Vendors
| Vendor Type | Examples | Risk Level |
|-------------|----------|------------|
| Cloud Hosting | AWS, Azure, GCP | High |
| Learning Management System | Custom/Third-party LMS | High |
| Video Hosting/Streaming | Vimeo, Mux, Cloudflare Stream | High |
| Payment Gateway | Razorpay, Cashfree, PayU | High |
| Database/Analytics | MongoDB Atlas, Mixpanel | High |

### Category 2: Content and Education Vendors
| Vendor Type | Examples | Risk Level |
|-------------|----------|------------|
| Content Creators/SMEs | Freelance educators, writers | Medium-High |
| Animation/Video Production | Creative agencies | Medium |
| Translation/Localization | Language service providers | Medium |
| Assessment Engine | Third-party quiz/exam platforms | Medium-High |

### Category 3: Operational Vendors
| Vendor Type | Examples | Risk Level |
|-------------|----------|------------|
| HR/Payroll Software | Greythr, Razorpay Payroll | Medium |
| Communication Tools | Slack, Zoom, Google Workspace | Medium |
| Customer Support | Freshdesk, Zendesk, outsourced CS | Medium-High |
| Marketing/CRM | HubSpot, Mailchimp | Medium |
| Legal/Compliance | Law firms, CS firms, CA firms | Low-Medium |

### Category 4: Support Services
| Vendor Type | Examples | Risk Level |
|-------------|----------|------------|
| Office Infrastructure | Landlords, utilities | Low |
| Travel/Logistics | Travel agencies | Low |
| Recruitment | Staffing agencies | Low-Medium |
| Insurance | General/Group insurance providers | Low |

## Vendor Evaluation Framework

### Technical Evaluation Criteria

| Criterion | Weight | Assessment Method |
|-----------|--------|-------------------|
| Security Certifications (ISO 27001, SOC 2) | High | Request certificate/report |
| Data Encryption (at rest and in transit) | High | Technical assessment |
| Access Controls and Authentication | High | Security questionnaire |
| Uptime/Availability SLA | High | Review SLA documentation |
| Scalability | Medium | Architecture review |
| Disaster Recovery / BCP | High | DR plan review |
| API Security | Medium | Technical review |
| Compliance with Indian regulations | High | Compliance attestation |
| Penetration Testing History | Medium | Request recent reports |
| Incident Response Capability | High | IR plan review |

### Business Evaluation Criteria

| Criterion | Weight | Assessment Method |
|-----------|--------|-------------------|
| Financial Stability | High | Financial statements / D&B report |
| Market Reputation | Medium | References + online research |
| Client References | Medium | Direct contact with references |
| Pricing Competitiveness | Medium | Comparative analysis |
| Contract Flexibility | Medium | Terms negotiation |
| Exit/Transition Support | High | Contractual provisions |
| Insurance Coverage | Medium | Certificate of Insurance |
| Sub-contractor Management | High | Sub-processor disclosure |

### Data Protection Assessment

| Criterion | Requirement | DPDP Act Reference |
|-----------|-------------|-------------------|
| Data Processing Agreement (DPA) | Mandatory for all vendors processing personal data | Section 8(7) |
| Purpose Limitation | Vendor must process data only for specified purpose | Section 4 |
| Data Minimization | Vendor should not retain more data than necessary | Section 6 |
| Data Localization | Check if data is stored/processed in India | Section 16 |
| Breach Notification | Vendor must notify within hours of detecting breach | Section 15 |
| Sub-Processor Management | Vendor must disclose and manage sub-processors | DPA clause |
| Right to Audit | Company must retain right to audit vendor | DPA clause |
| Data Return/Deletion | Clear process at contract end | Section 8 |
| Children's Data | Additional safeguards if vendor processes children's data | Section 9 |

## Step-by-Step Due Diligence Process

### Step 1: Vendor Identification and Shortlisting
1. Define specific requirements and scope
2. Identify potential vendors (minimum 3 for comparison)
3. Preliminary screening (basic capability check)
4. Request proposals (RFP/RFQ)

### Step 2: Initial Assessment
1. Send Vendor Assessment Questionnaire (VAQ)
2. Request certifications and compliance documents:
   - ISO 27001 certificate
   - SOC 2 Type II report (under NDA)
   - DPDP Act compliance attestation
   - Insurance certificates (cyber insurance, professional indemnity)
3. Financial assessment (credit reports, financial statements)
4. Reference checks (minimum 2-3 client references)

### Step 3: Deep-Dive Evaluation
1. **Technical Assessment**: Architecture review, security controls, API documentation
2. **Data Flow Mapping**: Understand where and how your data will be processed
3. **Sub-Processor Identification**: List all sub-processors who will access your data
4. **Site Visit/Virtual Tour**: For critical vendors (hosting, content storage)
5. **Proof of Concept (PoC)**: Technical trial for technology vendors

### Step 4: Risk Scoring and Classification
1. Score each criterion (1-5 scale)
2. Apply weights based on vendor category
3. Calculate overall risk score
4. Classify: Low Risk / Medium Risk / High Risk / Critical Risk
5. Determine approval level based on risk:
   - Low Risk: Manager approval
   - Medium Risk: Department head approval
   - High Risk: CTO/COO approval
   - Critical Risk: Board/CEO approval

### Step 5: Contract Negotiation
1. Negotiate commercial terms (pricing, payment schedule)
2. Include Data Processing Agreement (DPA) as schedule
3. Define SLA with penalties for non-compliance
4. Include indemnity clauses for data breaches
5. Define exit/transition terms
6. Include audit rights
7. Include sub-processor consent mechanism

### Step 6: Onboarding
1. Execute contract
2. Set up access controls (minimum privilege principle)
3. Conduct integration testing
4. Establish communication channels
5. Document vendor in vendor register
6. Set monitoring and review schedule

### Step 7: Ongoing Monitoring
1. Periodic reviews (quarterly for critical, annually for others)
2. SLA compliance tracking
3. Security posture reassessment (annual SOC 2/ISO 27001 renewal)
4. Incident log review
5. Financial health monitoring
6. Sub-processor change notifications

## Data Processing Agreement (DPA) Requirements

### Mandatory Clauses Under DPDP Act

| Clause | Requirement |
|--------|-------------|
| Scope and Purpose | Clear definition of what data is processed and why |
| Duration | How long processing will continue |
| Data Types | Categories of personal data processed |
| Data Subject Categories | Who the data belongs to (students, parents, employees) |
| Processing Instructions | Vendor can only process as per company's instructions |
| Confidentiality | Vendor staff must be bound by confidentiality |
| Security Measures | Specific technical and organizational measures |
| Sub-Processing | Prior written consent required; flow-down of obligations |
| Data Subject Rights | Vendor must assist in responding to data principal rights |
| Breach Notification | Timeline and process (within hours, not days) |
| Return/Deletion | Upon contract termination or company's request |
| Audit Rights | Company can audit or appoint auditor |
| Cross-Border Transfer | Only to non-restricted countries |
| Indemnity | Vendor indemnifies for breaches caused by vendor |
| Insurance | Minimum cyber insurance requirement |

## SLA Frameworks

### Critical Cloud/Hosting Vendor SLA

| Metric | Target | Measurement | Penalty |
|--------|--------|-------------|---------|
| Uptime | 99.9% (8.76 hours/year max downtime) | Monthly calculation | Service credits (10-30%) |
| Response Time (P1) | 15 minutes | From ticket creation | Credit per breach |
| Resolution Time (P1) | 4 hours | From acknowledgment | Credit per hour exceeded |
| Data Backup | Daily + 30-day retention | Verified monthly | Termination right |
| Breach Notification | Within 2 hours | From detection | Material breach |
| Scheduled Maintenance | 48-hour advance notice | Written notification | Service credit if unscheduled |

### Content Provider SLA

| Metric | Target | Measurement | Penalty |
|--------|--------|-------------|---------|
| Delivery Timeline | As per milestone plan | Per content piece | Payment reduction |
| Quality Score | Minimum 80% on quality checklist | Per delivery | Rework at vendor cost |
| Revision Turnaround | 48 hours for minor, 5 days for major | From feedback | Payment adjustment |
| Plagiarism | 0% plagiarism | Tool verification (Turnitin) | Contract termination |
| IP Clearance | 100% original or licensed content | Certificate of originality | Indemnity triggered |

## Vendor Risk Assessment

### Risk Matrix

| Probability / Impact | Low Impact | Medium Impact | High Impact | Critical Impact |
|---------------------|-----------|--------------|------------|-----------------|
| **High Probability** | Medium | High | Critical | Critical |
| **Medium Probability** | Low | Medium | High | Critical |
| **Low Probability** | Low | Low | Medium | High |

### Risk Mitigation Strategies

| Risk Level | Mitigation |
|-----------|-----------|
| Critical | Board-level approval, quarterly review, mandatory insurance, multi-vendor strategy |
| High | Senior management approval, semi-annual review, contractual protections |
| Medium | Department-level approval, annual review, standard SLA |
| Low | Manager approval, periodic check-in, basic contract |

## Data Breach Notification Chain

### Vendor Detects Breach
1. Vendor notifies Company IC (Incident Contact) within 2 hours
2. Company assesses severity within 4 hours
3. If personal data affected, Company notifies CERT-In within 6 hours
4. Company notifies Data Protection Board as per DPDP Act rules
5. Company notifies affected Data Principals (individuals) without unreasonable delay
6. Post-incident review within 14 days

## Documents Required

| Document | From Vendor | Purpose |
|----------|------------|---------|
| ISO 27001 Certificate | Security certification | Due diligence |
| SOC 2 Type II Report | Controls assurance | Due diligence (under NDA) |
| Financial Statements (2 years) | Financial health | Risk assessment |
| Insurance Certificates | Coverage verification | Risk mitigation |
| Data Flow Diagram | Processing transparency | DPDP compliance |
| Sub-Processor List | Third-party transparency | Consent/approval |
| Security Questionnaire (completed) | Self-assessment | Due diligence |
| Penetration Test Summary | Security posture | Technical assessment |
| Business Continuity Plan | Resilience | Risk assessment |
| Reference Letters | Performance history | Validation |

## Estimated Timelines

| Activity | Duration |
|----------|----------|
| RFP/RFQ Process | 2-4 weeks |
| Vendor Assessment | 1-3 weeks (per vendor) |
| Contract Negotiation | 2-4 weeks |
| Legal Review | 1-2 weeks |
| Onboarding | 1-4 weeks |
| Total End-to-End | 6-12 weeks (for critical vendors) |
| Ongoing Review Cycle | Quarterly (critical) / Annually (others) |

## EdTech-Specific Considerations

1. **Children's Data Processing**: Any vendor processing data of users under 18 must have additional safeguards per DPDP Act Section 9 - verifiable parental consent, no behavioral targeting, age-appropriate processing
2. **Content IP Ownership**: Clearly define ownership of educational content created by vendors - work-for-hire vs. licensing models
3. **Academic Integrity**: Assessment/proctoring vendors must maintain high confidentiality for exam content
4. **Accessibility Compliance**: Content vendors must deliver accessible content (WCAG 2.1 compliant) for inclusive EdTech
5. **Multi-Language Content**: Localization vendors require clear quality benchmarks and cultural sensitivity guidelines
6. **Live Session Vendors**: Video conferencing/webinar platforms for live classes need recording consent, data retention, and access controls
7. **AI/ML Vendors**: If using AI for adaptive learning, ensure vendor's AI does not introduce bias and complies with responsible AI guidelines

## Important Notes

- DPDP Act makes the Data Fiduciary (your company) liable even for vendor (Data Processor) failures
- Vendor due diligence is not a one-time exercise - continuous monitoring is required
- Maintain a Vendor Register with risk ratings, review dates, and contract expiry alerts
- Include "change of control" clause in contracts - if vendor is acquired, you get exit rights
- Sub-processor changes require prior written consent - include in DPA
- Cyber insurance should cover third-party (vendor-caused) breaches
- In case of vendor breach affecting your users, YOUR company is responsible for notification to authorities and data principals

## Cross-References

- [Security Certifications](../03-technology-infrastructure/security-certifications.md) - Vendor security assessment criteria
- [Outsourcing Guidelines](./outsourcing-guidelines.md) - Detailed outsourcing framework
- [Domain and Hosting Setup](../03-technology-infrastructure/domain-hosting-setup.md) - Cloud vendor selection
- [Payment Gateway Integration](../03-technology-infrastructure/payment-gateway-integration.md) - Payment vendor compliance
- [DPDP Compliance](../../01-CLO-Legal/03-data-privacy/dpdp-compliance.md) - Data protection framework
