# Cap Table Management

## Overview

A capitalization table (cap table) records the equity ownership structure of a company, tracking all shares, options, warrants, and convertible instruments. For EdTech startups preparing to raise funding, maintaining an accurate and well-structured cap table is essential. Investors will scrutinize the cap table to understand ownership, dilution impact, preference stack, and ESOP pool before committing capital. Poor cap table management is a common reason for delayed or failed fundraising rounds.

This guide covers cap table setup, authorized vs paid-up capital, share classes common in Indian startups, ESOP pool planning, dilution modeling, and relevant Companies Act provisions.

## Legal Framework

| Regulation | Section | Description |
|-----------|---------|-------------|
| Companies Act, 2013 | Section 2(8) | Definition of "authorized capital" |
| Companies Act, 2013 | Section 2(64) | Definition of "paid-up share capital" |
| Companies Act, 2013 | Section 43 | Kinds of share capital (equity + preference) |
| Companies Act, 2013 | Section 44 | Nature of shares |
| Companies Act, 2013 | Section 45 | Numbering of shares |
| Companies Act, 2013 | Section 46 | Certificate of shares |
| Companies Act, 2013 | Section 55 | Issue and redemption of preference shares |
| Companies Act, 2013 | Section 62 | Further issue of share capital |
| Companies Act, 2013 | Section 62(1)(b) | Issue to persons other than existing shareholders (private placement) |
| Companies Act, 2013 | Section 62(1)(c) | Issue of shares to employees (ESOP) |
| Companies (Share Capital and Debentures) Rules, 2014 | Procedural rules for share issuance |
| FEMA Non-Debt Instrument Rules, 2019 | FDI pricing and share issuance to non-residents |

