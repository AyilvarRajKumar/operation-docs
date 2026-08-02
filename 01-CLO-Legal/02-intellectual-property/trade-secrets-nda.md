# Trade Secrets and Non-Disclosure Agreements (NDAs)

## Overview

For EdTech companies, trade secrets protect proprietary algorithms, content curation methodologies, adaptive learning models, assessment frameworks, and business strategies that derive value from being kept confidential. Unlike patents, trade secrets require no registration and can potentially last indefinitely, but they require active measures to maintain secrecy.

India does not have a standalone trade secrets statute. Protection is derived from the Indian Contract Act, 1872 (contract-based), common law principles of equity and confidence, and specific provisions of the IT Act, 2000.

## Legal Framework

| Source of Law | Relevant Provisions |
|---|---|
| Indian Contract Act, 1872 | Sections 27, 73, 74 (restraint of trade, damages) |
| IT Act, 2000 | Section 43 (unauthorized access), Section 72 (breach of confidentiality) |
| Specific Relief Act, 1963 | Section 36-42 (injunctions) |
| Companies Act, 2013 | Section 128 (books of account confidentiality) |
| Common Law | Breach of confidence, fiduciary duty |
| TRIPS Agreement | Article 39 (undisclosed information) |

## Official References

- **Indian Contract Act**: [https://www.indiacode.nic.in](https://www.indiacode.nic.in)
- **IT Act, 2000**: [https://www.meity.gov.in](https://www.meity.gov.in)
- **WIPO Trade Secrets**: [https://www.wipo.int/tradesecrets/en/](https://www.wipo.int/tradesecrets/en/)

## What Qualifies as a Trade Secret in EdTech

For information to qualify as a protectable trade secret, it must:

1. **Be Secret** -- Not generally known to or ascertainable by the public
2. **Have Commercial Value** -- Derives economic value from its secrecy
3. **Be Subject to Reasonable Steps** -- Owner takes active measures to keep it secret

### EdTech Trade Secret Examples

| Category | Examples |
|---|---|
| Algorithms | Adaptive learning algorithms, recommendation engines, content personalization logic |
| Data & Analytics | Student performance models, engagement metrics, proprietary datasets |
| Business Information | Pricing strategies, customer lists, vendor terms, growth playbooks |
| Content Methodology | Unique pedagogy frameworks, assessment design methodology |
| Technical Know-How | Deployment architecture, scaling strategies, performance optimizations |
| AI/ML Models | Trained model weights, feature engineering approaches, training data curation |

## Step-by-Step Process for Trade Secret Protection

### Step 1: Identify and Classify Confidential Information

1. Conduct an audit of all proprietary information
2. Classify information into tiers:
   - **Tier 1 (Highly Confidential)**: Core algorithms, ML models, encryption keys
   - **Tier 2 (Confidential)**: Business strategies, financial projections, customer data
   - **Tier 3 (Internal)**: Internal processes, meeting notes, employee data
3. Document the classification in an Information Security Policy
4. Assign ownership (data owner) for each category

### Step 2: Implement Physical and Technical Safeguards

1. **Access Control**: Role-based access to confidential information (need-to-know basis)
2. **Encryption**: Encrypt confidential files at rest and in transit
3. **Code Repository**: Private repositories with branch protection and audit logs
4. **Network Security**: VPN, firewalls, DLP (Data Loss Prevention) tools
5. **Device Management**: MDM solutions for employee devices
6. **Visitor Policies**: NDAs before facility access; no photography policy

### Step 3: Implement Contractual Safeguards

Draft and execute the following agreements:

#### A. Employee NDA and Confidentiality Agreement

Every employee must sign:
1. **Confidentiality Obligation**: Agreement not to disclose proprietary information
2. **IP Assignment Clause**: All IP created during employment belongs to company (Section 17, Copyright Act)
3. **Return of Materials**: Obligation to return all materials upon exit
4. **Survival Clause**: Confidentiality obligations survive termination (typically 2-5 years)
5. **Non-Solicitation**: Cannot solicit company's employees/clients (valid under Indian law if reasonable)

**Note on Non-Compete (Section 27, Indian Contract Act):**
- Post-employment non-compete clauses are generally VOID under Section 27
- During employment, non-compete is enforceable
- Alternative: Use non-solicitation + confidentiality clauses (generally enforceable)
- Garden leave clauses may be used as a workaround

#### B. Contractor/Vendor NDA

For every external party accessing confidential information:
1. Define scope of confidential information shared
2. Purpose limitation (use only for the specific project)
3. Duration of obligation (typically 3-5 years post-engagement)
4. Return/destruction of information upon completion
5. No reverse engineering clause
6. Injunctive relief provision
7. Indemnification for breach

#### C. Mutual NDA (for business partnerships, investors)

For discussions with potential investors, partners, or acquirers:
1. Mutual obligations (both parties protect each other's information)
2. Carve-outs: information already public, independently developed, legally obtained from third parties
3. Permitted disclosures: to advisors, legal counsel (under similar confidentiality)
4. Duration: typically 2-3 years
5. Governing law and jurisdiction clause

### Step 4: NDA Drafting - Essential Clauses

A comprehensive NDA for an EdTech company must include:

1. **Parties**: Full legal names, CIN, registered addresses
2. **Definition of Confidential Information**: Broad but specific
   - Include: algorithms, source code, ML models, training data, business plans, customer lists, financial data, methodologies, content frameworks
   - Exclude: publicly available information, information received from third parties, independently developed information
3. **Obligations of Receiving Party**:
   - Not to disclose to any third party
   - Not to use except for the defined purpose
   - To protect with at least the same degree of care as own confidential information
   - To limit access to only those who need to know
4. **Term and Survival**:
   - Agreement term: duration of relationship
   - Survival of confidentiality: 2-5 years post-termination
   - For trade secrets: obligations survive as long as information remains secret
5. **Return/Destruction**:
   - Upon termination or request, return or destroy all confidential materials
   - Certify destruction in writing
6. **Remedies for Breach**:
   - Acknowledge irreparable harm, entitling injunctive relief
   - Liquidated damages clause (Section 74, Indian Contract Act)
   - Indemnification
7. **Exceptions**:
   - Disclosure required by law/court order (with prior notice to discloser)
   - Information that becomes public through no fault of receiving party
8. **Governing Law**: Indian law; jurisdiction of specific courts
9. **Dispute Resolution**: Arbitration clause under Arbitration & Conciliation Act, 1996

### Step 5: Implement Exit Procedures

When an employee or contractor relationship ends:

1. Conduct exit interview reminding of confidentiality obligations
2. Revoke all access (email, code repos, cloud services, VPN) immediately
3. Collect all company devices and materials
4. Obtain signed acknowledgment of ongoing confidentiality obligations
5. Retain proof of NDA execution and exit acknowledgment
6. For key personnel: conduct knowledge transfer under supervision

### Step 6: Monitor and Enforce

1. Set up Google Alerts for proprietary terminology used by competitors
2. Monitor ex-employee activities on LinkedIn for potential violations
3. Periodically audit access logs to confidential systems
4. Conduct annual security training for employees
5. Maintain breach response plan

## Remedies for Trade Secret Misappropriation

| Remedy | Legal Basis | Application |
|---|---|---|
| Injunction | Specific Relief Act, 1963, Sections 36-42 | Prevent further disclosure |
| Damages | Indian Contract Act, 1872, Section 73 | Compensatory damages for loss |
| Account of Profits | Equity jurisdiction | Recover profits made by infringer |
| Criminal Action | IT Act, 2000, Section 43/66 | For unauthorized computer access |
| Criminal Breach of Trust | IPC Section 405-409 / BNS equivalent | If fiduciary relationship exists |

## Key Documents Required

- [ ] Information Classification Policy document
- [ ] Employee NDA/Confidentiality Agreement template
- [ ] Contractor/Vendor NDA template
- [ ] Mutual NDA template (for investors/partners)
- [ ] Exit Interview Checklist with acknowledgment form
- [ ] Information Security Policy
- [ ] Access Control Matrix
- [ ] Invention Disclosure Forms
- [ ] IP Assignment Agreement (separate from employment agreement)

## Estimated Costs

| Item | Cost |
|---|---|
| NDA Template Drafting (by lawyer) | INR 10,000 - 30,000 |
| Information Security Audit | INR 50,000 - 2,00,000 |
| DLP Tools (annual) | INR 1,00,000 - 5,00,000 |
| Legal action for breach (litigation) | INR 2,00,000 - 10,00,000+ |
| Arbitration for breach | INR 1,00,000 - 5,00,000 |

## Important Notes for EdTech Startups

1. **NDA Before Everything**: Never share your algorithm, business model, or content methodology without an executed NDA -- not even with investors (reputable VCs will sign NDAs for technical details).
2. **Section 27 Limitation**: Post-employment non-compete clauses are void in India. Rely on strong confidentiality, non-solicitation, and garden leave clauses instead.
3. **Documentation is Key**: Maintain evidence that information was treated as confidential (access logs, encryption records, NDA files). Without this, courts may deny trade secret protection.
4. **IT Act Protection**: Under Section 43 of IT Act, 2000, unauthorized access to a computer system can attract compensation up to INR 5 crore. Under Section 72, breach of confidentiality by any person with access to electronic records attracts imprisonment up to 2 years.
5. **Combined Strategy**: Use trade secrets for innovations that are hard to reverse-engineer (algorithms, ML models). Use patents for innovations that are visible in the product.
6. **Investor NDAs**: For fundraising, have a simplified mutual NDA ready. Some investors refuse to sign NDAs for pitch decks, but will sign for detailed technical due diligence.
7. **Open Source Risk**: If your trade secret is inadvertently included in an open-source contribution, protection is lost forever. Implement code review gates before any public commit.

## Cross-References

- [Patent Considerations](./patent-considerations.md) - When to patent vs. keep as trade secret
- [Copyright Protection](./copyright-protection.md) - Protecting published code via copyright
- [Employment Agreements](../04-employment-labor-laws/employment-agreements.md) - NDA clauses in employment contracts
- [Contractor Engagement](../04-employment-labor-laws/contractor-freelancer-engagement.md) - NDAs for contractors
- [Founders Agreement](../05-contracts-agreements/founders-agreement.md) - Confidentiality between founders
- [DPDP Act Compliance](../03-data-protection-privacy/dpdp-act-compliance.md) - Data protection overlaps
