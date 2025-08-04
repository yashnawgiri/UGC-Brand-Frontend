import { SelectedModules, RewardConfig, ConversionRates, FixedAssumptions, CalculationResults, CurrencyMode } from "../types"

export const FIXED_ASSUMPTIONS: FixedAssumptions = {
  usdToInr: 85,
}

export const calculateBasePricing = (selectedModules: SelectedModules, monthlyOrders: number, currencyMode: CurrencyMode) => {
  // Base fee per order in the current currency
  const baseFeePerOrder =
    1 + // Referral is always included
    (selectedModules.ugc ? 1 : 0) +
    (selectedModules.survey ? 1 : 0) +
    (selectedModules.review ? 0 : 0) // Review is free

  const baseFee = monthlyOrders * baseFeePerOrder

  return { baseFeePerOrder, baseFee }
}

export const calculateMetrics = (
  selectedModules: SelectedModules,
  conversionRates: ConversionRates,
  monthlyOrders: number
) => {
  const referralOrders = Math.round((monthlyOrders * conversionRates.referralRate) / 100)
  const ugcOrders = selectedModules.ugc ? Math.round((monthlyOrders * conversionRates.ugcRate) / 100) : 0
  const reviewOrders = selectedModules.review ? Math.round((monthlyOrders * conversionRates.reviewRate) / 100) : 0
  const surveyOrders = selectedModules.survey ? Math.round((monthlyOrders * conversionRates.surveyRate) / 100) : 0

  return { referralOrders, ugcOrders, reviewOrders, surveyOrders }
}

export const calculateCommissions = (
  selectedModules: SelectedModules,
  rewardConfig: RewardConfig,
  aov: number,
  referralOrders: number,
  ugcOrders: number,
  reviewOrders: number,
  surveyOrders: number,
  currencyMode: CurrencyMode
) => {
  // AOV is stored in the current currency mode, so no conversion needed for calculations
  const effectiveAov = aov
  
  const ugcCashbackPerOrder = (effectiveAov * rewardConfig.ugcPercent) / 100
  const referralCommission = referralOrders * effectiveAov * 0.05 // 5% commission
  const ugcCommission = selectedModules.ugc ? ugcOrders * (ugcCashbackPerOrder * 0.5) : 0
  
  // Reward amounts are stored in the current currency mode, so no conversion needed for calculations
  const effectiveReviewAmount = rewardConfig.reviewAmount
  const effectiveSurveyAmount = rewardConfig.surveyAmount
  
  const reviewCommission = selectedModules.review ? reviewOrders * (effectiveReviewAmount * 0.5) : 0
  const surveyCommission = selectedModules.survey ? surveyOrders * (effectiveSurveyAmount * 0.5) : 0

  return {
    ugcCashbackPerOrder,
    referralCommission,
    ugcCommission,
    reviewCommission,
    surveyCommission,
  }
}

export const calculateTotalResults = (
  baseFee: number,
  referralCommission: number,
  ugcCommission: number,
  reviewCommission: number,
  surveyCommission: number
) => {
  const totalRevenue = referralCommission + ugcCommission + reviewCommission + surveyCommission
  const totalFee = baseFee + totalRevenue

  return { totalRevenue, totalFee }
}

export const calculateAllResults = (
  selectedModules: SelectedModules,
  rewardConfig: RewardConfig,
  conversionRates: ConversionRates,
  monthlyOrders: number,
  aov: number,
  currencyMode: CurrencyMode
): CalculationResults => {
  const { baseFeePerOrder, baseFee } = calculateBasePricing(selectedModules, monthlyOrders, currencyMode)
  const { referralOrders, ugcOrders, reviewOrders, surveyOrders } = calculateMetrics(
    selectedModules,
    conversionRates,
    monthlyOrders
  )
  const { ugcCashbackPerOrder, referralCommission, ugcCommission, reviewCommission, surveyCommission } =
    calculateCommissions(selectedModules, rewardConfig, aov, referralOrders, ugcOrders, reviewOrders, surveyOrders, currencyMode)
  const { totalRevenue, totalFee } = calculateTotalResults(
    baseFee,
    referralCommission,
    ugcCommission,
    reviewCommission,
    surveyCommission
  )

  return {
    baseFeePerOrder,
    baseFee,
    referralOrders,
    ugcOrders,
    reviewOrders,
    surveyOrders,
    ugcCashbackPerOrder,
    referralCommission,
    ugcCommission,
    reviewCommission,
    surveyCommission,
    totalRevenue,
    totalFee,
  }
} 