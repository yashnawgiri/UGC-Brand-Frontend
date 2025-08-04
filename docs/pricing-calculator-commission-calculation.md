# Ripples Commission Fee Calculation Documentation

## Overview
The Ripples Commission Fee is calculated as the sum of all individual commission components based on the enabled modules and user inputs.

## Formula
```
Total Ripples Commission Fee = Referral Commission + UGC Commission + Review Commission + Survey Commission + Marketplace Commission
```

## Individual Commission Components

### 1. Referral Commission
**Formula:** `Referral Commission = Referral Orders × AOV × 5%`

**Calculation:**
- Referral Orders = `(Monthly Orders × Referral Rate %) ÷ 100`
- AOV = Average Order Value (user input)
- Commission Rate = 5% (fixed)

**Example:**
- Monthly Orders: 1,000
- Referral Rate: 5%
- AOV: ₹1,000
- Referral Orders = (1,000 × 5) ÷ 100 = 50 orders
- Referral Commission = 50 × ₹1,000 × 5% = ₹2,500

### 2. UGC Commission
**Formula:** `UGC Commission = UGC Orders × ₹800`

**Calculation:**
- UGC Orders = `(Monthly Orders × UGC Rate %) ÷ 100`
- Fixed Revenue per Reel = ₹800 (fixed)

**Example:**
- Monthly Orders: 1,000
- UGC Rate: 1%
- UGC Orders = (1,000 × 1) ÷ 100 = 10 orders
- UGC Commission = 10 × ₹800 = ₹8,000

### 3. Review Commission
**Formula:** `Review Commission = Review Orders × ₹100`

**Calculation:**
- Review Orders = `(Monthly Orders × Review Rate %) ÷ 100`
- Fixed Commission per Review = ₹100 (50% of ₹200 reward)

**Example:**
- Monthly Orders: 1,000
- Review Rate: 1%
- Review Orders = (1,000 × 1) ÷ 100 = 10 orders
- Review Commission = 10 × ₹100 = ₹1,000

### 4. Survey Commission
**Formula:** `Survey Commission = Survey Orders × ₹25`

**Calculation:**
- Survey Orders = `(Monthly Orders × Survey Rate %) ÷ 100`
- Fixed Commission per Survey = ₹25 (50% of ₹50 reward)

**Example:**
- Monthly Orders: 1,000
- Survey Rate: 1%
- Survey Orders = (1,000 × 1) ÷ 100 = 10 orders
- Survey Commission = 10 × ₹25 = ₹250

### 5. Marketplace Commission
**Formula:** `Marketplace Commission = Marketplace Transaction Value × 10%`

**Calculation:**
- Marketplace Users = `(MAU × Marketplace Usage %) ÷ 100` (only if Monthly Orders > 0)
- Marketplace Transaction Value = Marketplace Users × AOV
- Commission Rate = 10% (fixed)

**Example:**
- MAU: 100,000
- Marketplace Usage: 10%
- AOV: ₹1,000
- Marketplace Users = (100,000 × 10) ÷ 100 = 10,000 users
- Marketplace Transaction Value = 10,000 × ₹1,000 = ₹10,000,000
- Marketplace Commission = ₹10,000,000 × 10% = ₹1,000,000

## Fixed Assumptions

| Parameter | Value | Description |
|-----------|-------|-------------|
| AOV (Average Order Value) | ₹1,000 | Default average order value |
| MAU (Monthly Active Users) | 100,000 | Default monthly active users |
| Referrer Share | ₹100 | 10% of AOV |
| Ripples Share per Referral | ₹50 | Fixed amount per referral |
| UGC Revenue per Reel | ₹800 | Fixed revenue to Ripples |
| Review Reward | ₹200 | Total reward per review |
| Review Commission to Ripples | ₹100 | 50% of review reward |
| Survey Reward | ₹50 | Total reward per survey |
| Survey Commission to Ripples | ₹25 | 50% of survey reward |
| Marketplace Usage Percent | 10% | % of MAU that buy via marketplace |
| Marketplace Commission Percent | 10% | Commission on marketplace transactions |
| USD to INR Exchange Rate | 85 | 1 USD = ₹85 |

## Commission Rates

| Module | Commission Rate | Description |
|--------|----------------|-------------|
| Referral | 5% | Percentage of order value |
| UGC | ₹800 per reel | Fixed revenue to Ripples |
| Review | 50% of reward | ₹100 per review |
| Survey | 50% of reward | ₹25 per survey |
| Marketplace | 10% | Percentage of transaction value |

