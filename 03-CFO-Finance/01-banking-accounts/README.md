# Banking and Accounts

Overview of banking setup requirements for an EdTech startup, including current account opening, payment gateway integration, and foreign currency account considerations. A properly structured banking setup is the foundation for all financial operations and a prerequisite for receiving investment.

---

## Why This Matters

- Investors transfer funds to the company's current account; it must be operational
- Payment gateway integration is essential for collecting subscription/course fees
- FEMA-compliant banking is needed for receiving foreign investment
- Clean banking records from inception make due diligence smoother
- Proper account structure prevents commingling of personal and business funds

---

## Topics Covered

- Current account opening for Private Limited Company
- Bank selection criteria for startups
- Payment gateway integration (Razorpay, Cashfree, PayU, etc.)
- Virtual accounts for reconciliation
- Foreign currency account (EEFC account)
- Escrow account considerations for investment rounds
- Authorized signatory setup and banking resolutions
- Internet banking and API access
- Multi-currency payment acceptance
- UPI business account

---

## Key Applicable Laws and Regulations

| Law/Regulation | Section/Rule | Relevance |
|---------------|-------------|-----------|
| RBI Master Direction on KYC | Full direction | Account opening requirements |
| Negotiable Instruments Act, 1881 | Sections 5-131 | Cheque and payment instruments |
| Payment and Settlement Systems Act, 2007 | Section 4 | Payment aggregator licensing |
| FEMA (Deposit) Regulations, 2016 | Various | Foreign currency deposits |
| RBI PA/PG Guidelines (March 2020) | Full circular | Payment aggregator norms |
| Companies Act, 2013 | Section 40 | Allotment money in scheduled bank |
| Prevention of Money Laundering Act, 2002 | Section 12 | Banking KYC requirements |

---

## Official Portals

- [RBI Banking Information](https://www.rbi.org.in/Scripts/BS_ViewBanks.aspx)
- [RBI PA/PG Framework](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11822)
- [NPCI (UPI)](https://www.npci.org.in/)
- [Banking Ombudsman Scheme](https://cms.rbi.org.in/)

---

## Current Account Opening

### Documents Required
1. Certificate of Incorporation
2. Memorandum and Articles of Association
3. PAN card of company
4. Board Resolution for opening account and authorizing signatories
5. KYC of all directors (Aadhaar, PAN, address proof, photographs)
6. Proof of registered office address
7. GST registration certificate (if available)

### Bank Selection Criteria for Startups
- **Startup-friendly features**: API banking, virtual accounts, integration capabilities
- **Digital banking**: Real-time balance, bulk payments, automated reconciliation
- **Payment gateway partnerships**: Pre-integrated with major payment gateways
- **Foreign exchange services**: AD (Authorized Dealer) Category I bank for FEMA compliance
- **Startup programmes**: RBL Bank (StartUP), ICICI (Startup ecosystem), Kotak (Startup banking)

---

## Payment Gateway Setup

### When to Set Up
- Before launching any paid product/service
- Required for collecting course fees, subscription payments, or any online revenue

### Key Considerations
| Factor | Detail |
|--------|--------|
| RBI PA Guidelines | Gateway must be RBI-licensed or operating under timeline compliance |
| Settlement period | T+1 to T+3 business days (negotiate for best terms) |
| MDR (Merchant Discount Rate) | 1.5-2.5% for cards; lower for UPI/net banking |
| International payments | Additional forex markup; requires IEC code |
| Refund handling | Automated refund capability; refund timeline compliance |
| PCI-DSS | Gateway handles compliance; no card data storage on your servers |
| Recurring payments | e-mandate/auto-debit for subscription models |

### Popular Gateways for EdTech
- Razorpay (broad features, subscription billing)
- Cashfree (fast settlement, payout automation)
- PayU (education vertical expertise)
- CCAvenue (established, wide bank coverage)
- Stripe India (international payments focus)

---

## Foreign Currency Considerations

- **EEFC Account**: Exchange Earners' Foreign Currency account for export earnings
- **Inward Remittance**: For receiving foreign investment via AD Category I bank
- **Purpose Code**: Correct FIRC (Foreign Inward Remittance Certificate) with purpose code
- **FC-GPR reporting**: Bank assists in FIRMS portal reporting post share allotment

---

## Cross-References

- Company incorporation (prerequisite for account): [01-CLO-Legal/01-company-incorporation](../../01-CLO-Legal/01-company-incorporation/README.md)
- GST registration for billing: [02-COO-Operations/02-licenses-permits](../../02-COO-Operations/02-licenses-permits/README.md)
- Foreign investment receipt: [01-CLO-Legal/07-foreign-investment-compliance](../../01-CLO-Legal/07-foreign-investment-compliance/README.md)
- Payment reconciliation and accounting: [03-CFO-Finance/03-accounting-bookkeeping](../03-accounting-bookkeeping/README.md)
- Revenue projections: [03-CFO-Finance/06-financial-projections](../06-financial-projections/README.md)
