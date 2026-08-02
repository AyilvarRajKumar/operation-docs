# Accounting Software Setup

## Overview

Choosing and configuring the right accounting infrastructure is foundational for an EdTech startup's financial management. The software must handle GST-compliant invoicing, subscription revenue recognition, multi-currency transactions (if serving international markets), and generate investor-ready financial reports. India's regulatory requirements (e-invoicing, audit trail mandate, GST auto-population) make it essential to select software that is compliant with Indian accounting and tax norms.

This guide covers recommended software options, chart of accounts design for EdTech SaaS, revenue recognition setup, GST-compliant invoicing, and e-invoicing requirements.

## Legal Framework

| Regulation | Section/Rule | Description |
|-----------|-------------|-------------|
| Companies Act, 2013 | Section 128 | Books in electronic mode permitted |
| Companies (Accounts) Rules, 2014 | Rule 3(1) | Audit trail requirement in accounting software |
| CGST Rules, 2017 | Rule 46 | Mandatory contents of GST tax invoice |
| CGST Rules, 2017 | Rule 48(4) | E-invoicing through IRP |
| Ind AS 115 / AS 9 | Revenue Recognition | Revenue from contracts with customers |
| Information Technology Act, 2000 | Section 4, 65B | Electronic records validity |

**Official Portals:**
- E-Invoice Portal: [https://einvoice1.gst.gov.in](https://einvoice1.gst.gov.in)
- GST Portal: [https://www.gst.gov.in](https://www.gst.gov.in)
- MCA: [https://www.mca.gov.in](https://www.mca.gov.in)

## Recommended Accounting Software

### Comparison for EdTech Startups

| Feature | Zoho Books | Tally Prime | QuickBooks India | Cleartax Books |
|---------|-----------|-------------|------------------|----------------|
| **GST Compliance** | Excellent | Excellent | Good | Excellent |
| **E-Invoicing** | Built-in | Built-in | Via add-on | Built-in |
| **Cloud-Based** | Yes | Cloud + Desktop | Yes | Yes |
| **Subscription Billing** | Yes (Zoho Subscriptions) | Limited | Yes | Limited |
| **Multi-Currency** | Yes | Yes | Yes | Limited |
| **API Integration** | Excellent | TDL customization | Good | Moderate |
| **Bank Feeds** | Yes | Yes (connected) | Yes | Yes |
| **Audit Trail** | Compliant | Compliant (v3.0+) | Compliant | Compliant |
| **Pricing (Annual)** | Rs.7,500-30,000 | Rs.18,000-54,000 | Rs.15,000-36,000 | Rs.6,000-24,000 |
| **Best For** | Startups, SaaS | Traditional, CA-friendly | International operations | GST-focused small business |
| **Investor Reports** | Good | Requires customization | Good | Basic |

### Detailed Recommendations

**Zoho Books (Recommended for Early-Stage EdTech)**
- Integrates with Zoho Subscriptions for recurring billing
- API-first approach (connects with payment gateways)
- Free plan for turnover < Rs.50 lakh
- Automatic GST computation and return preparation
- Portal: [https://www.zoho.com/books/](https://www.zoho.com/books/)

**Tally Prime (Recommended for CA-Managed Accounts)**
- Industry standard in India; all CAs are proficient
- Excellent GST compliance features
- TDL (Tally Definition Language) for customization
- Connected edition for remote access
- Portal: [https://tallysolutions.com/](https://tallysolutions.com/)

**QuickBooks India (For International Presence)**
- Multi-currency handling superior
- Recognized globally (investor-familiar)
- Payroll integration
- Limited India-specific features vs Zoho/Tally
- Portal: [https://quickbooks.intuit.com/in/](https://quickbooks.intuit.com/in/)

## Chart of Accounts Design for EdTech SaaS

### Recommended Account Structure (Schedule III Format)

#### Revenue Accounts (Group: Income)

| Account Code | Account Name | Description |
|-------------|-------------|-------------|
| 4001 | Subscription Revenue - Monthly | Monthly recurring subscription income |
| 4002 | Subscription Revenue - Annual | Annual subscription income |
| 4003 | Course Sales Revenue | One-time course purchases |
| 4004 | B2B Licensing Revenue | Institutional licenses |
| 4005 | Certification Revenue | Exam/certificate fees |
| 4006 | Marketplace Commission | Platform commission from instructors |
| 4007 | Advertisement Revenue | Ad revenue (if applicable) |
| 4008 | Consulting/Training Revenue | Custom training services |
| 4050 | Deferred Revenue | Unearned subscription/course revenue (contra) |
| 4100 | Other Income | Interest, forex gains, misc |
| 4101 | Interest Income | Bank FD, treasury income |

#### Expense Accounts

| Account Code | Account Name | Description |
|-------------|-------------|-------------|
| **Content Development (15-25% of revenue target)** | | |
| 5001 | Content Creator Fees | Instructor/author payments |
| 5002 | Video Production Costs | Recording, editing, equipment |
| 5003 | Content Licensing Fees | Third-party content licenses |
| 5004 | Instructional Design | Curriculum development costs |
| **Technology (20-30% of revenue target)** | | |
| 5101 | Cloud Hosting (AWS/Azure/GCP) | Infrastructure costs |
| 5102 | Software Subscriptions | SaaS tools, development tools |
| 5103 | Development Team Salaries | Engineering team compensation |
| 5104 | Technology Consultants | External tech advisory |
| 5105 | Domain and Hosting | Website domain, DNS |
| 5106 | Security and Compliance | Security tools, audits |
| **Marketing (25-40% of revenue target)** | | |
| 5201 | Digital Marketing | Google Ads, Meta Ads, LinkedIn |
| 5202 | Content Marketing | Blog, SEO, social media |
| 5203 | Affiliate/Referral Commissions | Partner payouts |
| 5204 | Events and Conferences | Webinars, expos |
| 5205 | Brand and Creative | Design, branding agencies |
| **General & Administrative (15-20% of revenue target)** | | |
| 5301 | Office Rent | Workspace rental |
| 5302 | Salaries - Admin/Management | Non-tech team salaries |
| 5303 | Legal and Professional Fees | CA, CS, lawyer fees |
| 5304 | Insurance | D&O, cyber, general |
| 5305 | Travel and Communication | Business travel, phone, internet |
| 5306 | Office Supplies and Utilities | Stationery, electricity |
| 5307 | Bank Charges | Account maintenance, transaction fees |
| 5308 | Payment Gateway Charges | Razorpay/CCAvenue fees |
| **Employee Costs** | | |
| 5401 | Employee Salaries (total) | Gross salary payments |
| 5402 | PF Contribution (employer) | 12% EPF employer share |
| 5403 | ESI Contribution (employer) | 3.25% ESIC employer share |
| 5404 | Gratuity Provision | Annual provision |
| 5405 | ESOP Expense | Fair value of options granted |
| 5406 | Staff Welfare | Health insurance, perks |
| **Depreciation** | | |
| 5501 | Depreciation - Computers | 40% (IT Act) / 63.16% WDV (Co Act) |
| 5502 | Depreciation - Furniture | 10% SLM / 18.10% WDV |
| 5503 | Depreciation - Software | 40% (IT Act) |
| 5504 | Amortization - Content Assets | Based on useful life (2-5 years) |

## Revenue Recognition for Subscriptions

### Principle (Ind AS 115 / AS 9)

Revenue from subscription services is recognized proportionately over the subscription period, reflecting the transfer of service over time.

### Implementation

**Monthly Subscription (Rs.999/month):**
- Revenue recognized: Rs.999 per month when service is available
- No deferred revenue (performance obligation satisfied monthly)

**Annual Subscription (Rs.9,999/year, collected upfront):**
- Month of collection: Revenue = Rs.9,999 / 12 = Rs.833.25
- Deferred Revenue (liability) = Rs.9,999 - Rs.833.25 = Rs.9,165.75
- Each subsequent month: Recognize Rs.833.25, reduce deferred revenue

**Lifetime Access (Rs.49,999 one-time):**
- Option 1: Recognize over estimated platform life (5 years) = Rs.833.32/month
- Option 2: If no ongoing obligation (pure content access), recognize at point of delivery
- CA/auditor should determine appropriate policy based on ongoing obligations

### Accounting Entries

**On Receipt of Annual Subscription:**
```
Dr. Bank Account          Rs.9,999
  Cr. Deferred Revenue    Rs.9,999
```

**Monthly Revenue Recognition:**
```
Dr. Deferred Revenue      Rs.833.25
  Cr. Subscription Revenue Rs.833.25
```

### Key Configuration in Software

1. Set up recurring invoice templates for subscriptions
2. Configure automatic deferred revenue schedules
3. Establish revenue recognition rules per subscription type
4. Monthly automation for deferred-to-recognized journal entries
5. Dashboard for MRR/ARR tracking

## GST-Compliant Invoicing (Rule 46 CGST Rules)

### Mandatory Contents of Tax Invoice

| Field | Requirement |
|-------|-------------|
| Name, address, GSTIN of supplier | Company details |
| Invoice number (unique, sequential) | Max 16 characters, format: FY/SERIES/NUMBER |
| Date of issue | Date of invoice |
| Name, address of recipient | Customer details |
| GSTIN of recipient (B2B) | Mandatory for B2B transactions |
| HSN/SAC code | Service Accounting Code |
| Description of service | Clear description |
| Quantity and unit (if applicable) | For measurable services |
| Taxable value | Amount before GST |
| Tax rate and amount (CGST+SGST or IGST) | Broken down by rate |
| Place of supply (inter-state) | State code + state name |
| Signature (digital/physical) | Authorized signatory |

### Invoice Numbering

- Must be unique for a financial year
- Consecutive serial numbers (not necessarily starting from 1)
- Can have multiple series with prefix/suffix
- Format examples: `INV/2024-25/001`, `FY25/SRV/001`

### Credit Notes and Debit Notes

- **Credit Note (Section 34):** Issued when tax invoice needs reduction (refund, discount, error)
- **Debit Note:** When tax needs to be increased
- Must reference original invoice number and date
- Must be reported in GSTR-1 of the month of issue

## E-Invoicing Requirements

### Mandatory from August 1, 2023 (Turnover > Rs.5 Crore)

**What is E-Invoicing?**
- All B2B invoices must be registered with Invoice Registration Portal (IRP) before being issued
- IRP generates an Invoice Reference Number (IRN) and QR code
- Auto-populates GSTR-1 (no manual entry needed)

**Process:**
1. Generate invoice in accounting software
2. Software pushes invoice data to IRP via API (JSON format)
3. IRP validates, generates IRN and digitally signed QR code
4. Return signed invoice to software
5. Issue invoice with QR code to customer

**Threshold Timeline:**
| Turnover Threshold | Effective Date |
|-------------------|---------------|
| > Rs.500 Crore | October 1, 2020 |
| > Rs.100 Crore | January 1, 2021 |
| > Rs.50 Crore | April 1, 2021 |
| > Rs.20 Crore | April 1, 2022 |
| > Rs.10 Crore | October 1, 2022 |
| > Rs.5 Crore | August 1, 2023 |

**For Startups:** Once aggregate turnover exceeds Rs.5 Crore in any FY, e-invoicing becomes mandatory from the next applicable date.

### Software Integration for E-Invoicing

- Zoho Books: Direct API integration with NIC e-Invoice portal
- Tally Prime: Built-in e-Invoice generation (Release 3.0+)
- QuickBooks: Via third-party apps (ClearTax, Masters India)
- Ensure software is updated and configured for e-Invoice API

## Step-by-Step Software Setup

### Step 1: Select and Subscribe to Software

Based on business stage and requirements (see comparison table above)

### Step 2: Initial Configuration

1. **Company Profile:** Legal name, CIN, PAN, GSTIN, registered address
2. **Financial Year:** April 1 to March 31 (standard for Indian companies)
3. **Base Currency:** INR (add other currencies if international operations)
4. **Tax Configuration:** GST rates (18% for most EdTech services), HSN/SAC codes
5. **Opening Balances:** Enter as of date of starting the software (or incorporation date)

### Step 3: Chart of Accounts Setup

Import or create the chart of accounts structure (use template above)

### Step 4: Configure Recurring Transactions

- Set up subscription invoice templates
- Configure automatic payment reminders
- Set up recurring expense entries (rent, subscriptions, salaries)

### Step 5: Integrate with Banking

- Connect bank account for automatic transaction import (bank feeds)
- Set up payment gateway reconciliation (Razorpay/PayU webhooks)
- Configure multi-currency handling if applicable

### Step 6: Audit Trail Configuration

Per Rule 3(1) Companies (Accounts) Rules (effective April 1, 2023):
- Enable edit log feature (cannot disable once enabled)
- Ensure every change to accounting record is traceable
- Date, time, and user of every modification recorded
- Original entry preserved alongside modification

### Step 7: User Roles and Access

| Role | Access Level | Typical User |
|------|-------------|--------------|
| Admin | Full access | Founder/CFO |
| Accountant | Record transactions, view reports | In-house accountant |
| CA/Auditor | Read-only, all reports | External CA |
| Approver | Approve payments, view reports | Co-founder/Director |
| Viewer | View reports only | Investor (if granted) |

## Documents Required

For accounting software setup:
1. Company PAN, GSTIN, CIN
2. Registered office address proof
3. Bank account details (for integration)
4. Previous period financial data (if migrating)
5. Opening balance sheet
6. Chart of accounts (or use template)
7. Tax registration certificates
8. Digital Signature Certificate (for e-invoicing)

## Estimated Costs

| Item | Annual Cost |
|------|------------|
| Zoho Books (Standard) | Rs.7,500 - 15,000 |
| Zoho Books (Professional with subscriptions) | Rs.15,000 - 30,000 |
| Tally Prime (Silver - single user) | Rs.18,000 |
| Tally Prime (Gold - multi-user) | Rs.54,000 |
| QuickBooks (Plus plan) | Rs.18,000 - 36,000 |
| Implementation/Migration support | Rs.10,000 - 50,000 (one-time) |
| CA supervision/setup | Rs.5,000 - 15,000 (one-time) |

## EdTech-Specific Considerations

1. **Subscription Metrics Dashboard:** Configure reports for MRR, ARR, churn rate, and deferred revenue. Investors expect these from SaaS companies. Zoho Books with Zoho Analytics provides this.

2. **Payment Gateway Reconciliation:** High volume of small transactions (course purchases) requires automated bank-to-invoice matching. Choose software with payment gateway integration.

3. **Refund Handling:** EdTech has higher refund rates. Configure credit note workflows and automatic deferred revenue reversal on refunds.

4. **Multi-Entity:** If you have separate entities (Indian operating company + foreign subsidiary), consider software that supports consolidated reporting (Zoho Books multi-org, QuickBooks multi-company).

5. **Scalability:** Start with basic plan but ensure the software scales to handle higher transaction volumes. Migrating accounting software mid-year is extremely disruptive.

6. **Audit Readiness:** Provide auditor read-only access from Day 1. This enables continuous monitoring and faster year-end audit closure.

## Cross-References

- [Books of Accounts](./books-of-accounts.md) - Legal requirements for record-keeping
- [Auditor Appointment](./auditor-appointment.md) - Auditor needs access to software
- [GST Compliance](../02-taxation/gst-compliance.md) - GST return filing from software
- [TDS/TCS Compliance](../02-taxation/tds-tcs-compliance.md) - TDS computation in payroll
- [Financial Model Template](../06-financial-projections/financial-model-template.md) - Reports feeding into financial model
- [Burn Rate and Runway](../06-financial-projections/burn-rate-runway.md) - Cash flow reports from software

---

*Last updated: 2024. E-invoicing thresholds and audit trail requirements are updated via MCA/CBIC notifications. Check [https://einvoice1.gst.gov.in](https://einvoice1.gst.gov.in) for current requirements.*
