# Burn Rate and Runway Management

## Overview

Understanding and managing burn rate is critical for EdTech startups navigating the pre-fundraising and post-fundraising periods. Burn rate represents how fast a startup consumes its cash reserves, while runway indicates how long the startup can survive before running out of money. Investors expect founders to demonstrate capital efficiency and clear understanding of cash management. Running out of cash is the primary reason startups fail, making burn rate management a core CFO responsibility.

This guide covers burn rate calculation, runway management, cash flow forecasting, fundraise timing, and capital efficiency benchmarks specific to Indian EdTech startups.

## Key Definitions

| Term | Definition | Formula |
|------|-----------|---------|
| **Gross Burn** | Total monthly cash expenditure (all outflows) | Sum of all monthly expenses |
| **Net Burn** | Monthly cash depletion (expense minus revenue) | Gross Burn - Monthly Revenue |
| **Runway** | Months until cash runs out | Cash Balance / Net Monthly Burn |
| **Cash Zero Date** | Projected date when cash balance hits zero | Current Date + Runway (months) |
| **Default Alive** | Will company reach profitability before running out of cash? | Revenue Growth Rate vs Expense Rate |
| **Capital Efficiency** | Revenue generated per unit of capital raised | ARR / Total Capital Raised |

## Burn Rate Calculation

### Gross Burn (Total Monthly Expenditure)

| Category | Typical Seed-Stage EdTech | Typical Series A EdTech |
|----------|--------------------------|------------------------|
| Salaries & Benefits | Rs.5-10 Lakh | Rs.20-40 Lakh |
| Technology (Cloud, Tools) | Rs.1-3 Lakh | Rs.5-10 Lakh |
| Content Development | Rs.1-2 Lakh | Rs.3-8 Lakh |
| Marketing & Growth | Rs.1-3 Lakh | Rs.10-25 Lakh |
| Office & Admin | Rs.0.5-1 Lakh | Rs.2-5 Lakh |
| Legal & Compliance | Rs.0.5-1 Lakh | Rs.1-3 Lakh |
| Miscellaneous | Rs.0.5-1 Lakh | Rs.1-2 Lakh |
| **Total Gross Burn** | **Rs.8-20 Lakh/month** | **Rs.40-90 Lakh/month** |

### Net Burn

```
Net Burn = Gross Burn - Revenue

Example (Seed Stage):
Gross Burn: Rs.12 Lakh/month
Monthly Revenue: Rs.3 Lakh/month
Net Burn: Rs.12 - Rs.3 = Rs.9 Lakh/month
```

### Runway Calculation

```
Runway (months) = Current Cash Balance / Net Monthly Burn

Example:
Cash Balance: Rs.90 Lakh (post seed round)
Net Burn: Rs.9 Lakh/month
Runway: 90 / 9 = 10 months
```

**Important:** Runway calculation should use AVERAGE net burn (not current month), accounting for planned increases in spend.

### Adjusted Runway (More Accurate)

Account for planned changes:
```
Adjusted Runway = Cash Balance / Projected Average Net Burn (next 12 months)

If planned monthly burn increases:
Month 1-3: Rs.9 Lakh
Month 4-6: Rs.12 Lakh (new hires)
Month 7-12: Rs.15 Lakh (marketing ramp)

Average: (9x3 + 12x3 + 15x6) / 12 = Rs.12.75 Lakh/month
Adjusted Runway: 90 / 12.75 = 7.1 months (significantly less than simple calculation)
```

## Cash Flow Forecasting Methodology

### Monthly Cash Flow Model

| Line Item | Jan | Feb | Mar | ... | Dec |
|-----------|-----|-----|-----|-----|-----|
| **Cash Inflows** | | | | | |
| Subscription Revenue (collected) | X | X | X | | X |
| Course Sales | X | X | X | | X |
| Other Income | X | X | X | | X |
| **Total Inflows** | X | X | X | | X |
| **Cash Outflows** | | | | | |
| Salaries (paid on 1st) | X | X | X | | X |
| Technology costs (monthly) | X | X | X | | X |
| Marketing spend | X | X | X | | X |
| Vendor payments (30-day lag) | X | X | X | | X |
| Office and admin | X | X | X | | X |
| Advance tax (Jun, Sep, Dec, Mar) | - | - | X | | X |
| GST payments (monthly) | X | X | X | | X |
| TDS payments (monthly by 7th) | X | X | X | | X |
| **Total Outflows** | X | X | X | | X |
| **Net Cash Flow** | +/- | +/- | +/- | | +/- |
| **Opening Cash** | X | X | X | | X |
| **Closing Cash** | X | X | X | | X |

### Cash Flow Timing Considerations

