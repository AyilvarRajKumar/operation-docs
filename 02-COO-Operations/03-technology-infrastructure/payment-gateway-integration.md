# Payment Gateway Integration for EdTech

## Overview

Integrating a payment gateway is essential for EdTech platforms offering subscription-based courses, one-time purchases, or institutional billing. In India, payment processing is regulated by the Reserve Bank of India (RBI), and compliance with PA/PG (Payment Aggregator/Payment Gateway) norms, PCI-DSS standards, and recurring payment (e-mandate) rules is mandatory. This document covers the regulatory landscape, integration process, and compliance requirements specific to EdTech subscription models.

## Legal Framework

- **Payment and Settlement Systems Act, 2007** - Primary legislation governing payment systems
- **RBI Master Direction on Payment Aggregators and Payment Gateways (March 17, 2020)** - PA/PG licensing and compliance
  - Updated circulars: RBI/2020-21/17 dated March 17, 2020
  - Amendment dated November 2020 (timeline extensions)
- **RBI Framework for Processing of e-Mandates (Recurring Payments)**
  - RBI/2019-20/147 dated August 21, 2019
  - Updated January 2020, March 2021 (enhanced limits)
  - Current limit: INR 15,000 per transaction for auto-debit without additional authentication
- **PCI DSS (Payment Card Industry Data Security Standard)** v4.0 - Card data security
- **RBI Tokenization Circular** - Card-on-File (CoF) tokenization mandate (effective October 1, 2022)
- **RBI KYC Master Direction** - Know Your Customer norms for payment entities
- **Information Technology Act, 2000** - Section 43A for data protection in payment processing
- **CGST Act, 2017** - GST on payment processing fees (18%)

## Payment Aggregator vs. Payment Gateway

### Definitions (As per RBI Master Direction)
| Entity | Definition | Examples | Regulation |
|--------|-----------|----------|------------|
| **Payment Aggregator (PA)** | Entity that facilitates e-commerce by acquiring merchants, providing payment processing, and settling funds | Razorpay, Cashfree, PayU, Instamojo | Requires RBI authorization |
| **Payment Gateway (PG)** | Technology infrastructure that facilitates payment processing without handling funds | Only provides routing technology | No separate RBI authorization needed |

### What EdTech Startups Need
- **As a Merchant**: You integrate WITH a licensed Payment Aggregator - you do NOT need PA/PG license
- **If Building Payment Infrastructure**: Only if you plan to aggregate payments for other merchants do you need PA license
- **Recommendation**: Use an RBI-licensed PA (Razorpay, Cashfree, PayU, CCAvenue, etc.)

## RBI-Licensed Payment Aggregators in India

| Payment Aggregator | RBI Status | Key Features for EdTech |
|-------------------|-----------|------------------------|
| Razorpay | Licensed | Subscriptions, payment links, invoicing |
| Cashfree | Licensed | Auto-collect, payouts, subscriptions |
| PayU (Naspers) | Licensed | Multi-currency, EMI options |
| CCAvenue (Infibeam) | Licensed | 200+ payment options |
| Instamojo | Licensed | Simple integration, invoicing |
| Paytm Payment Gateway | Licensed (via Paytm Payments Bank) | UPI, wallet integration |
| PhonePe (PG) | Licensed | UPI-first payments |
| BillDesk | Licensed | Institutional/government payments |

