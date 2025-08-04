export interface SelectedModules {
  referral: boolean // Always enabled
  ugc: boolean
  survey: boolean
  review: boolean
}

export interface RewardConfig {
  referralPercent: number
  ugcPercent: number
  reviewAmount: number
  surveyAmount: number
}

export interface ConversionRates {
  referralRate: number
  ugcRate: number
  reviewRate: number
  surveyRate: number
}

export interface FixedAssumptions {
  usdToInr: number
}

export interface CalculationResults {
  baseFeePerOrder: number
  baseFee: number
  referralOrders: number
  ugcOrders: number
  reviewOrders: number
  surveyOrders: number
  ugcCashbackPerOrder: number
  referralCommission: number
  ugcCommission: number
  reviewCommission: number
  surveyCommission: number
  totalRevenue: number
  totalFee: number
}

export type CurrencyMode = "INR" | "USD"

export interface PricingCalculatorState {
  isSubscribed: boolean
  currentStep: number
  monthlyOrders: number
  aov: number
  currencyMode: CurrencyMode
  showSubscribePopup: boolean
  selectedModules: SelectedModules
  rewardConfig: RewardConfig
  conversionRates: ConversionRates
  showMissingModulesPopup: boolean
  showSubscriptionInterface: boolean
  showContactInfo: boolean
  lastSubscribedConfig: any
  hasChangesSinceSubscription: boolean
  showTimedMissingModulesPopup: boolean
  showMissingModulesBeforeSubscription: boolean
}

export interface MissingModule {
  name: string
  benefit: string
  icon: any
  color: string
}

export interface SubscriptionConfig {
  isSubscribed: boolean
  currentConfig: {
    selectedModules: SelectedModules
    rewardConfig: RewardConfig
    conversionRates: ConversionRates
    monthlyOrders: number
    aov: number
    currencyMode: CurrencyMode
    currentStep: number
  }
  lastSubscribedConfig: {
    selectedModules: SelectedModules
    rewardConfig: RewardConfig
    conversionRates: ConversionRates
    monthlyOrders: number
    aov: number
    currencyMode: CurrencyMode
    currentStep: number
  }
} 