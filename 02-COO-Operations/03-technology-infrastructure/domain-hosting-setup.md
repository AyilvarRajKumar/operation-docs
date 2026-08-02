# Domain Registration and Hosting Setup

## Overview

Setting up robust domain and hosting infrastructure is a foundational technology decision for EdTech startups. This involves domain registration, selecting compliant hosting (with data localization considerations under the Digital Personal Data Protection Act 2023), SSL/TLS implementation, CDN configuration, and disaster recovery planning. For EdTech platforms serving Indian students, hosting within India ensures low latency and regulatory compliance for personal data processing.

## Legal Framework

- **Digital Personal Data Protection Act, 2023 (DPDP Act)** - Data localization and processing requirements
- **Information Technology Act, 2000** - Intermediary guidelines and digital infrastructure
- **IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021** - Content hosting compliance
- **IT (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011** - Data security standards
- **.IN Domain Name Dispute Resolution Policy (INDRP)** - Domain dispute resolution for .in domains
- **National Internet Exchange of India (NIXI)** - .in domain registry governance

## Domain Registration

### .IN Domain Registration (via NIXI)

**.IN Registry**: [https://www.registry.in](https://www.registry.in)

**NIXI (National Internet Exchange of India)**: [https://www.nixi.in](https://www.nixi.in)

#### Step-by-Step Process
1. Choose a NIXI-accredited registrar (e.g., GoDaddy, BigRock, Net4India, Hostinger)
2. Search for domain availability on registrar's website
3. Provide registrant details (entity name, address, admin contact)
4. For .in domains: Indian presence required (Indian citizen, Indian entity, or entity with Indian office)
5. Complete payment (typically INR 500-1,500/year)
6. Verify email address (ICANN/NIXI verification)
7. Domain becomes active within 24-48 hours

#### .IN Domain Variants
| Extension | Eligibility | Use Case |
|-----------|-------------|----------|
| .in | Any Indian entity/individual | Primary website |
| .co.in | Companies registered in India | Corporate website |
| .edu.in | Educational institutions recognized by AICTE/UGC | EdTech with institutional recognition |
| .ac.in | Academic institutions | University-affiliated EdTech |
| .org.in | Non-profit organizations | NGO-backed EdTech |

### .COM Domain Registration (via ICANN Registrars)
1. Select an ICANN-accredited registrar
2. Search availability and register
3. No nationality restrictions
4. Typical cost: INR 800-1,200/year
5. Enable WHOIS privacy protection

### Domain Security Best Practices
- Enable registrar lock (prevent unauthorized transfers)
- Configure DNSSEC (Domain Name System Security Extensions)
- Set up domain monitoring for similar/typo domains
- Use WHOIS privacy to protect entity details
- Configure SPF, DKIM, and DMARC for email domain security

## Hosting Infrastructure for EdTech

### Cloud Providers with India Regions

| Provider | India Region | Location | Key Services |
|----------|-------------|----------|--------------|
| **AWS** | ap-south-1 | Mumbai | EC2, S3, CloudFront, RDS |
| **AWS** | ap-south-2 | Hyderabad | Full stack available |
| **Microsoft Azure** | Central India | Pune | VMs, Blob Storage, Azure CDN |
| **Microsoft Azure** | South India | Chennai | Full stack available |
| **Google Cloud (GCP)** | asia-south1 | Mumbai | Compute, Cloud Storage, Cloud CDN |
| **Google Cloud (GCP)** | asia-south2 | Delhi | Full stack available |
| **Oracle Cloud** | ap-mumbai-1 | Mumbai | Compute, Object Storage |
| **DigitalOcean** | BLR1 | Bangalore | Droplets, Spaces |

### Data Localization Requirements (DPDP Act 2023)

The DPDP Act 2023 provides for:
- **Section 16(1)**: Central Government may notify countries to which personal data CANNOT be transferred
- **Section 17**: Significant Data Fiduciaries may face additional localization requirements
- Until specific rules are notified, data can be stored in India or abroad (except to blacklisted countries)
- **Recommendation**: Host primary data in India (ap-south-1/Central India) to future-proof against stricter localization rules

### Hosting Architecture for EdTech Platform

#### Recommended Setup
1. **Primary Application Servers**: AWS ap-south-1 (Mumbai) or Azure Central India
2. **Database**: RDS/Cloud SQL in same region with Multi-AZ deployment
3. **Media/Content Storage**: S3/Blob Storage in India region with CDN distribution
4. **Video Streaming**: Use India-region CDN edge locations
5. **Backup**: Cross-region backup (ap-south-2 or South India)
6. **Disaster Recovery**: Active-passive DR in secondary India region

## SSL/TLS Certificate Setup

### Step-by-Step Process
1. **Choose Certificate Type**:
   - Domain Validation (DV) - Basic, automated (Let's Encrypt - free)
   - Organization Validation (OV) - Business verification
   - Extended Validation (EV) - Highest trust level
2. **Obtain Certificate**:
   - Free: Let's Encrypt (via Certbot), AWS ACM, Cloudflare
   - Paid: DigiCert, Comodo, GlobalSign (INR 3,000-50,000/year)
3. **Install on Server**: Configure web server (Nginx/Apache) with certificate
4. **Configure Redirect**: Force HTTPS for all traffic (301 redirect)
5. **Enable HSTS**: HTTP Strict Transport Security header
6. **Auto-Renewal**: Set up cron job or managed renewal

### Compliance Requirements
- IT Act 2000 Section 84A read with IT Rules 2011 mandates "reasonable security practices"
- SSL/TLS is a baseline requirement for any platform handling personal data
- Minimum TLS 1.2 recommended (TLS 1.3 preferred)
- Disable older protocols (SSLv3, TLS 1.0, TLS 1.1)

## CDN Setup

### Indian CDN Options
| CDN Provider | India PoPs | Key Features |
|-------------|-----------|--------------|
| AWS CloudFront | Multiple Indian edge locations | Integrated with AWS, Lambda@Edge |
| Azure CDN | India edge locations | Integrated with Azure |
| Cloudflare | Mumbai, Chennai | Free tier, DDoS protection |
| Akamai | Multiple India PoPs | Enterprise-grade |
| StackPath | Limited India | Cost-effective |

### CDN Configuration for EdTech
1. **Video Content**: Configure long cache TTLs, adaptive bitrate streaming
2. **Course Materials (PDF/PPT)**: Cache at edge, signed URLs for access control
3. **API Responses**: Short TTLs or bypass cache for dynamic content
4. **Static Assets**: Aggressive caching (CSS, JS, images)
5. **Geographic Restrictions**: If content is India-only, configure geo-blocking

## Backup and Disaster Recovery

### Obligations Under IT Rules 2011
- Rule 8 requires "reasonable security practices" including data backup
- ISO 27001 compliance (if claimed) mandates documented backup procedures

### Recommended Backup Strategy
1. **Database**: Automated daily snapshots + point-in-time recovery (retain 30 days)
2. **Application Code**: Git-based deployment (inherent backup)
3. **User Uploads/Media**: Cross-region replication (S3 CRR or equivalent)
4. **Configuration**: Infrastructure as Code (Terraform/CloudFormation)
5. **Testing**: Monthly DR drill and backup restoration test

### Recovery Objectives
| Tier | RPO (Recovery Point Objective) | RTO (Recovery Time Objective) |
|------|-------------------------------|-------------------------------|
| Critical (Auth, Payments) | < 1 hour | < 15 minutes |
| High (Learning Platform) | < 4 hours | < 1 hour |
| Medium (Analytics) | < 24 hours | < 4 hours |
| Low (Logs, Archives) | < 7 days | < 24 hours |

## Documents Required

| Document | Purpose |
|----------|---------|
| Company PAN/GST | Cloud provider account registration |
| Authorized Signatory ID | Account ownership verification |
| Business Address Proof | Billing address |
| Credit Card / Bank Account | Payment method |
| Domain Registrant Details | WHOIS registration |
| SSL Certificate CSR | Certificate issuance |
| DR Plan Document | Internal governance |

## Estimated Timelines and Costs

| Item | Timeline | Cost (Approximate) |
|------|----------|-------------------|
| .in Domain Registration | 24-48 hours | INR 500-1,500/year |
| .com Domain Registration | Instant-24 hours | INR 800-1,200/year |
| AWS/Azure Account Setup | Immediate | Pay-as-you-go |
| SSL Certificate (DV) | Immediate (Let's Encrypt) | Free |
| SSL Certificate (EV) | 3-7 days verification | INR 10,000-50,000/year |
| CDN Configuration | 1-2 days | Varies by traffic |
| DR Setup | 1-2 weeks | Additional 20-30% of primary hosting |
| Initial Infrastructure Setup | 2-4 weeks (for production-grade) | INR 30,000-2,00,000/month |

## EdTech-Specific Considerations

1. **Video Hosting**: EdTech platforms with video content should use dedicated video CDNs or services (AWS MediaConvert, Mux, Cloudflare Stream) optimized for adaptive streaming in Indian bandwidth conditions
2. **Bandwidth in Tier-2/3 Cities**: Design for low-bandwidth access - consider offline-first capabilities, downloadable content, and progressive loading
3. **Multi-Device Support**: Ensure hosting can serve mobile-first (60%+ of Indian EdTech traffic is mobile)
4. **Exam Load Spikes**: Provision auto-scaling for exam periods when concurrent users may spike 10-50x normal
5. **Data Localization for Student Data**: Student personal data (especially children under 18 per DPDP Act Section 9) should be stored exclusively in Indian data centers
6. **Content Delivery for Vernacular**: If serving multiple languages, CDN configuration should handle character encoding (UTF-8) and regional content efficiently
7. **ERNET Peering**: For connections with government educational institutions, consider ERNET connectivity

## Important Notes

- Domain registration information becomes public via WHOIS - enable privacy protection
- Indian data localization requirements may tighten with DPDP Act rules (expected 2024-2025)
- Cloud hosting bills attract 18% GST - claim as input tax credit
- Maintain hosting provider SLA documents for compliance audits
- CERT-In incident reporting (6-hour rule) applies to hosting infrastructure
- Regular vulnerability assessments of hosting infrastructure are mandatory under IT Rules

## Cross-References

- [Security Certifications](./security-certifications.md) - ISO 27001 and CERT-In compliance
- [Payment Gateway Integration](./payment-gateway-integration.md) - PCI-DSS hosting requirements
- [Vendor Due Diligence](../06-vendor-procurement/vendor-due-diligence.md) - Cloud provider evaluation
- [Data Privacy](../../01-CLO-Legal/03-data-privacy/dpdp-compliance.md) - DPDP Act obligations
