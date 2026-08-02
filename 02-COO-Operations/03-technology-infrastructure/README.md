# Technology Infrastructure

Overview of technology infrastructure requirements for an EdTech software startup, including domain registration, hosting, security certifications, and compliance with CERT-In directives. Robust infrastructure demonstrates technical maturity to investors and ensures platform reliability.

---

## Why This Matters

- Platform uptime and security are critical for EdTech handling student data
- CERT-In mandates 6-hour incident reporting for cybersecurity breaches
- ISO 27001 or SOC 2 certification significantly boosts investor confidence
- Infrastructure decisions impact compliance with DPDP Act data localization preferences
- Security vulnerabilities discovered post-funding can erode trust and valuation

---

## Topics Covered

- Domain name registration and management
- Hosting infrastructure (cloud vs on-premise considerations)
- SSL/TLS certificates and HTTPS enforcement
- Data localization and storage location choices
- CERT-In compliance (cybersecurity directions, April 2022)
- ISO 27001 Information Security Management System (ISMS)
- SOC 2 Type II compliance
- Web Application Firewall (WAF) and DDoS protection
- Backup and disaster recovery planning
- Development operations (DevOps) and CI/CD pipeline security
- Vulnerability Assessment and Penetration Testing (VAPT)
- Software Bill of Materials (SBOM) and dependency management

---

## Key Applicable Laws and Regulations

| Law/Regulation | Section/Rule | Relevance |
|---------------|-------------|-----------|
| IT Act, 2000 | Section 43A | Reasonable security practices |
| IT (Reasonable Security Practices) Rules, 2011 | Rule 8 | ISO 27001 as prescribed standard |
| CERT-In Directions (April 2022) | Full direction | 6-hour reporting, log retention |
| DPDP Act, 2023 | Section 16-17 | Data transfer and localization |
| IT (Intermediary Guidelines) Rules, 2021 | Rule 3(1)(j) | Platform content moderation |
| RBI Guidelines (if payment processing) | Various | PCI-DSS requirements |

---

## Official Portals

- [CERT-In (Indian Computer Emergency Response Team)](https://www.cert-in.org.in/)
- [.IN Domain Registration (Registry.in)](https://registry.in/)
- [STQC (Standardisation Testing and Quality Certification)](https://www.stqc.gov.in/)
- [MeitY - IT Security Guidelines](https://www.meity.gov.in/)
- [BIS (Bureau of Indian Standards) - IS/ISO 27001](https://www.bis.gov.in/)

---

## Infrastructure Checklist

### Domain and Web Presence
1. **Register primary domain** (.com and .in recommended)
2. **Register brand-protection domains** (common misspellings, .co.in, .org)
3. **SSL/TLS certificate** (Let's Encrypt minimum; EV certificate for trust signals)
4. **DNSSEC** implementation for domain security

### Hosting and Cloud
5. **Cloud provider selection** - AWS, GCP, or Azure with India region
6. **Data residency** - Primary data storage in India (Mumbai/Hyderabad regions)
7. **Multi-AZ deployment** for high availability
8. **Auto-scaling** configuration for variable load
9. **CDN setup** for content delivery

### Security Compliance
10. **CERT-In Compliance**:
    - Enable and retain system logs for 180 days (rolling)
    - Synchronize system clocks with NTP (Network Time Protocol)
    - Designate a Point of Contact (PoC) with CERT-In
    - Implement 6-hour breach reporting capability
11. **VAPT** - Conduct at least annually (quarterly recommended)
12. **ISO 27001 certification** (recommended for Series A readiness)
13. **PCI-DSS compliance** if handling payment card data directly

### Operational Security
14. **Multi-Factor Authentication (MFA)** for all admin access
15. **Encryption** at rest and in transit for all sensitive data
16. **Access control** - Role-based access, principle of least privilege
17. **Backup strategy** - Automated daily backups with tested restoration
18. **Incident response plan** documented and tested
19. **Business Continuity Plan (BCP)** / Disaster Recovery (DR) plan

---

## CERT-In Compliance (Mandatory since June 2022)

| Requirement | Detail |
|------------|--------|
| Incident reporting | Within 6 hours of noticing the incident |
| Log retention | 180 days minimum, within Indian jurisdiction |
| Clock synchronization | NTP server sync for all systems |
| PoC registration | Register Point of Contact with CERT-In |
| KYC for VPN/Cloud | Maintain subscriber records for 5 years |
| Virtual asset reporting | Report crypto/virtual asset incidents |

---

## Cross-References

- Data protection compliance: [01-CLO-Legal/03-data-protection-privacy](../../01-CLO-Legal/03-data-protection-privacy/README.md)
- Vendor security requirements: [02-COO-Operations/06-vendor-procurement](../06-vendor-procurement/README.md)
- Payment gateway security: [03-CFO-Finance/01-banking-accounts](../../03-CFO-Finance/01-banking-accounts/README.md)
- IT budgeting: [03-CFO-Finance/06-financial-projections](../../03-CFO-Finance/06-financial-projections/README.md)
