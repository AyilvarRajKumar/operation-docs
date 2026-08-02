# TDS/TCS Compliance for Startups

## Overview

Tax Deducted at Source (TDS) is a mechanism where the payer deducts tax at prescribed rates before making payments. Every EdTech startup making payments for salaries, contractor services, professional fees, rent, or to non-residents must comply with TDS provisions. Failure to deduct or deposit TDS results in disallowance of expenditure (Section 40(a)(ia)) and penalties, which can significantly impact financial statements during investor due diligence.

This guide covers key TDS sections applicable to startups, return filing requirements, certificate issuance, due dates, and penalty provisions.

## Legal Framework

| Regulation | Section | Description |
|-----------|---------|-------------|
| Income Tax Act, 1961 | Section 192 | TDS on salary |
| Income Tax Act, 1961 | Section 194C | TDS on payments to contractors |
| Income Tax Act, 1961 | Section 194J | TDS on professional/technical services fees |
| Income Tax Act, 1961 | Section 194H | TDS on commission/brokerage |
| Income Tax Act, 1961 | Section 194I | TDS on rent |
| Income Tax Act, 1961 | Section 194O | TDS on e-commerce transactions |
| Income Tax Act, 1961 | Section 195 | TDS on payments to non-residents |
| Income Tax Act, 1961 | Section 200 | Duty to deduct and deposit |
| Income Tax Act, 1961 | Section 203 | Certificate of TDS (Form 16/16A) |
| Income Tax Act, 1961 | Section 234E | Penalty for late filing of TDS return |
| Income Tax Act, 1961 | Section 271C | Penalty for failure to deduct |
| Income Tax Rules, 1962 | Rule 31A | TDS return filing rules |

