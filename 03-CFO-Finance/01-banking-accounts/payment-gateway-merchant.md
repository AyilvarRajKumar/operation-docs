# Payment Gateway and Merchant Account Setup

## Overview

For an EdTech startup collecting payments from students and institutions, setting up a robust payment gateway is essential. Whether you operate a SaaS subscription model, a course marketplace, or a B2B licensing platform, you need a compliant payment infrastructure. The Reserve Bank of India's Payment Aggregator/Payment Gateway (PA/PG) framework governs all online payment collections in India.

This guide covers the regulatory landscape, integration models, compliance requirements, and operational considerations for EdTech payment processing.

## Legal Framework

| Regulation | Description |
|-----------|-------------|
| RBI Master Direction on Payment Aggregators (March 17, 2020) | RBI/DPSS/2019-20/174 - Comprehensive PA/PG framework |
| Payment and Settlement Systems Act, 2007 | Sections 2(1)(i), 4, 7 - Authorization for payment systems |
| RBI Guidelines on Regulation of Payment Aggregators and Payment Gateways (Updated Nov 2023) | Net-worth requirements, escrow mandates |
| Information Technology Act, 2000 | Section 43A - Data protection for sensitive personal information |
| PCI-DSS Standard | Payment Card Industry Data Security Standard compliance |
| FEMA 1999, Section 5 | Foreign exchange transactions via AD banks |