| Item | Timing Impact |
|------|--------------|
| Subscription revenue | Collected upfront (positive WC) |
| B2B institutional invoices | 30-60 day collection lag |
| Salary payments | Fixed, on 1st/7th of month |
| Cloud services (AWS/GCP) | Monthly billing, auto-debit |
| Marketing spend | Immediate (digital ads prepaid) |
| Vendor payments | 30-45 day credit period |
| TDS payment | By 7th of next month |
| GST payment | By 20th of next month |
| Advance tax | Jun 15, Sep 15, Dec 15, Mar 15 |
| Statutory audit | One-time annual outflow (Oct-Nov) |

## Trigger Points for Fundraising

### When to Start Fundraising

| Runway Remaining | Action |
|------------------|--------|
| 12+ months | Comfortable; can be selective about investors |
| 9-12 months | Begin relationship building; start conversations |
| 6-9 months | **Actively fundraising** - typical time to close a round |
| 3-6 months | Urgently fundraising; limited negotiation power |
| < 3 months | Emergency mode; bridge financing or cost cuts needed |

### Fundraising Timeline (India)

| Stage | Typical Duration (Start to Cash-in-Bank) |
|-------|------------------------------------------|
| Angel/Pre-Seed | 4-8 weeks |
| Seed (Rs.1-5 Cr) | 6-12 weeks |
| Series A (Rs.10-50 Cr) | 3-6 months |
| Series B+ | 4-8 months |

**Rule of Thumb:** Begin fundraising when you have 6-9 months of runway remaining. This provides a 3-6 month window to close without desperation.

### Milestone-Based Fundraising Triggers

| Metric | Seed Trigger | Series A Trigger |
|--------|-------------|-----------------|
| MRR | Rs.2-5 Lakh | Rs.15-30 Lakh |
| Users (Paying) | 200-500 | 2,000-10,000 |
| Revenue Growth (M/M) | 15-30% | 10-20% |
| LTV:CAC | > 2x | > 3x |
| Product-Market Fit | Strong signals | Confirmed |

## Capital Efficiency Benchmarks for Indian EdTech

### Median Burn Rates by Stage

| Stage | Monthly Gross Burn | Monthly Net Burn | Typical Runway Post-Round |
|-------|-------------------|-----------------|--------------------------|
| Pre-Seed | Rs.3-8 Lakh | Rs.3-7 Lakh | 12-18 months |
| Seed | Rs.8-15 Lakh | Rs.5-12 Lakh | 15-20 months |
| Series A | Rs.30-60 Lakh | Rs.15-45 Lakh | 18-24 months |
| Series B | Rs.60-150 Lakh | Rs.30-100 Lakh | 18-24 months |

### Capital Efficiency Metrics

| Metric | Good | Great | Formula |
|--------|------|-------|---------|
| Burn Multiple | < 2x | < 1.5x | Net Burn / Net New ARR |
| Magic Number | > 0.75 | > 1.0 | Net New ARR / Prior Quarter S&M Spend |
| Hype Ratio | > 0.5 | > 1.0 | ARR / Total Capital Raised |
| Rule of 40 | > 40 | > 60 | Revenue Growth % + Profit Margin % |

### Indian EdTech Benchmarks (2023-2024)

| Company Stage | Median Capital Raised | Median ARR Achieved | Efficiency (ARR/Capital) |
|--------------|----------------------|--------------------|-|
| Seed (18 months post) | Rs.3-5 Cr | Rs.50L-1.5Cr | 0.2-0.4x |
| Series A (18 months post) | Rs.15-30 Cr | Rs.5-15 Cr | 0.3-0.5x |
| Series B (18 months post) | Rs.50-150 Cr | Rs.20-60 Cr | 0.3-0.5x |

## Scenario Planning

### Three Scenarios Framework

| Parameter | Base Case | Bull Case | Bear Case |
|-----------|-----------|-----------|-----------|
| Revenue Growth (M/M) | 12% | 20% | 5% |
| Churn Rate | 5% | 3% | 8% |
| CAC | Rs.2,500 | Rs.1,800 | Rs.4,000 |
| Team Growth | +2/quarter | +3/quarter | +1/quarter |
| Marketing Spend | 30% of revenue | 40% of revenue | 20% of revenue |
| Break-even Month | Month 24 | Month 18 | Month 36 |
| Cash Zero (if no funding) | Month 14 | Month 18 | Month 10 |

### Monthly Review Process

1. **Week 1:** Update actuals in cash flow model
2. **Week 1:** Compare actuals vs forecast (variance analysis)
3. **Week 2:** Revise forward projections based on actuals
4. **Week 2:** Recalculate runway with updated projections
5. **Monthly:** Board update on cash position and runway
6. **Quarterly:** Deep review with scenarios update

## Cost Optimization Levers

### When Runway is Short (< 6 months)