**Official Portals:**
- TRACES (TDS Portal): [https://www.tdscpc.gov.in](https://www.tdscpc.gov.in)
- Income Tax e-Filing: [https://www.incometax.gov.in](https://www.incometax.gov.in)
- TIN-NSDL: [https://www.protean-tinpan.com](https://www.protean-tinpan.com)

## Key TDS Sections for EdTech Startups

### Section 194J - Fees for Technical Services / Royalty

| Parameter | Details |
|-----------|---------|
| Applicable On | Professional fees, technical services, royalty, non-compete fees |
| Rate | 10% (2% for technical services to individuals/HUFs from FY 2020-21; 10% for others) |
| Threshold | Rs.30,000 per annum per payee |
| EdTech Examples | CA/CS fees, legal fees, content creator fees, technology consultants, software license royalty |
| No TDS if | Amount below Rs.30,000 in a financial year to that payee |

**Important for EdTech:** Payments to freelance content creators, instructional designers, and technology consultants typically fall under Section 194J at 10%.

### Section 194C - Payments to Contractors

| Parameter | Details |
|-----------|---------|
| Applicable On | Payments for work contracts (including supply of labour) |
| Rate - Individual/HUF | 1% |
| Rate - Others (Company/Firm) | 2% |
| Single Payment Threshold | Rs.30,000 |
| Aggregate Annual Threshold | Rs.1,00,000 |
| EdTech Examples | Web development agencies, video production houses, content agencies, facility management |

**Key Distinction:** 194C applies to "works contract" (output/deliverable based). 194J applies to "professional/technical services" (expertise-based). For EdTech, a video production contract = 194C; a consultant advising on curriculum design = 194J.

### Section 195 - Payments to Non-Residents

| Parameter | Details |
|-----------|---------|
| Applicable On | Any sum chargeable to tax in India paid to non-resident |
| Rate | As per DTAA (Double Taxation Avoidance Agreement) or IT Act rates, whichever is lower |
| Common Rates | Royalty: 10% (most DTAAs), FTS (Fees for Technical Services): 10-15%, Other income: 40% (for companies) |
| EdTech Examples | Foreign SaaS subscriptions (AWS, Zoom, etc.), international content creators, foreign consultants |
| No TDS if | Income not chargeable to tax in India (obtain CA certificate under Section 195(2)/195(3) or lower deduction certificate) |

**DTAA Benefit:** If paying a US-based content creator, check India-US DTAA. FTS rate under DTAA = 15%. If the payment does not qualify as FTS/Royalty under DTAA, it may not be taxable in India at all (business profits - Article 7, taxable only if PE exists in India).

**Compliance Requirements for Section 195:**
1. Obtain PAN of non-resident payee (or deduct at higher rate under Section 206AA - 20%)
2. Determine taxability under IT Act and applicable DTAA
3. Obtain Tax Residency Certificate (TRC) from payee for DTAA benefit
4. Deduct at applicable rate
5. Issue Form 27Q return
6. Provide certificate to payee

### Section 192 - TDS on Salary

| Parameter | Details |
|-----------|---------|
| Applicable On | All salary payments |
| Rate | Average rate of income tax based on estimated annual salary |
| Threshold | Basic exemption limit (Rs.3,00,000 under new regime, Rs.2,50,000 old regime) |
| Frequency | Monthly deduction |
| EdTech Impact | All employee salaries, CTC components |

### Section 194-IB - TDS on Rent (Individual/HUF paying rent > Rs.50,000/month)

For startups renting office space from individual landlords:
- Rate: 5% (if rent exceeds Rs.50,000 per month)
- Note: If paying rent to a company, Section 194I applies (10% for non-plant/machinery)

### Section 194O - E-Commerce TDS

| Parameter | Details |
|-----------|---------|
| Applicable On | E-commerce operator paying e-commerce participant |
| Rate | 1% on gross amount of sale/services |
| Threshold | Not applicable if participant's PAN/Aadhaar verified and gross amount < Rs.5 lakh AND participant has furnished PAN |
| EdTech Relevance | If operating a marketplace model connecting instructors to students |

## TDS Return Filing

### Quarterly Returns

| Form | Description | Quarter | Due Date |
|------|-------------|---------|----------|
| 24Q | TDS on salary (Section 192) | Q1 (Apr-Jun) | July 31 |
| 24Q | TDS on salary | Q2 (Jul-Sep) | October 31 |
| 24Q | TDS on salary | Q3 (Oct-Dec) | January 31 |
| 24Q | TDS on salary | Q4 (Jan-Mar) | May 31 |
| 26Q | TDS on non-salary payments (194C, 194J, 194I, etc.) | Same as above | Same as above |
| 27Q | TDS on payments to non-residents (Section 195) | Same as above | Same as above |

### Filing Process

**Step 1:** Prepare TDS return data:
- Deductee details (PAN, name, amount paid, TDS deducted, date)
- Challan details (BSR code, challan serial number, deposit date)

**Step 2:** Use authorized software:
- NSDL e-TDS/TCS Return Preparation Utility (RPU) - free
- Commercial: ClearTax, Saral TDS, Gen TDS, TaxCloud

**Step 3:** Generate FVU (File Validation Utility) file

**Step 4:** Upload on TRACES portal [https://www.tdscpc.gov.in](https://www.tdscpc.gov.in)

**Step 5:** Verify acceptance status

## TDS Deposit Due Dates

| Deduction Month | Deposit Due Date |
|-----------------|------------------|
| April to February | 7th of the following month |
| March | April 30 |
| (Special: Government deductors) | Same day |

**Example:** TDS deducted on contractor payment made on November 20 must be deposited by December 7.

**Challan No. 281:** Used for TDS/TCS deposit online via [https://www.protean-tinpan.com](https://www.protean-tinpan.com) (OLTAS) or through bank.

## TDS Certificates

### Form 16 - Salary TDS Certificate

| Parameter | Details |
|-----------|---------|
| Issued To | Employees |
| Frequency | Annual |
| Due Date | June 15 of assessment year |
| Content | Part A (challan details from TRACES), Part B (salary computation, deductions, tax calculation) |

### Form 16A - Non-Salary TDS Certificate

| Parameter | Details |
|-----------|---------|
| Issued To | Contractors, professionals, vendors, landlords |
| Frequency | Quarterly |
| Due Date | 15 days from due date of TDS return filing |
| Generation | Downloaded from TRACES after return processing |

### Form 16B/16C/16D

- **16B:** TDS on property sale
- **16C:** TDS on rent (194-IB)
- **16D:** TDS on specified payments (194M)

## Penalties and Consequences

| Default | Provision | Consequence |
|---------|-----------|-------------|
| Failure to deduct TDS | Section 201 | Deemed assessee in default, liable to pay TDS + interest |
| Late deduction interest | Section 201(1A) | 1% per month from date payable to date of deduction |
| Late deposit interest | Section 201(1A) | 1.5% per month from date of deduction to date of deposit |
| Late filing of TDS return | Section 234E | Rs.200 per day (max: TDS amount in the return) |
| Failure to file TDS return | Section 271H | Rs.10,000 to Rs.1,00,000 |
| Failure to issue TDS certificate | Section 272A(2)(g) | Rs.100 per day of default |
| Expenditure disallowance | Section 40(a)(ia) | 30% of expenditure disallowed if TDS not deducted/deposited |
| Higher rate if no PAN | Section 206AA | Higher of: 20%, rate specified, rate in force |

## Step-by-Step Monthly TDS Process

1. **Identify TDS-applicable payments** for the month
2. **Determine applicable section and rate** for each payment
3. **Deduct TDS** at the time of payment or credit (whichever is earlier)
4. **Deposit TDS** via Challan 281 by 7th of next month
5. **Record details** - challan number, BSR code, amount, date
6. **Quarterly:** File Form 24Q/26Q/27Q by due date
7. **Generate certificates** (Form 16/16A) from TRACES after return processing
8. **Issue certificates** to deductees within prescribed time

## Documents Required for TDS Compliance

1. TAN (Tax Deduction Account Number)
2. Digital Signature Certificate (DSC) of authorized signatory
3. PAN of all deductees (vendors, employees, contractors)
4. TRACES portal login credentials
5. Bank challan details for all TDS deposits
6. Vendor agreements/invoices showing payment amounts
7. TRC (Tax Residency Certificate) for non-resident payees claiming DTAA benefits
8. Lower Deduction Certificate (if applicable - Section 197)

## Estimated Costs

| Activity | Cost |
|----------|------|
| TDS return filing (quarterly, all forms) | Rs.2,000-5,000/quarter (CA fees) |
| TDS software license | Rs.3,000-10,000/year |
| Penalty for late filing (Section 234E) | Rs.200/day (capped at TDS amount) |
| CA consultation for complex cases (Section 195) | Rs.5,000-15,000 per consultation |

## EdTech-Specific Considerations

1. **Content Creator Payments:** Classify correctly between 194C (work contract for video production) and 194J (professional fees for subject matter expertise). Incorrect classification leads to short deduction notices.

2. **Foreign SaaS Tools:** Payments to AWS, Google Cloud, Zoom, etc., may attract Section 195 TDS as "royalty" or "FTS." Obtain CA opinion on taxability. Many companies now have Indian entities, so Section 194J may apply instead.

3. **Instructor Revenue Share:** In marketplace models, payments to instructors are subject to 194J (10%) if individual/professional, or 194C (2%) if through a production company.

4. **Freelancer Economy:** EdTech startups often engage large numbers of freelancers. Implement automated TDS calculation in payroll/vendor payment systems. Collect PAN from all freelancers at onboarding.

5. **ESOP Taxation:** TDS on ESOP perquisite (Section 192) at the time of exercise. For startups, option to defer TDS to 48 months from exercise or till sale/leaving, whichever is earlier (Section 192 proviso for eligible startups).

6. **Section 206AB - Higher Rate:** For non-filers of ITR, TDS at double the rate or 5% (whichever is higher). Check compliance status on TRACES before making payments to vendors.

## Cross-References

- [Income Tax Registration](./income-tax-registration.md) - TAN application process
- [Transfer Pricing](./transfer-pricing.md) - International transactions and Section 195
- [Books of Accounts](../03-accounting-bookkeeping/books-of-accounts.md) - TDS records maintenance
- [Employment Contracts](/02-COO-Operations/03-hr-compliance/employment-contracts.md) - TDS on salary obligations
- [Accounting Software Setup](../03-accounting-bookkeeping/accounting-software-setup.md) - TDS automation

---

*Last updated: 2024. TDS rates and thresholds are updated via Finance Act annually. Verify current rates at [https://www.incometax.gov.in](https://www.incometax.gov.in).*