## Edge Cases

### When Monthly Orders = 0
- All commission components = 0
- Marketplace Users = 0 (prevents marketplace commission calculation)
- Total Ripples Commission Fee = ₹0

### Input Validation
- All percentage rates are clamped between 0% and 100%
- All numeric inputs are prevented from being negative
- Empty inputs are treated as 0

## Complete Example Calculation

**Inputs:**
- Monthly Orders: 5,000
- AOV: ₹1,000
- MAU: 100,000
- Referral Rate: 5%
- UGC Rate: 1%
- Review Rate: 1%
- Survey Rate: 1%
- Marketplace Usage: 10%

**Calculations:**
1. Referral Commission = (5,000 × 5% × ₹1,000 × 5%) = ₹12,500
2. UGC Commission = (5,000 × 1% × ₹800) = ₹40,000
3. Review Commission = (5,000 × 1% × ₹100) = ₹5,000
4. Survey Commission = (5,000 × 1% × ₹25) = ₹1,250
5. Marketplace Commission = (100,000 × 10% × ₹1,000 × 10%) = ₹10,000,000

**Total Ripples Commission Fee = ₹10,058,750**

## Base Platform Fee
**Formula:** `Base Platform Fee = Monthly Orders × ₹3`

**Example:**
- Monthly Orders: 5,000
- Base Platform Fee = 5,000 × ₹3 = ₹15,000

## Total Fee
**Formula:** `Total Fee = Base Platform Fee + Total Ripples Commission Fee`

**Example:**
- Base Platform Fee: ₹15,000
- Total Ripples Commission Fee: ₹10,058,750
- Total Fee = ₹15,000 + ₹10,058,750 = ₹10,073,750

## Module Enablement

The pricing calculator includes the following modules with their default states:

| Module | Enabled | Multiplier | Description |
|--------|---------|------------|-------------|
| Referral | ✅ | 1 | Referral marketing system |
| UGC (Reels/Stories) | ✅ | 1 | User-generated content creation |
| Reviews | ❌ | 0 | Review management system |
| WhatsApp/Email/Page | ❌ | 0 | Communication tools |
| Marketplace | ❌ | 0 | Marketplace functionality |
| Survey | ✅ | 1 | Survey and feedback tools |

## Currency Support

The calculator supports both INR (₹) and USD ($) with automatic conversion:
- Default currency: INR (₹)
- Exchange rate: 1 USD = ₹85
- All calculations are performed in INR internally
- Display can be toggled between INR and USD

## Technical Implementation

### Key Variables
```typescript
// User inputs
monthlyOrders: number
aov: number
mau: number
currencyMode: "INR" | "USD"

// Editable assumptions
assumptions: {
  referralRate: number
  ugcRate: number
  reviewRate: number
  surveyRate: number
  marketplaceUsage: number
}

// Fixed assumptions
fixedAssumptions: {
  aov: 1000
  mau: 100000
  referrerShare: 100
  ripplesSharePerReferral: 50
  ugcRevenuePerReel: 800
  reviewReward: 200
  reviewCommissionToRipples: 100
  surveyReward: 50
  surveyCommissionToRipples: 25
  marketplaceUsagePercent: 10
  marketplaceCommissionPercent: 10
  usdToInr: 85
}
```

### Calculation Functions
```typescript
// Base fee calculation
const baseFee = monthlyOrders * 3

// Commission calculations
const referralCommission = referralOrders * aov * 0.05
const ugcCommission = ugcOrders * 800
const reviewCommission = reviewOrders * 100
const surveyCommission = surveyOrders * 25
const marketplaceCommission = marketplaceTransactionValue * 0.10

// Total calculation
const totalRevenue = referralCommission + ugcCommission + reviewCommission + surveyCommission + marketplaceCommission
const totalFee = baseFee + totalRevenue
```

## Validation Rules

1. **Monthly Orders**: 0 to 50,000 (step: 100)
2. **AOV**: 0 to unlimited (positive numbers only)
3. **MAU**: 0 to unlimited (step: 1,000)
4. **All Rates**: 0% to 100% (step: 0.1%)
5. **Currency**: INR or USD only

## Error Handling

- Negative values are automatically converted to 0
- Empty inputs are treated as 0
- Invalid numeric inputs are ignored
- Marketplace commission is only calculated when monthly orders > 0
- All calculations handle edge cases gracefully 