**Official Portals:**
- MCA (ROC filings): [https://www.mca.gov.in](https://www.mca.gov.in)
- RBI FEMA Regulations: [https://www.rbi.org.in](https://www.rbi.org.in)

## Authorized Capital

### Definition and Setup

Authorized capital (also called nominal/registered capital) is the maximum amount of share capital a company is permitted to issue, as stated in the Memorandum of Association (MOA).

| Parameter | Details |
|-----------|---------|
| Minimum | Rs.1,00,000 (Rs.1 lakh) - no legal minimum post-2015, but practical minimum |
| Recommended for Startups | Rs.10,00,000 - Rs.25,00,000 (Rs.10-25 lakh) |
| Set at Incorporation | Specified in MOA (Clause V) |
| Stamp Duty | Payable on authorized capital (varies by state: 0.1% to 0.3%) |
| Increase | Requires shareholder resolution (ordinary) + ROC filing (Form SH-7) |

### Why Rs.10-25 Lakh Recommended

- Allows sufficient headroom for:
  - Founder shares issuance
  - ESOP pool creation
  - Angel/seed round without immediate increase
- Stamp duty cost is manageable (Rs.1,500-7,500 at Rs.10 lakh)
- Avoids repeated increases (each increase = SH-7 filing + stamp duty + resolution)

### Increasing Authorized Capital

1. Board meeting to recommend increase
2. EGM/AGM - Ordinary Resolution by shareholders
3. File Form SH-7 with ROC within 30 days
4. Pay additional stamp duty on increased amount
5. File altered MOA with ROC

## Paid-Up Capital

The portion of authorized capital actually subscribed (paid for) by shareholders.

| Stage | Typical Paid-Up Capital |
|-------|------------------------|
| Incorporation | Rs.1,00,000 (minimum subscription per MOA) |
| Post ESOP pool creation | Rs.1,00,000 - 2,00,000 (additional shares in pool) |
| Post Angel/Seed | Rs.2,00,000 - 5,00,000 (new shares issued to investors) |
| Post Series A | Rs.5,00,000 - 15,00,000 |

**Note:** Face value of shares (typically Rs.10 or Rs.1) determines number of shares for given capital. Rs.10 face value with Rs.1 lakh paid-up = 10,000 shares.

## Share Classes

### Equity Shares (Section 43(a))

- Ordinary shares with voting rights
- One vote per share (unless different class of equity created)
- Entitled to dividends as declared
- Residual claim on assets in liquidation

### Preference Shares (Section 55)

| Type | Description | Common in Fundraising? |
|------|-------------|----------------------|
| Cumulative Convertible Preference Shares (CCPS) | Dividends accumulate; mandatorily convert to equity | YES - Most common for VC/PE |
| Non-Cumulative Convertible | Dividends do not accumulate; convert to equity | Less common |
| Participating Preference | Share in surplus after equity dividend | Sometimes |
| Non-Participating Preference | Fixed dividend only | Rare in startups |
| Redeemable Preference | Company buys back after fixed period | For structured exits |

### CCPS - The Standard VC Instrument in India

**Why VCs prefer CCPS:**
- Priority in liquidation (1x or higher liquidation preference)
- Anti-dilution protection (conversion ratio adjustment)
- Converts to equity at exit (IPO/acquisition) at favorable ratio
- Does not give voting rights (avoids "control" issues under FEMA)
- Dividends accumulate but are typically not paid (convert at exit)

**Section 55 Requirements:**
- Must be redeemed within 20 years of issue
- Conversion must be compulsory and within the 20-year window
- Not counted for Section 2(51) "listed company" threshold

## ESOP Pool Reservation

### Typical Structure

| Stage | ESOP Pool (% of fully diluted capital) |
|-------|---------------------------------------|
| Pre-Seed | 10-15% |
| Post-Seed | 10-12% (may expand at next round) |
| Post-Series A | 12-15% (typically topped up by investor requirement) |
| Post-Series B+ | 10-15% |

### Section 62(1)(b) - ESOP Issuance

- Requires special resolution (shareholders' approval by 75% majority)
- Compliance with Companies (Share Capital and Debentures) Rules, Rule 12
- Minimum 1-year vesting period (SEBI SBEB for listed; Companies Act for unlisted)
- Exercise price can be at face value or fair market value
- Valuation required for exercise price determination

### ESOP Pool in Cap Table

The ESOP pool represents shares authorized but not yet granted:

```
Authorized Capital: Rs.10,00,000 (10 lakh shares at Rs.1 FV)

Issued and Paid-Up:
- Founder A: 4,00,000 shares (40%)
- Founder B: 3,00,000 shares (30%)
- ESOP Pool (reserved): 1,50,000 shares (15%)
- Investor (Series Seed): 1,50,000 shares (15%)
```

## Dilution Modeling

### Pre-Money vs Post-Money Valuation

| Term | Formula |
|------|---------|
| Pre-Money Valuation | Post-Money - Investment Amount |
| Post-Money Valuation | Pre-Money + Investment Amount |
| Price Per Share | Pre-Money Valuation / Pre-Money Shares |
| Investor Shares | Investment Amount / Price Per Share |
| Investor Ownership | Investment / Post-Money Valuation |

### Example - Seed Round

```
Pre-Money Valuation: Rs.5 Crore
Investment: Rs.1 Crore
Post-Money Valuation: Rs.6 Crore

Founder Ownership Pre-Round: 85% (ESOP 15%)
Investor Ownership: 1 Cr / 6 Cr = 16.67%
Founder Ownership Post-Round: 85% x (1 - 16.67%) = 70.83%
ESOP Post-Round: 15% x (1 - 16.67%) = 12.5%
```

### Series A Dilution Modeling

```
Pre-Round:
- Founders: 70.83%
- Seed Investor: 16.67%
- ESOP: 12.5%

Series A Terms:
- Pre-Money: Rs.30 Crore
- Investment: Rs.10 Crore
- Post-Money: Rs.40 Crore
- Series A Investor Gets: 25%
- ESOP Top-Up Required: Back to 15% (investors typically require)

Post-Round (with ESOP top-up from existing holders):
- Founders: ~50%
- Seed Investor: ~12.5%
- Series A: ~25%
- ESOP: ~12.5%
```

## Cap Table Management Tools

| Tool | Features | Pricing | Best For |
|------|----------|---------|----------|
| **Qapita** | Full cap table, ESOP, scenario modeling, India-focused | Rs.50,000-3,00,000/year | Indian startups (local support) |
| **Trica** | Cap table, compliance, valuations | Custom pricing | Growth-stage Indian companies |
| **LetsVenture Cap Table** | Basic cap table for angel-funded | Free basic tier | Early-stage |
| **Carta** | Global standard, 409A valuations (US focus) | $3,000-10,000/year | US-incorporated or dual entities |
| **Eqvista** | Cap table, valuations, compliance | Free-$2,000/year | Budget-conscious startups |
| **Excel/Sheets** | Custom, full control | Free | Pre-seed (not recommended long-term) |

### Key Features to Look For

1. Scenario modeling (what-if for next round)
2. Waterfall analysis (who gets what in exit scenarios)
3. ESOP management (grants, vesting, exercises)
4. Compliance automation (PAS-3, SH-7 generation)
5. Document management (SHA, share certificates)
6. Investor portal (read-only access for cap table)

## Companies Act Compliance for Share Issuance

### Section 62 - Further Issue of Shares

**Section 62(1)(a) - Rights Issue:**
- Offer to existing shareholders pro-rata
- Letter of offer + 15 days acceptance period

**Section 62(1)(b) - Private Placement (most common for startups):**
1. Board meeting - pass resolution identifying allottees
2. Special resolution at EGM/AGM (Section 42 read with Rule 14)
3. Issue private placement offer letter (Form PAS-4)
4. Maximum 200 persons per offer (excluding existing shareholders and employees)
5. Receive subscription money (within 60 days of offer)
6. Allot shares within 60 days of receipt
7. File PAS-3 (Return of Allotment) with ROC within 30 days of allotment
8. File SH-7 if authorized capital increased

**Section 62(1)(c) - ESOP Issue:**
- Special resolution required
- Comply with ESOP scheme approved by shareholders
- File PAS-3 on exercise/allotment

### Key ROC Filings

| Form | Purpose | Timeline |
|------|---------|----------|
| PAS-3 | Return of Allotment | Within 30 days of allotment |
| SH-7 | Increase in authorized capital | Within 30 days of resolution |
| MGT-14 | Special resolutions | Within 30 days of passing |
| FC-GPR | Foreign share allotment (via RBI) | Within 30 days of allotment |
| Form 2 (RBI) | Issue of CCPS to foreign investor | Within 30 days |

## Step-by-Step Cap Table Setup

### Step 1: Record Founder Shareholding at Incorporation

- Document shares subscribed in MOA
- Issue share certificates (Form SH-1)
- Update Register of Members (Section 88)

### Step 2: Establish ESOP Pool (if not at incorporation)

- Pass special resolution
- Update authorized capital if needed (SH-7)
- Reserve shares in cap table (not yet issued)
- Adopt ESOP Scheme document

### Step 3: Set Up Cap Table Software

- Input current shareholding
- Add all share classes (equity, CCPS if any)
- Configure vesting schedules for ESOPs
- Set up scenario modeling for planned fundraise

### Step 4: Pre-Fundraise Preparation

- Clean up any discrepancies (MOA vs actual, filed vs granted)
- Ensure all ROC filings are current
- Reconcile authorized vs issued vs paid-up
- Prepare dilution model for investor discussions

### Step 5: Maintain Ongoing

- Update on every new issuance (ESOP exercise, new investor)
- File PAS-3 within 30 days of each allotment
- Annual reconciliation with ROC records
- Share cap table extract with auditor annually

## Documents Required

1. MOA (showing authorized capital)
2. Share certificates issued (Form SH-1)
3. Register of Members (Section 88)
4. Board resolutions for allotments
5. Shareholder resolutions (special resolutions for private placement)
6. Valuation reports (for pricing)
7. Shareholders' Agreement (SHA)
8. ESOP Scheme document
9. PAS-3 filing receipts
10. FC-GPR acknowledgments (for foreign shareholders)

## Estimated Costs

| Activity | Cost |
|----------|------|
| Cap table software (annual) | Rs.0-3,00,000/year |
| Authorized capital increase (stamp duty) | 0.1-0.3% of increase amount |
| PAS-3 filing | Rs.500 (govt fee) + Rs.2,000-5,000 (professional) |
| SH-7 filing | Rs.500-5,000 (govt fee based on capital) |
| Valuation for pricing | Rs.50,000-2,00,000 |
| CS/lawyer for compliance | Rs.5,000-15,000 per transaction |

## EdTech-Specific Considerations

1. **Co-Founder Vesting:** Even among founders, implement reverse vesting (4-year vesting with 1-year cliff). This protects remaining founders if one leaves early. Most investors mandate this.

2. **Advisor Shares:** EdTech startups often have academic advisors. Allocate 0.5-2% per advisor with vesting. Use the ESOP pool for advisors.

3. **Pre-EMI Convertible Notes:** Many Indian EdTech seed rounds use convertible notes (Section 2(71) Companies Act). Track these as potential dilution in the cap table even before conversion.

4. **ESOP for Content Creators:** Consider ESOPs for key content creators/instructors who are integral to the product. This aligns incentives and is common in EdTech.

5. **Cap Table Cleanliness for Series A:** VCs will not invest if cap table shows too many small angel investors (over 30+), unclear ESOP promises, or discrepancies with ROC filings. Clean up before approaching Series A investors.

6. **Secondary Transactions:** In later rounds, founders may sell small portions for liquidity. Track secondary sales in the cap table and ensure proper stamp duty, transfer deed (SH-4), and board approval.

## Cross-References

- [Valuation Report](./valuation-report.md) - Pricing shares for allotment
- [Fundraising Instruments](./fundraising-instruments.md) - CCPS, convertible notes, equity
- [Startup Tax Exemptions](../02-taxation/startup-tax-exemptions.md) - Section 79 loss carry-forward
- [Due Diligence Preparation](./due-diligence-preparation.md) - Cap table for investor DD
- [Foreign Remittance](../01-banking-accounts/foreign-remittance.md) - FC-GPR for foreign allotment
- [Company Registration](/01-CLO-Legal/01-incorporation/company-registration.md) - Initial capital structure

---

*Last updated: 2024. Share issuance regulations are governed by Companies Act 2013 and FEMA. Check [https://www.mca.gov.in](https://www.mca.gov.in) for current forms and [https://www.rbi.org.in](https://www.rbi.org.in) for FDI regulations.*
