# Information Technology Act, 2000 and IT Rules Compliance

## Overview

The Information Technology Act, 2000 (IT Act) is India's primary legislation governing electronic commerce, digital signatures, cybercrime, and intermediary liability. For EdTech platforms, compliance with the IT Act and its subordinate rules is essential for legal operation, particularly regarding data security (Section 43A), intermediary safe harbor (Section 79), and cybercrime reporting obligations.

The IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 (amended 2023) impose additional obligations on platforms hosting user-generated content.

## Legal Framework

| Legislation | Relevant Sections/Rules |
|---|---|
| IT Act, 2000 | Sections 43, 43A, 65-67, 69, 72, 79, 85 |
| IT (Reasonable Security Practices and Procedures and Sensitive Personal Data) Rules, 2011 | Rules 3-8 |
| IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 | Rules 3-7 |
| IT (Intermediary Guidelines) Amendment Rules, 2023 | Additional due diligence |
| CERT-In Directions, April 2022 | Cyber incident reporting |

## Official Government Portals

- **MeitY**: [https://www.meity.gov.in](https://www.meity.gov.in)
- **CERT-In**: [https://www.cert-in.org.in](https://www.cert-in.org.in)
- **Cyber Crime Portal**: [https://cybercrime.gov.in](https://cybercrime.gov.in)
- **IT Act Full Text**: [https://www.indiacode.nic.in](https://www.indiacode.nic.in)
- **Intermediary Guidelines**: [https://www.meity.gov.in/intermediary-guidelines](https://www.meity.gov.in/intermediary-guidelines)

## Section 43A - Reasonable Security Practices (SPDI Rules)

### Applicability to EdTech

Section 43A applies to any "body corporate" (including EdTech companies) that possesses, deals with, or handles sensitive personal data or information (SPDI) in a computer resource.

### Sensitive Personal Data/Information (SPDI) - Rule 3

The following categories of data constitute SPDI:
1. Passwords
2. Financial information (bank account, credit/debit card details)
3. Physical, physiological, and mental health condition
4. Sexual orientation
5. Medical records and history
6. Biometric information

**EdTech Context**: Payment information, health declarations (for special needs students), biometric attendance data (if any), and login passwords are SPDI.

### Compliance Steps for Section 43A

1. **Publish Privacy Policy** (Rule 4) - Must be on website/app, covering:
   - Type of personal data collected
   - Purpose of collection and usage
   - Disclosure policies
   - Security practices and procedures
2. **Obtain Consent** (Rule 5) - Before collecting SPDI:
   - Inform purpose of collection
   - Provide option to not provide data
   - Provide option to withdraw consent
3. **Implement Reasonable Security Practices** (Rule 8):
   - Implement ISO 27001 or equivalent security standard
   - OR follow industry-recognized security standards
   - Document comprehensive information security policy
   - Have policy approved by management
4. **Limit Retention** (Rule 5(4)) - Do not retain SPDI longer than necessary
5. **Respond to Grievances** - Designate Grievance Officer with contact details on website

### Penalty for Non-Compliance

Under Section 43A: Compensation to affected persons. No upper limit prescribed in the Act. Courts determine quantum based on:
- Nature of data compromised
- Negligence in implementing security
- Impact on data subjects

## Section 79 - Intermediary Safe Harbor

### Is an EdTech Platform an "Intermediary"?

Under Section 2(1)(w), an intermediary includes any person who on behalf of another receives, stores, or transmits electronic records or provides services related to such records.

**EdTech platforms may qualify as intermediaries if they:**
- Host user-generated content (student submissions, forum posts, reviews)
- Enable communication between users (chat, discussion forums)
- Provide marketplace features (connecting students with tutors)

**EdTech platforms are NOT intermediaries for:**
- Their own original content (courses they create)
- Content they editorially control/modify

### Intermediary Guidelines Compliance (2021 Rules, amended 2023)

#### Due Diligence Requirements (Rule 3):

1. **Terms of Service** - Publish rules and regulations, privacy policy, and user agreement
2. **Inform Users** - Notify users not to host/upload content that:
   - Is defamatory, obscene, invasive of privacy
   - Is harmful to minors
   - Infringes intellectual property
   - Threatens national security
   - Is misleading or deceptive
3. **Content Takedown** - Remove content within:
   - 24 hours for content depicting sexual acts/conduct (upon receipt of court/government order)
   - 72 hours for other content (upon government/court order)
4. **Grievance Officer** - Appoint a Grievance Officer:
   - Indian resident
   - Contact details on website
   - Acknowledge complaints within 24 hours
   - Resolve complaints within 15 days
5. **User Verification** - Enable voluntary verification of user identity
6. **Cooperation** - Assist government agencies within 72 hours of receiving lawful order
7. **Monthly Compliance Report** - If platform has 50 lakh+ registered users:
   - Publish monthly compliance report
   - Include complaints received and actions taken

#### Additional Obligations for Significant Social Media Intermediaries (SSMI):

Applicable if registered users exceed 50 lakh:
- Appoint Chief Compliance Officer (Indian resident)
- Appoint Nodal Contact Person (24x7 coordination with government)
- Appoint Resident Grievance Officer
- Enable first originator tracing for messages (upon court order)
- Deploy technology-based measures for proactive monitoring of specific content types

## CERT-In Reporting Obligations (April 2022 Directions)

### Mandatory Reporting

All service providers, intermediaries, body corporates, and government organizations must:

1. **Report cyber security incidents to CERT-In within 6 hours** of noticing/being informed
2. Reportable incidents include:
   - Data breaches / Data leaks
   - Unauthorized access to IT systems
   - Defacement of websites
   - Malware attacks (ransomware, spyware)
   - Identity theft / phishing attacks
   - DDoS attacks
   - Attacks on critical infrastructure
   - Unauthorized access to social media accounts

### Additional Obligations

1. **Log Retention**: Maintain logs of ICT systems for **180 days** (rolling)
   - Must be maintained within Indian jurisdiction
2. **Time Synchronization**: Synchronize system clocks with NTP servers (NIC or IDRBT or NPL)
3. **Subscriber Information**: VPS/Cloud providers must maintain KYC of subscribers for 5 years after cancellation
4. **Reporting Mechanism**: Report via email to incident@cert-in.org.in or through CERT-In portal

### Penalty for Non-Compliance

Under Section 70B(7): Imprisonment up to 1 year OR fine up to INR 1 lakh OR both

## Cybercrime Provisions Relevant to EdTech

| Section | Offence | Penalty | EdTech Relevance |
|---|---|---|---|
| Section 43 | Unauthorized access/damage to computer | Compensation up to INR 5 crore | Platform hacking |
| Section 66 | Computer-related offences (dishonestly) | 3 years imprisonment + INR 5 lakh fine | Data theft by employees |
| Section 66C | Identity theft | 3 years + INR 1 lakh fine | Fake student accounts |
| Section 67 | Publishing obscene material | 5 years + INR 10 lakh fine | Inappropriate content on forums |
| Section 67B | Child pornography | 7 years + INR 10 lakh fine | Critical for platforms with minors |
| Section 72 | Breach of confidentiality | 2 years + INR 1 lakh fine | Employee data leaks |

## Step-by-Step Compliance Process

### Step 1: Determine Your Classification

1. Identify if you are a "body corporate" under Section 43A -- YES for all companies
2. Determine if you are an "intermediary" under Section 2(1)(w)
3. Check if you qualify as SSMI (50 lakh+ registered users)
4. Classify data you handle (SPDI vs. regular personal data)

### Step 2: Implement Section 43A (SPDI) Compliance

1. Draft and publish a comprehensive Privacy Policy (Rule 4, SPDI Rules 2011)
2. Implement consent mechanism for SPDI collection
3. Implement ISO 27001 or equivalent security standard
4. Document information security practices
5. Conduct annual security audits
6. Appoint Grievance Officer

### Step 3: Implement Intermediary Guidelines Compliance

1. Update Terms of Service with prohibited content list
2. Build content reporting/flagging mechanism
3. Appoint Grievance Officer (name, contact, email on website)
4. Implement takedown workflow (24-hour and 72-hour tracks)
5. Build compliance reporting system (if applicable)
6. Enable user verification (optional for users, mandatory to offer)

### Step 4: Implement CERT-In Compliance

1. Implement 24x7 security monitoring
2. Set up incident detection and response workflow
3. Create CERT-In reporting template (for 6-hour reporting)
4. Configure system logs with 180-day retention
5. Synchronize system clocks with NTP (NIC servers)
6. Train security team on reporting obligations

### Step 5: Security Implementation

1. Implement encryption (TLS 1.2+ for transit, AES-256 for rest)
2. Deploy WAF (Web Application Firewall)
3. Conduct VAPT (Vulnerability Assessment and Penetration Testing) quarterly
4. Implement secure SDLC practices
5. Deploy DDoS protection
6. Implement access controls (RBAC, MFA)
7. Set up security event logging and monitoring (SIEM)

## Key Documents Required

- [ ] Privacy Policy (Section 43A / SPDI Rules compliant)
- [ ] Terms of Service (Intermediary Guidelines compliant)
- [ ] Information Security Policy (ISO 27001 aligned)
- [ ] Grievance Officer appointment and contact details
- [ ] CERT-In incident reporting procedure
- [ ] Log retention policy (180 days minimum)
- [ ] Content moderation policy
- [ ] Takedown request handling procedure
- [ ] Monthly compliance report template (if SSMI)
- [ ] Security audit reports (annual)
- [ ] VAPT reports (quarterly)
- [ ] Data breach notification template

## Estimated Costs

| Item | Cost (Annual) |
|---|---|
| ISO 27001 Certification | INR 3,00,000 - 8,00,000 |
| Security Audit (VAPT) | INR 1,00,000 - 3,00,000 per quarter |
| WAF / DDoS Protection | INR 50,000 - 3,00,000 |
| SIEM Solution | INR 2,00,000 - 10,00,000 |
| Legal compliance review | INR 1,00,000 - 3,00,000 |
| Grievance Officer (dedicated) | INR 8,00,000 - 15,00,000 |

## Important Notes for EdTech Startups

1. **CERT-In 6-Hour Rule**: The 6-hour reporting window is extremely tight. Implement automated incident detection and have pre-drafted reporting templates ready.
2. **Log Retention Costs**: 180-day log retention can be expensive for platforms with high traffic. Budget for log management infrastructure early.
3. **Section 67B (Child Content)**: EdTech platforms with minors must implement proactive content scanning for CSAM (Child Sexual Abuse Material) in user-generated areas.
4. **Grievance Officer**: Must be a real person (not a bot/email alias). Contact details must be prominently displayed. Acknowledge within 24 hours.
5. **Safe Harbor Conditions**: If your platform loses intermediary safe harbor (e.g., by not following takedown orders), you become directly liable for hosted content.
6. **DPDP Act Transition**: Once DPDP Act Rules are notified, some SPDI Rules provisions may be superseded. Monitor MeitY notifications.
7. **Platform vs. Publisher**: If you editorially modify or curate content (not just host it), you may be treated as a publisher, not intermediary. This affects liability.

## Cross-References

- [DPDP Act Compliance](./dpdp-act-compliance.md) - Comprehensive data protection under DPDP Act
- [Privacy Policy and Terms](./privacy-policy-terms.md) - Drafting compliant privacy policies
- [Copyright Protection](../02-intellectual-property/copyright-protection.md) - Content takedown for IP infringement
- [Consumer Protection EdTech](../06-edtech-specific-regulations/consumer-protection-edtech.md) - Consumer grievance mechanisms