**RBI PA License List**: [https://www.rbi.org.in/Scripts/PublicationsView.aspx?id=12465](https://www.rbi.org.in/Scripts/PublicationsView.aspx?id=12465)

## Step-by-Step Integration Process

### Step 1: Choose a Payment Aggregator
1. Evaluate based on:
   - Pricing (MDR: typically 1.5-2.5% per transaction)
   - Supported payment methods (UPI, cards, net banking, wallets, EMI)
   - Subscription/recurring payment support
   - Settlement cycle (T+1, T+2, T+3)
   - API quality and documentation
   - Dashboard and reporting features
   - Refund processing speed
2. Compare pricing tiers based on expected transaction volume

### Step 2: Apply for Merchant Account
1. Visit the PA's website and register as a merchant
2. Submit required documents (see Documents Required section)
3. PA conducts due diligence (KYC/AML checks)
4. Merchant ID (MID) generated upon approval
5. Timeline: 2-7 working days for approval

### Step 3: Technical Integration
1. **Choose Integration Method**:
   - Standard Checkout (hosted payment page - simplest)
   - Custom/Embedded Checkout (payment form on your site)
   - S2S (Server-to-Server) API integration (most control)
2. **Set Up Test Environment**:
   - Use sandbox/test API keys
   - Test all payment flows (success, failure, timeout)
3. **Implement Webhook Handlers**:
   - Payment success/failure notifications
   - Refund notifications
   - Subscription lifecycle events
4. **Handle Edge Cases**:
   - Network timeouts
   - Double payments
   - Partial refunds
   - Currency conversion (for international payments)

### Step 4: Configure Recurring Payments (e-Mandate)
1. **Under RBI e-Mandate Framework**:
   - First transaction requires AFA (Additional Factor of Authentication - OTP)
   - Subsequent transactions up to INR 15,000 can be auto-debited without OTP
   - For amounts > INR 15,000, pre-debit notification required 24 hours before
   - Customer must be able to opt-out/cancel mandate anytime
2. **Implementation**:
   - Set up subscription plans on PA dashboard
   - Integrate subscription APIs
   - Handle mandate registration flow
   - Implement pre-debit notifications
   - Handle mandate revocation gracefully

### Step 5: UPI Integration
1. **UPI Collect**: Generate payment request to customer's UPI ID
2. **UPI Intent**: Deep-link to UPI apps on mobile
3. **UPI QR Code**: Generate dynamic QR for payment
4. **UPI Autopay**: For recurring subscriptions (e-mandate on UPI)
   - Register mandate with customer consent
   - Pre-debit notification 24 hours before
   - Auto-debit on schedule

### Step 6: Go-Live Checklist
1. Switch from sandbox to production API keys
2. Complete PCI-DSS SAQ (Self-Assessment Questionnaire) if handling card data
3. Enable HTTPS on all payment pages
4. Test production flows with small amounts
5. Set up monitoring and alerting for payment failures
6. Configure settlement account (bank account for receiving funds)

## PCI-DSS Compliance

### Applicability for EdTech Companies
| Scenario | PCI-DSS Level | Requirement |
|----------|--------------|-------------|
| Using hosted checkout (PA handles card data) | SAQ A | Minimal - just ensure redirect is secure |
| Embedded checkout (card form on your page) | SAQ A-EP | Moderate - secure your server environment |
| Storing card data (NOT recommended) | Level 1 Full ROC | Extensive - full on-site audit |

### Recommended Approach
- Use **hosted checkout** or **tokenized cards** (PA stores card, you only store token)
- Never store CVV, full card numbers, or magnetic stripe data
- Comply with RBI tokenization mandate (no card-on-file storage by merchants since Oct 1, 2022)

## Refund Processing Compliance

### RBI Guidelines on Refunds
- Refunds must be processed to the original payment method
- Timeline: Within 5-7 business days for credit/debit cards, immediate for UPI
- Partial refunds allowed
- Refund policy must be clearly displayed on website/app
- Consumer Protection (E-Commerce) Rules, 2020 mandate clear refund/return policies

### Implementation
1. Create clear refund policy (course cancellation, subscription downgrade)
2. Automate refund processing through PA APIs
3. Maintain refund audit trail
4. Handle GST implications of refunds (credit note issuance)

## Recurring Payment Framework (RBI e-Mandate)

### Key Rules for EdTech Subscriptions
| Rule | Details |
|------|---------|
| First Payment | Must have AFA (OTP/PIN authentication) |
| Auto-Debit Limit | Up to INR 15,000 without additional authentication |
| Pre-Debit Notification | Mandatory 24 hours before auto-debit |
| Customer Control | Must be able to pause/cancel/opt-out anytime |
| Mandate Validity | As agreed with customer (monthly/quarterly/annual) |
| Transaction Failure | If auto-debit fails, cannot retry without customer consent |
| Notification Content | Must include amount, date, merchant name, and opt-out option |

### Implementation for EdTech
1. Set up subscription billing (monthly/quarterly/annual plans)
2. Register e-mandate at subscription start (first payment with OTP)
3. Send pre-debit notifications 24 hours before renewal
4. Handle grace periods for failed payments
5. Provide self-service subscription management portal
6. Handle downgrades, upgrades, and plan changes

## Documents Required (For PA Merchant Account)

| Document | Details |
|----------|---------|
| PAN Card of Entity | Company/LLP PAN |
| GSTIN | GST registration certificate |
| Certificate of Incorporation | CIN/LLPIN |
| Bank Account Details | Current account statement / cancelled cheque |
| Board Resolution | Authorizing payment gateway integration |
| Website/App URL | Live or staging URL for verification |
| Terms of Service | Must include refund policy |
| Privacy Policy | Data collection disclosure |
| Address Proof | Utility bill / rent agreement |
| Director/Partner KYC | Aadhaar + PAN of all directors |

## Estimated Timelines and Costs

| Item | Timeline | Cost |
|------|----------|------|
| PA Merchant Account Approval | 2-7 working days | Free (no setup cost for most PAs) |
| Technical Integration | 1-3 weeks | Internal development cost |
| UPI Integration | 3-5 days | Included in PA services |
| e-Mandate Setup | 1-2 weeks | May have additional PA charges |
| PCI-DSS SAQ Completion | 1-2 weeks | Free (self-assessment) / INR 1-5 Lakh (QSA audit) |
| Go-Live Testing | 3-5 days | Internal testing cost |
| Transaction Charges (MDR) | Per transaction | 1.5-2.5% for cards; 0% for UPI (< INR 2,000) |
| Settlement Cycle | T+1 to T+3 | Standard (faster settlement at premium) |

## EdTech-Specific Considerations

1. **Subscription Model**: Most EdTech platforms use recurring billing - ensure e-mandate compliance from Day 1
2. **EMI Options**: For high-value courses (INR 10,000+), offer no-cost EMI through PA partnerships with banks
3. **B2B Invoicing**: For institutional clients (schools/colleges), implement invoice-based billing with net-30/60 terms rather than payment gateway
4. **International Students**: If accepting payments from NRI/foreign students, enable international card processing and consider multi-currency support
5. **Free Trial to Paid**: Implement proper mandate registration at trial start for seamless conversion
6. **Student Discounts**: Handle coupon/discount code integration with payment flows
7. **Partial Payments**: For expensive courses, allow installment payments using e-mandate
8. **GST on Services**: 18% GST collected on course fees must be reflected in payment amount
9. **UPI as Primary**: In India, UPI accounts for 70%+ of digital payments - prioritize UPI in checkout flow

## Important Notes

- Never store card data on your servers - use PA's tokenization service
- RBI mandates that PAs must maintain an escrow account - verify your PA complies
- Settlement accounts must be with scheduled commercial banks
- Display all applicable charges (including GST) before payment confirmation
- Maintain payment records for 7 years (for tax and audit purposes)
- Failed recurring payments should NOT block user access immediately - implement grace period
- RBI/NPCI UPI transaction limits: INR 1,00,000 per transaction (standard), INR 5,00,000 for certain categories
- GST is applicable on PA/PG service charges (MDR) - claim as input tax credit

## Cross-References

- [GST Registration](../02-licenses-permits/gst-registration.md) - GST on EdTech services and payment fees
- [Security Certifications](./security-certifications.md) - PCI-DSS and data security
- [Domain and Hosting Setup](./domain-hosting-setup.md) - HTTPS requirement for payments
- [Import Export Code](../02-licenses-permits/import-export-code.md) - International payment receipt
- [Annual Compliance Calendar](../04-compliance-management/annual-compliance-calendar.md) - GST filing for payment collections