**Official Portals:**
- RBI Department of Payment and Settlement Systems: [https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12156](https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12156)
- NPCI (UPI/IMPS): [https://www.npci.org.in](https://www.npci.org.in)

## Aggregator vs Direct Integration Models

### Payment Aggregator (PA) Model - Recommended for Startups

In this model, a licensed Payment Aggregator pools transactions from multiple merchants:

| Feature | Details |
|---------|---------|
| RBI Authorization | PA holds the license (not the merchant) |
| Escrow/Nodal Account | Maintained by PA |
| Settlement to Merchant | T+1 to T+3 business days |
| Compliance Burden | Primarily on PA |
| Setup Cost | Rs.0-10,000 one-time |
| Transaction Fee | 1.5%-3% per transaction |
| KYC on Merchant | PA performs merchant KYC/due diligence |

**Popular PAs for EdTech:**
- Razorpay (most popular for startups)
- CCAvenue (Infibeam Avenues)
- PayU India
- Cashfree Payments
- Instamojo (for smaller businesses)
- Paytm Payment Gateway

### Direct Integration (Payment Gateway Only)

Direct bank integration without PA intermediary:

| Feature | Details |
|---------|---------|
| RBI Authorization | Not required for PG-only |
| Merchant Account | Directly with bank |
| Settlement | Same day or T+1 |
| Compliance Burden | On the merchant |
| Setup Cost | Rs.25,000-1,00,000 |
| Transaction Fee | 1.2%-2.5% (lower rates) |
| Volume Requirement | Usually >Rs.10 lakh/month |

## RBI PA/PG Framework Requirements

### For Merchants Using Payment Aggregators

Under the RBI Master Direction 2020, merchants must:

1. **Complete KYC** with the PA (PAN, bank account details, business registration)
2. **Not store card data** - Tokenization is mandatory (RBI Circular Sept 2021, deadline extended to Oct 2022)
3. **Display PA details** on payment pages
4. **Maintain records** of all transactions for 10 years
5. **Implement refund policy** and communicate to customers
6. **Data localization** - All payment data to be stored in India (RBI Circular April 2018)

### Nodal/Escrow Account Requirements

Per RBI guidelines:
- PA must maintain an **escrow account** with a scheduled commercial bank
- Funds collected from customers must be credited to escrow within T+0
- Settlement to merchants must happen within **T+1 business day** (for transactions up to Rs.2,000) or **T+2** (for larger amounts)
- Interest on escrow balance belongs to the PA (not merchant)
- PA cannot use escrow funds for any purpose other than settlement

## Step-by-Step Setup Process

### Step 1: Choose Payment Aggregator

Evaluate based on:
- **Pricing:** Transaction fees (% + fixed), setup costs, annual maintenance
- **Payment Methods:** UPI, cards, net banking, wallets, EMI, Pay Later
- **Settlement Speed:** T+1, T+2, or instant settlement options
- **International Payments:** If serving global students
- **API Quality:** Documentation, SDKs, webhooks reliability
- **EdTech Features:** Subscription billing, split payments (for marketplace), EMI at checkout

### Step 2: Complete Merchant Onboarding

Documents typically required:
1. Company PAN
2. GST Registration Certificate
3. Certificate of Incorporation
4. Board Resolution authorizing payment gateway setup
5. Cancelled cheque / bank statement (for settlement account)
6. Business website/app URL (with refund policy, T&C, privacy policy published)
7. KYC of directors/authorized signatories

### Step 3: Technical Integration

Choose integration approach:

| Method | Complexity | Best For |
|--------|-----------|----------|
| Hosted Checkout | Low | Quick setup, standard flows |
| API Integration | Medium-High | Custom payment experiences |
| SDK (Mobile) | Medium | Mobile apps (iOS/Android) |
| Subscription API | Medium | Recurring SaaS billing |
| Payment Links | Very Low | Manual invoicing, small scale |

### Step 4: Configure Payment Methods

| Payment Method | EdTech Relevance | Processing Fee (Typical) |
|---------------|-----------------|--------------------------|
| UPI | High (Indian students) | 0% (RBI mandate, no MDR) |
| Debit Cards | High | 0.4%-0.9% |
| Credit Cards | High | 1.5%-2.5% |
| Net Banking | Medium | Rs.10-20 per transaction |
| EMI (No-Cost) | High (courses >Rs.5,000) | 1.5%-3% (borne by merchant) |
| International Cards | High (foreign students) | 2.5%-3.5% + forex markup |
| Wallets | Low-Medium | 1.5%-2.5% |

### Step 5: Set Up Subscription Billing

For SaaS/subscription EdTech models:
- Configure **e-mandate** (UPI Autopay, e-NACH, card recurring) per RBI guidelines
- Maximum mandate amount: Rs.1,00,000 per transaction (RBI limit for auto-debit)
- **Pre-debit notification** mandatory 24 hours before charge
- Customer must have option to cancel anytime
- First transaction requires AFA (Additional Factor of Authentication)

### Step 6: Implement Chargeback Handling

Chargeback process:
1. Customer disputes transaction with card-issuing bank
2. Issuing bank raises chargeback with card network (Visa/Mastercard/RuPay)
3. PA notifies merchant with evidence request
4. Merchant must respond within **7-21 days** (varies by network)
5. Provide evidence: delivery proof, usage logs, communication records
6. If lost, amount debited from merchant settlement

**EdTech chargeback mitigation:**
- Maintain login/usage logs as proof of service delivery
- Clear refund policy on website (link in payment confirmation email)
- Send enrollment confirmation and course access details immediately
- Keep email/SMS communication records

### Step 7: International Payments (for foreign students)

Options for receiving international payments:
- **PA with international capabilities:** Razorpay (via Razorpay Route), CCAvenue (multi-currency)
- **Direct international gateway:** Stripe (operates via PA license), PayPal
- **AD Bank integration:** For large volume, direct merchant account with AD Category-I bank
- **Purpose Code:** P0802 (Computer and information services) for software/EdTech services

Requirements under FEMA:
- Settlement in INR to Indian bank account
- FIRC (Foreign Inward Remittance Certificate) for each international receipt
- Export of Services compliance (zero-rated GST if qualifies under Section 16 IGST Act)

## Settlement Cycles

| PA | Standard Settlement | Instant Settlement | Minimum Payout |
|----|--------------------|--------------------|----------------|
| Razorpay | T+2 | Available (fee: 0.5%) | Rs.100 |
| CCAvenue | T+2 to T+3 | Not available | Rs.500 |
| PayU | T+2 | Available | Rs.100 |
| Cashfree | T+1 to T+2 | Available (fee: 0.25%) | Rs.1 |

## Estimated Costs

| Item | Cost |
|------|------|
| PA Integration (one-time) | Rs.0-10,000 |
| Annual Maintenance | Rs.0-12,000/year |
| Transaction Fees (domestic) | 1.5%-2.5% per transaction |
| Transaction Fees (international) | 2.5%-3.5% per transaction |
| Chargeback Fee | Rs.250-500 per incident |
| Developer Integration Time | 1-3 weeks |

## EdTech-Specific Considerations

1. **EMI Options:** Offer EMI for high-value courses (>Rs.5,000). No-cost EMI increases conversion by 20-30% for courses priced Rs.10,000+.

2. **Split Payments:** For marketplace models (connecting instructors and students), use PA's split/route feature to automatically distribute instructor share.

3. **Refund Policy:** EdTech has higher refund rates. Set clear refund windows (7-14 days). Automate refund processing through PA APIs.

4. **GST on Payment Gateway Fees:** PA charges are subject to 18% GST. Claim Input Tax Credit on these charges.

5. **B2B Collections:** For institutional (school/college) sales, offer bank transfer (NEFT/RTGS) alongside gateway for lower costs.

6. **Compliance with Consumer Protection (E-Commerce) Rules 2020:** Display total price inclusive of all charges, provide order confirmation, maintain grievance officer details.

## Cross-References

- [Current Account Setup](./current-account-setup.md) - Settlement account setup
- [Foreign Remittance](./foreign-remittance.md) - International payment receipt
- [GST Compliance](../02-taxation/gst-compliance.md) - GST on digital services and ITC on gateway fees
- [Data Protection](/02-COO-Operations/02-data-protection/privacy-policy-drafting.md) - Payment data handling
- [Terms of Service](/01-CLO-Legal/02-ip-protection/terms-of-service.md) - Refund policy requirements

---

*Last updated: 2024. Verify current PA/PG requirements at [https://www.rbi.org.in](https://www.rbi.org.in). RBI circulars on payment systems are updated frequently.*
