import { SubscriptionConfig, SelectedModules, RewardConfig, ConversionRates, CurrencyMode } from "../types"

const STORAGE_KEY = "subscription_config"

export const loadSubscriptionConfig = (): SubscriptionConfig | null => {
  try {
    const subscriptionConfigStr = localStorage.getItem(STORAGE_KEY)
    if (subscriptionConfigStr) {
      return JSON.parse(subscriptionConfigStr)
    }
  } catch (error) {
    console.error("Error loading subscription configuration:", error)
  }
  return null
}

export const saveSubscriptionConfig = (config: SubscriptionConfig) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
  } catch (error) {
    console.error("Error saving subscription configuration:", error)
  }
}

export const saveCurrentConfig = (
  selectedModules: SelectedModules,
  rewardConfig: RewardConfig,
  conversionRates: ConversionRates,
  monthlyOrders: number,
  aov: number,
  currencyMode: CurrencyMode,
  isSubscribed: boolean,
  currentStep: number
) => {
  const currentConfig = {
    selectedModules,
    rewardConfig,
    conversionRates,
    monthlyOrders,
    aov,
    currencyMode,
    currentStep,
  }

  const existingConfig = loadSubscriptionConfig()
  const subscriptionConfig: SubscriptionConfig = {
    isSubscribed: existingConfig?.isSubscribed || isSubscribed,
    currentConfig,
    lastSubscribedConfig: isSubscribed ? currentConfig : existingConfig?.lastSubscribedConfig || currentConfig,
  }

  saveSubscriptionConfig(subscriptionConfig)
}

export const clearSubscriptionConfig = () => {
  localStorage.removeItem(STORAGE_KEY)
} 