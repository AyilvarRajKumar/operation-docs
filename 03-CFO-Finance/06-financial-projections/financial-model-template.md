# Financial Model Template for EdTech

## Overview

A well-constructed financial model is essential for EdTech startups preparing to raise funding. It demonstrates to investors that founders understand their unit economics, growth drivers, and path to profitability. The model should project revenue, costs, and cash flows for 3-5 years, supported by defensible assumptions grounded in actual business metrics. For EdTech SaaS specifically, subscription metrics (MRR, ARR, churn, LTV, CAC) are the language investors speak.

This guide provides a framework for building a comprehensive EdTech financial model, including key metrics, revenue modeling approaches, cost structures, and projection methodology.

## Key Metrics for EdTech

### SaaS/Subscription Metrics

| Metric | Definition | Formula | Benchmark (EdTech) |
|--------|-----------|---------|-------------------|
| **MRR** | Monthly Recurring Revenue | Sum of all active monthly subscription values | Growing 10-20% M/M (early stage) |
| **ARR** | Annual Recurring Revenue | MRR x 12 | Primary valuation driver |
| **Churn Rate (Monthly)** | % of customers lost per month | Lost customers / Start of month customers | 3-7% (B2C), 1-3% (B2B) |
| **Net Revenue Retention (NDR/NRR)** | Revenue from existing customers (incl. expansion) | (Starting MRR + Expansion - Contraction - Churn) / Starting MRR | >100% (good), >120% (excellent) |
| **CAC** | Customer Acquisition Cost | Total sales & marketing / New customers acquired | Varies by channel |
| **LTV** | Lifetime Value per customer | ARPU / Monthly Churn Rate | LTV:CAC > 3x |
| **ARPU** | Average Revenue Per User | MRR / Active paying users | Depends on pricing |
| **DAU/MAU** | Daily/Monthly Active Users | Unique active users per day/month | Engagement proxy |
| **Payback Period** | Months to recover CAC | CAC / (ARPU x Gross Margin) | <12 months ideal |
| **Gross Margin** | Revenue minus COGS | (Revenue - COGS) / Revenue | 60-80% for SaaS EdTech |

### EdTech-Specific Metrics

| Metric | Definition | Why It Matters |
|--------|-----------|----------------|
| Course Completion Rate | % students completing course | Quality signal, impacts retention |
| Student Engagement Score | Composite of logins, time spent, activities | Leading indicator of renewal |
| Instructor/Content Cost Ratio | Content cost / Revenue | Scalability indicator |
| Student Acquisition Cost | Marketing spend / New student enrollments | Channel efficiency |
| Revenue per Available Course | Total revenue / Number of courses | Content utilization |
| Seat Utilization (B2B) | Active seats / Licensed seats | Expansion opportunity |

## Revenue Model Types for EdTech

### 1. Subscription/SaaS Model

| Parameter | Details |
|-----------|---------|
| Revenue Recognition | Monthly over subscription period |
| Key Driver | Number of active subscribers x ARPU |
| Pricing Tiers | Free (freemium), Basic (Rs.499-999/mo), Pro (Rs.1,999-4,999/mo), Enterprise (custom) |
| Expansion Revenue | Upgrades, add-ons, additional seats |
| Contraction | Downgrades |
| Example | Unacademy Plus, Vedantu Pro |

### 2. Course Marketplace Model

| Parameter | Details |
|-----------|---------|
| Revenue Recognition | At point of purchase (or over access period) |
| Key Driver | Number of courses sold x Average course price x Commission % |
| Commission Rate | 15-50% (platform takes from instructor) |
| Gross vs Net Reporting | Report commission as revenue (net) or full course price (gross)? |
| Example | Udemy, Skillshare |

### 3. Freemium + Premium Model

| Parameter | Details |
|-----------|---------|
| Revenue Recognition | Premium upgrades, monthly |
| Key Driver | Total users x Conversion rate x Premium ARPU |
| Free-to-Paid Conversion | 2-5% typical for EdTech |
| Premium Features | Ad-free, certificates, live classes, download access |
| Example | Duolingo, Khan Academy Premium |

### 4. B2B Licensing Model

| Parameter | Details |
|-----------|---------|
| Revenue Recognition | Over license period |
| Key Driver | Number of institutional clients x Seats x Per-seat price |
| Contract Value | Rs.5-50 Lakh per institution per year |
| Sales Cycle | 2-6 months (school/college procurement) |
| Expansion | Additional departments, more seats |
| Example | Extramarks (B2B), Classplus |

## Cost Structure for EdTech