| Lever | Impact | Implementation Time |
|-------|--------|---------------------|
| Pause non-essential hiring | High | Immediate |
| Reduce marketing spend (keep ROI-positive only) | Medium-High | 1-2 weeks |
| Negotiate vendor payment terms | Medium | 2-4 weeks |
| Switch to annual cloud commitments (discount) | Medium | 1 month |
| Sublease excess office space | Low-Medium | 1-2 months |
| Convert fixed costs to variable | Medium | 2-4 weeks |
| Reduce founder salaries | Low-Medium | Immediate |
| Defer non-critical product features | Medium | Immediate |
| Revenue acceleration (pricing, upsells) | Variable | 1-3 months |

### Structural Efficiency Improvements

| Area | Optimization | Typical Savings |
|------|-------------|-----------------|
| Cloud | Reserved instances, right-sizing | 30-50% on hosting |
| Marketing | Channel efficiency (cut underperforming) | 20-40% on CAC |
| Content | User-generated content, AI-assisted creation | 30-50% on content costs |
| Operations | Automation (billing, support, onboarding) | 20-30% on ops costs |
| Team | Remote/hybrid (reduce office costs) | 40-60% on real estate |
| SaaS tools | Audit and consolidate subscriptions | 15-25% on tools |

## Cash Management Best Practices

### For Pre-Fundraising Startups

1. **Maintain 2 months expenses in liquid savings** (not FD, immediately accessible)
2. **Track cash daily** (not just monthly)
3. **Separate operational and savings accounts** (for psychological budgeting)
4. **Never commit to expenses requiring future funding** (avoid "we will raise soon" spending)
5. **Invoice immediately** (do not delay billing for any reason)
6. **Collect upfront** (annual subscriptions > monthly for cash flow)
7. **Negotiate payment terms** (30-60 days with vendors, immediate with customers)

### Cash Cushion Recommendations

| Stage | Recommended Cash Cushion |
|-------|--------------------------|
| Pre-Revenue | 18-24 months runway (before fundraise) |
| Post-Seed | 15-20 months runway |
| Post-Series A | 18-24 months runway |
| Post-Series B | 24-36 months runway |

## Reporting to Board/Investors

### Monthly Cash Report (Minimum)

| Item | Content |
|------|---------|
| Opening Cash Balance | Rs.X |
| Revenue Collected | Rs.X |
| Total Expenses | Rs.X |
| Net Cash Flow | Rs.+/- X |
| Closing Cash Balance | Rs.X |
| Monthly Burn (Gross) | Rs.X |
| Monthly Burn (Net) | Rs.X |
| Runway (months) | X months |
| Cash Zero Date | DD-MM-YYYY |
| Variance vs Budget | +/- X% |

### Red Flag Indicators for Board

- Runway drops below 6 months
- Actual burn > 120% of budgeted burn for 2+ consecutive months
- Revenue growth stalls while burn increases
- LTV:CAC drops below 2x
- Net burn increasing faster than revenue growth

## EdTech-Specific Considerations

1. **Seasonal Cash Flow:** EdTech revenue is seasonal (peaks during enrollment seasons). Plan cash reserves to cover lean months (summer holidays in B2C, budget cycles in B2B).

2. **Content Investment Upfront:** Course/content creation requires upfront investment that generates revenue over time. Model content ROI separately (investment vs cumulative revenue per course).

3. **Marketing Spend Seasonality:** Increase marketing budget during enrollment seasons (June-July, January) for maximum ROI. Cut during off-season.

4. **B2B Collection Challenges:** Schools and universities (government) can take 60-90 days to pay. Factor this lag into cash flow projections. Consider TReDS for invoice discounting.

5. **Capital Efficiency Signal:** Indian EdTech investors (post-2022 correction) heavily value capital efficiency. Demonstrate that each rupee invested generates growing revenue. The "grow at all costs" era is over.

6. **Flexible Cost Structure:** Keep team lean and outsource content production where possible. Variable cost model (pay per content piece, freelance instructors) preserves runway vs fixed salary commitments.

## Cross-References

- [Financial Model Template](./financial-model-template.md) - Detailed projection model
- [Cap Table Management](../04-fundraising-readiness/cap-table-management.md) - Dilution from fundraise
- [Fundraising Instruments](../04-fundraising-readiness/fundraising-instruments.md) - Bridge financing options
- [Accounting Software Setup](../03-accounting-bookkeeping/accounting-software-setup.md) - Cash flow reports
- [Current Account Setup](../01-banking-accounts/current-account-setup.md) - Banking for cash management
- [Cost Estimation](/04-Pre-Fundraising-Checklist/cost-estimation.md) - Pre-fundraise cost planning

---

*Last updated: 2024. Burn rate benchmarks are based on Indian startup ecosystem data (2022-2024). Market conditions affect optimal burn rates. Consult with experienced startup CFOs and advisors for stage-appropriate guidance.*
