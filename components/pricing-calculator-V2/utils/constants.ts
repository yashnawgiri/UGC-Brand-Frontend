import { SelectedModules, RewardConfig, ConversionRates, CurrencyMode } from "../types"

export const DEFAULT_SELECTED_MODULES: SelectedModules = {
  referral: true, // Always enabled
  ugc: false,
  survey: false,
  review: false,
}

export const DEFAULT_REWARD_CONFIG: RewardConfig = {
  referralPercent: 10,
  ugcPercent: 80,
  reviewAmount: 200,
  surveyAmount: 50,
}

export const DEFAULT_CONVERSION_RATES: ConversionRates = {
  referralRate: 5,
  ugcRate: 1,
  reviewRate: 1,
  surveyRate: 1,
}

export const DEFAULT_VALUES = {
  monthlyOrders: 5000,
  aov: 1000,
  currencyMode: "INR" as CurrencyMode,
  currentStep: 1,
} 