### Typical EdTech Cost Breakdown

| Category | % of Revenue (Early Stage) | % of Revenue (At Scale) | Components |
|----------|---------------------------|------------------------|------------|
| **Content Development** | 15-25% | 8-15% | Creator fees, video production, licensing, instructional design |
| **Technology** | 20-30% | 15-20% | Cloud hosting, software tools, engineering salaries, security |
| **Marketing** | 25-40% | 15-25% | Digital ads, content marketing, events, partnerships |
| **G&A** | 15-20% | 8-12% | Office, legal, accounting, insurance, admin staff |
| **Sales (B2B)** | 10-20% (if B2B) | 8-15% | Sales team, demos, travel, CRM |

### Fixed vs Variable Costs

| Type | Examples | Behavior |
|------|----------|----------|
| **Fixed** | Engineering salaries, office rent, software licenses, core team | Remain constant regardless of revenue |
| **Semi-Variable** | Cloud hosting (base + usage), content moderation | Step up with usage thresholds |
| **Variable** | Payment gateway fees (%), instructor payouts (%), marketing spend | Scale directly with revenue/activity |

## Unit Economics Framework

### LTV:CAC Ratio

**Target:** LTV:CAC > 3x (for sustainable, venture-backable business)

**Calculation:**

```
ARPU (Monthly) = Total Monthly Revenue / Paying Users
Gross Margin = (Revenue - Direct Costs) / Revenue
Average Customer Lifetime = 1 / Monthly Churn Rate

LTV = ARPU x Gross Margin x Average Customer Lifetime

CAC = (Marketing Spend + Sales Spend) / New Customers Acquired

LTV:CAC Ratio = LTV / CAC
```

**Example for EdTech SaaS:**
```
ARPU: Rs.999/month
Gross Margin: 70%
Monthly Churn: 5%
Average Lifetime: 1/0.05 = 20 months

LTV = 999 x 0.70 x 20 = Rs.13,986

Marketing Spend: Rs.5,00,000/month
New Customers: 200/month
CAC = 5,00,000 / 200 = Rs.2,500

LTV:CAC = 13,986 / 2,500 = 5.6x (Healthy)
```

### Payback Period

```
Payback Period (months) = CAC / (ARPU x Gross Margin)
= 2,500 / (999 x 0.70)
= 2,500 / 699.30
= 3.6 months (Excellent)
```

**Benchmarks:**
| Stage | Acceptable Payback |
|-------|-------------------|
| Pre-Seed/Seed | <18 months |
| Series A | <12 months |
| Series B+ | <6 months |

## 3-5 Year Projection Methodology

### Granularity by Year

| Period | Granularity | Detail Level |
|--------|-------------|-------------|
| Year 1 | Monthly | Full P&L, cash flow, headcount, metrics |
| Year 2 | Monthly or Quarterly | P&L, key metrics, headcount |
| Year 3 | Quarterly | P&L summary, key metrics |
| Year 4-5 | Annual | Summary P&L, high-level metrics |

### Building the Model - Step by Step

**Step 1: Assumptions Sheet**

Document all assumptions clearly:
- Market size (TAM, SAM, SOM)
- Pricing tiers and evolution
- Growth rates (user, revenue)
- Churn rates (by cohort if possible)
- CAC by channel (with efficiency improvement over time)
- Team scaling plan
- Infrastructure cost scaling
- Fundraising timeline

**Step 2: Revenue Model**

Bottom-up approach (preferred by investors):
```
Month 1 Revenue = Existing Users + New Users - Churned Users) x ARPU
Month 2 Revenue = Month 1 End Users + New Users (Month 2) - Churned (Month 2)] x ARPU
...and so on
```

Include:
- New customer acquisition (by channel)
- Expansion revenue (upsells, cross-sells)
- Churn and contraction
- Seasonal patterns (academic calendar for EdTech)

**Step 3: Cost Model**

Build from headcount plan:
```
Engineering Team: X engineers x Average CTC
Content Team: Y creators x Average cost
Marketing Budget: Z% of target revenue (or fixed + variable)
Infrastructure: Base cost + (variable x users)
G&A: Office + Legal + Accounting + Insurance + Misc
```

**Step 4: Cash Flow Model**

```
Net Cash Flow = Revenue Collected - Expenses Paid - Capex - Tax
Cash Balance = Opening Cash + Net Cash Flow + Fundraise Proceeds
```

Consider:
- Payment collection lag (subscription pre-paid = positive working capital)
- Vendor payment terms (30-60 days)
- Advance tax payments (quarterly)
- Seasonal patterns

