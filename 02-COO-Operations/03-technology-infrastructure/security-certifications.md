# Security Certifications and Compliance

## Overview

For EdTech startups handling sensitive student data, payment information, and educational records, security certifications serve both as compliance obligations and trust signals to institutions, parents, and investors. This document covers ISO 27001 certification, SOC 2 compliance, CERT-In mandatory requirements, and security audit obligations under Indian law. The CERT-In 6-hour incident reporting rule (April 2022 directions) makes security preparedness non-negotiable for all Indian technology companies.

## Legal Framework

- **Information Technology Act, 2000**
  - Section 43A - Compensation for failure to protect data
  - Section 70B - Indian Computer Emergency Response Team (CERT-In)
  - Section 72A - Punishment for disclosure of personal information
- **IT (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011** - Rule 8 mandates reasonable security practices
- **CERT-In Directions dated April 28, 2022** - Mandatory incident reporting and security measures
- **Digital Personal Data Protection Act, 2023** - Section 8(4) mandates reasonable security safeguards
- **RBI Master Direction on Information Security** - For companies handling payments
- **ISO/IEC 27001:2022** - International standard for Information Security Management Systems (ISMS)

## CERT-In Compliance (Mandatory for ALL Companies)

### CERT-In Directions (April 28, 2022) - Key Requirements

**Official Reference**: [https://www.cert-in.org.in](https://www.cert-in.org.in)

#### 1. Incident Reporting - 6-Hour Rule
Any cyber security incident MUST be reported to CERT-In within 6 hours of becoming aware of it.

**Reportable Incidents Include:**
- Unauthorized access to systems
- Data breaches
- Ransomware attacks
- DDoS attacks
- Website defacement
- Malware deployment
- Identity theft/phishing attacks
- Attacks on critical infrastructure
- Fake mobile apps
- Unauthorized access to social media accounts

**Reporting Portal**: [https://www.cert-in.org.in/Incident.jsp](https://www.cert-in.org.in/Incident.jsp)

#### 2. Log Retention - 180 Days
- All ICT system logs must be maintained for a rolling period of 180 days
- Logs must be maintained within Indian jurisdiction
- Must be provided to CERT-In upon request

#### 3. Time Synchronization
- All ICT systems must be synchronized to Network Time Protocol (NTP) servers of NIC or NPL
- Or to NTP servers traceable to these sources
- NTP Server: [https://ntp.org.in](https://ntp.org.in)

#### 4. Subscriber/Customer Information (for Service Providers)
- Maintain accurate subscriber/customer registration data for at least 5 years
- Even after cancellation or withdrawal of registration

#### 5. KYC for Virtual Asset/VPN Providers
- If your EdTech uses VPN services, ensure your provider maintains KYC records

### CERT-In Compliance Step-by-Step

1. **Designate a Point of Contact (PoC)**: Appoint a CISO or security officer as CERT-In PoC
2. **Register with CERT-In**: Submit PoC details to CERT-In
3. **Set Up Logging Infrastructure**: Configure centralized log management (SIEM) with 180-day retention
4. **Configure NTP Sync**: Point all servers to NIC/NPL NTP servers
5. **Create Incident Response Plan**: Document 6-hour reporting procedure
6. **Train Team**: Ensure team knows what constitutes a reportable incident
7. **Conduct Drills**: Quarterly incident response drills

## ISO 27001 Certification

### What Is ISO 27001?
ISO/IEC 27001:2022 is the international standard for Information Security Management Systems (ISMS). It provides a systematic approach to managing sensitive information through risk management processes.

### Why EdTech Companies Need ISO 27001
- Demonstrates security commitment to schools and institutions (B2B trust)
- Required by many government and large enterprise contracts
- Under IT Rules 2011, Rule 8(2), ISO 27001 certification is one way to demonstrate "reasonable security practices"
- Increasingly required by investors during due diligence
- Competitive differentiator in EdTech marketplace

### Step-by-Step Certification Process

#### Phase 1: Gap Assessment (Weeks 1-4)
1. Hire an ISO 27001 consultant or internal ISMS lead
2. Conduct gap analysis against ISO 27001:2022 controls (Annex A - 93 controls in 4 domains)
3. Define ISMS scope (which systems, processes, locations)
4. Document current state vs. required state

#### Phase 2: ISMS Implementation (Weeks 5-16)
1. Establish Information Security Policy
2. Conduct Risk Assessment (identify assets, threats, vulnerabilities)
3. Create Risk Treatment Plan
4. Implement controls for all applicable Annex A requirements
5. Create/update documentation:
   - Information Security Policy
   - Risk Assessment Methodology
   - Statement of Applicability (SoA)
   - Risk Treatment Plan
   - Incident Management Procedure
   - Business Continuity Plan
   - Access Control Policy
   - Acceptable Use Policy
   - Data Classification Policy

#### Phase 3: Internal Audit (Weeks 17-18)
1. Conduct internal audit of the ISMS
2. Identify non-conformities
3. Implement corrective actions
4. Management review meeting

#### Phase 4: Certification Audit (Weeks 19-22)
1. **Stage 1 Audit**: Documentation review by certification body
2. **Stage 2 Audit**: On-site assessment of ISMS implementation
3. Address any non-conformities raised
4. Certification body issues ISO 27001 certificate

#### Phase 5: Maintenance (Ongoing)
1. Annual surveillance audits (Years 1 and 2)
2. Re-certification audit every 3 years
3. Continuous improvement of ISMS

### Certification Bodies in India
- BSI (British Standards Institution)
- TUV (Technical Inspection Association)
- Bureau Veritas
- SGS
- DNV (Det Norske Veritas)
- IRQS (Indian Register Quality Systems)

## SOC 2 Compliance

### What Is SOC 2?
SOC 2 (System and Organization Controls 2) is an auditing framework by AICPA focused on Trust Service Criteria: Security, Availability, Processing Integrity, Confidentiality, and Privacy.

### SOC 2 Type I vs. Type II
| Aspect | Type I | Type II |
|--------|--------|---------|
| Scope | Design of controls at a point in time | Operating effectiveness over a period (typically 6-12 months) |
| Duration | 1-3 months | 6-12 months observation + audit |
| Cost | Lower | Higher |
| Value | Initial compliance | Ongoing assurance |
| Recommendation for EdTech | Start here | Progress to Type II |

### When EdTech Companies Need SOC 2
- Selling to US/international enterprise clients
- Processing payment information
- Storing student data for institutional clients
- When institutional clients require third-party assurance

### SOC 2 Process
1. Define scope and applicable Trust Service Criteria
2. Implement required controls
3. Engage a CPA firm (Big 4 or specialized firms)
4. Observation period (Type II: minimum 6 months)
5. Auditor testing and report issuance
6. Share report with clients under NDA

## Security Audit Requirements Under IT Rules 2011

### Rule 8 - Reasonable Security Practices
- Companies handling SPDI (Sensitive Personal Data or Information) must implement "reasonable security practices"
- ISO 27001 certification is one accepted standard
- Alternatively, codes of best practices approved by the Central Government
- Annual security audit by independent auditor recommended

### Mandatory Audit for Intermediaries
- If your EdTech platform qualifies as an "intermediary" (hosting user content, forums, etc.)
- Annual compliance audit under IT (Intermediary Guidelines) Rules, 2021
- Report to be maintained and made available to government on request

## Vulnerability Disclosure Policy

### Requirements
- CERT-In directions recommend a responsible disclosure policy
- Provide a channel for security researchers to report vulnerabilities
- Acknowledge and remediate within reasonable timeframe
- Consider a bug bounty program for mature platforms

### Implementation Steps
1. Create security.txt file at /.well-known/security.txt (RFC 9116)
2. Publish Vulnerability Disclosure Policy on website
3. Set up security@company.com for reports
4. Define SLAs for acknowledgment (24 hours) and fix (based on severity)
5. Consider platforms like HackerOne or Bugcrowd for managed programs

## Penetration Testing Requirements

### When Required
- Before going live with a production system handling personal data
- Annually thereafter (as per ISO 27001 / CERT-In best practices)
- After major infrastructure changes
- Before SOC 2 audit period
- When handling payment data (PCI-DSS requirement)

### Types of Testing
| Test Type | Scope | Frequency |
|-----------|-------|-----------|
| Network Penetration Test | External-facing infrastructure | Annually |
| Web Application Penetration Test | Web application and APIs | Annually + after major releases |
| Mobile Application Security Test | iOS/Android apps | Annually + after major releases |
| Social Engineering Test | Employee awareness | Annually |
| Red Team Exercise | Full-scope adversary simulation | Biannually (for mature orgs) |

## Documents Required

| Document | Purpose |
|----------|---------|
| ISMS Policy Documents | ISO 27001 certification |
| Risk Assessment Report | ISO 27001 / SOC 2 |
| Statement of Applicability | ISO 27001 certification |
| Incident Response Plan | CERT-In compliance |
| Business Continuity Plan | ISO 27001 / Business resilience |
| Penetration Test Reports | Audit evidence |
| Log Retention Configuration | CERT-In 180-day compliance |
| NTP Configuration Evidence | CERT-In compliance |
| PoC Registration with CERT-In | Mandatory registration |
| Vulnerability Disclosure Policy | Best practice / compliance |

## Estimated Timelines and Costs

| Certification/Compliance | Timeline | Cost (Approximate) |
|-------------------------|----------|-------------------|
| CERT-In Compliance Setup | 2-4 weeks | INR 2-5 Lakh (tools + consulting) |
| ISO 27001 (Gap to Certification) | 4-6 months | INR 5-15 Lakh (consulting + audit) |
| ISO 27001 Annual Surveillance | 1-2 weeks | INR 2-4 Lakh |
| SOC 2 Type I | 3-4 months | INR 10-25 Lakh (audit fees) |
| SOC 2 Type II | 9-12 months | INR 15-35 Lakh (audit fees) |
| Penetration Testing | 2-4 weeks | INR 2-8 Lakh per engagement |
| SIEM/Log Management Setup | 2-4 weeks | INR 1-5 Lakh/month (depending on scale) |

## EdTech-Specific Considerations

1. **Children's Data**: EdTech platforms handling data of children (under 18) face heightened obligations under DPDP Act Section 9 - security measures must be commensurate with the sensitivity
2. **Exam Integrity**: Online examination systems need additional security controls (anti-cheating, proctoring data protection, result integrity)
3. **Content Protection**: DRM and access control for paid educational content
4. **Multi-Tenant Security**: If serving multiple institutions, ensure tenant isolation and data segregation
5. **Third-Party Integrations**: Security assessment of LMS plugins, video platforms, payment gateways
6. **Academic Records**: Student grades and certifications are sensitive - consider encryption at rest and in transit
7. **Proctoring Privacy**: If using AI proctoring, ensure DPDP Act compliance for biometric/video data

## Important Notes

- CERT-In 6-hour reporting is MANDATORY - there is no turnover or size threshold
- Failure to comply with CERT-In directions can lead to imprisonment up to 1 year and/or fine up to INR 1 Lakh under Section 70B(7) of IT Act
- ISO 27001 certification does not guarantee immunity from liability - it demonstrates "reasonable practices"
- Security is a continuous process, not a one-time certification
- Document everything - in case of a breach, documented security practices help demonstrate due diligence under Section 43A

## Cross-References

- [Domain and Hosting Setup](./domain-hosting-setup.md) - Infrastructure security baseline
- [Payment Gateway Integration](./payment-gateway-integration.md) - PCI-DSS requirements
- [DPDP Compliance](../../01-CLO-Legal/03-data-privacy/dpdp-compliance.md) - Data protection obligations
- [Vendor Due Diligence](../06-vendor-procurement/vendor-due-diligence.md) - Third-party security assessment
- [Annual Compliance Calendar](../04-compliance-management/annual-compliance-calendar.md) - Audit schedules