**Step 5: Key Metrics Dashboard**

Auto-calculate from model:
- MRR/ARR
- Growth rate (M/M, Y/Y)
- Burn rate and runway
- LTV, CAC, LTV:CAC
- Gross and net margins
- Revenue per employee

## Cohort Analysis Approach

### Why Cohorts Matter for EdTech

Each monthly cohort of users behaves differently. Investors want to see:
- Retention curve by cohort (improving over time = good)
- Revenue per cohort over time (expansion within cohort)
- Payback by acquisition channel

### Cohort Revenue Model

```
| Cohort | Month 1 | Month 2 | Month 3 | ... | Month 12 |
|--------|---------|---------|---------|-----|----------|
| Jan-24 | 100 users | 85 users | 75 users | ... | 50 users |
| Feb-24 | 120 users | 102 users | 90 users | ... | ... |
| Mar-24 | 150 users | ... | ... | ... | ... |
```

Each cell = users remaining x ARPU for that cohort.

Total revenue = Sum of all active cohort contributions.

## Financial Model Outputs

### What Investors Want to See

1. **Revenue Growth:** 2-3x year-over-year for seed, 2-5x for Series A
2. **Path to Profitability:** When does the company become EBITDA positive?
3. **Capital Efficiency:** Revenue generated per dollar invested
4. **Scalability:** How margins improve with scale (operating leverage)
5. **Unit Economics Trend:** Improving LTV:CAC and payback over time
6. **Funding Requirements:** How much capital needed and for how long
7. **Use of Funds:** Allocation of investment across functions

### Model Scenarios

| Scenario | Assumption Set | Purpose |
|----------|---------------|---------|
| Base Case | Realistic assumptions | Primary fundraising narrative |
| Bull Case | Optimistic (faster growth, lower churn) | Shows upside potential |
| Bear Case | Conservative (slower growth, higher costs) | Shows minimum viable path |

## Estimated Costs and Timeline

| Activity | Timeline | Cost |
|----------|----------|------|
| Build financial model (in-house) | 2-4 weeks | In-house time |
| Financial model (outsourced to CA/advisor) | 1-2 weeks | Rs.50,000-2,00,000 |
| Model review by VC-experienced CFO | 1 week | Rs.25,000-75,000 |
| Financial model tools (subscription) | Ongoing | Rs.5,000-20,000/year |

### Recommended Tools

| Tool | Type | Best For |
|------|------|----------|
| Excel/Google Sheets | Spreadsheet | Universal, customizable |
| Causal.app | SaaS modeling | Scenario analysis, collaboration |
| Jirav | FP&A platform | Connected to accounting |
| Finmark | Startup-specific | Simple SaaS metrics modeling |
| Mosaic | FP&A | Series A+ companies |

## EdTech-Specific Considerations

1. **Seasonality:** EdTech revenue is seasonal (academic calendar: peak enrollments in June-July and January-February for India). Model monthly to capture this. Flat monthly projections are unrealistic and raise red flags.

2. **Content Library as Moat:** Investors value the content library as an asset. Show how content investment compounds (each new course adds perpetual revenue, reducing marginal cost of content over time).

3. **B2C vs B2B Mix:** If targeting both B2C students and B2B institutions, model separately. B2B has longer sales cycles but higher ACV and lower churn. Show the revenue mix evolution.

4. **Regulatory Risk Modeling:** Include a scenario where potential EdTech regulations affect user growth or pricing. Shows investor you have thought through risks.

5. **Network Effects:** Marketplace EdTech platforms (connecting instructors and students) should model network effects - more instructors attract more students and vice versa. Show the flywheel.

6. **India-Specific Pricing:** Indian EdTech pricing is significantly lower than global (Rs.500-5,000/month vs $50-500/month globally). Ensure model reflects India market pricing realities and path to premium/international expansion.

## Cross-References

- [Burn Rate and Runway](./burn-rate-runway.md) - Cash management model
- [Cap Table Management](../04-fundraising-readiness/cap-table-management.md) - Dilution modeling
- [Valuation Report](../04-fundraising-readiness/valuation-report.md) - DCF inputs from financial model
- [Due Diligence Preparation](../04-fundraising-readiness/due-diligence-preparation.md) - Model in data room
- [Accounting Software Setup](../03-accounting-bookkeeping/accounting-software-setup.md) - Actuals feeding into model

---

*Last updated: 2024. Financial modeling is iterative. Update monthly with actuals and revise projections quarterly. Benchmark against publicly available EdTech metrics from Tracxn, Inc42, and investor reports.*
