"use client"

import { useState, useEffect } from "react"
import { SelectedModules, RewardConfig, ConversionRates, CurrencyMode } from "../types"
import { calculateAllResults } from "../utils/calculations"
import { loadSubscriptionConfig, saveCurrentConfig, clearSubscriptionConfig } from "../utils/storage"
import { DEFAULT_SELECTED_MODULES, DEFAULT_REWARD_CONFIG, DEFAULT_CONVERSION_RATES, DEFAULT_VALUES } from "../utils/constants"

export const usePricingCalculator = () => {
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [currentStep, setCurrentStep] = useState(DEFAULT_VALUES.currentStep)
  const [monthlyOrders, setMonthlyOrders] = useState(DEFAULT_VALUES.monthlyOrders)
  const [aov, setAov] = useState(DEFAULT_VALUES.aov)
  const [currencyMode, setCurrencyMode] = useState<CurrencyMode>(DEFAULT_VALUES.currencyMode)

  const [selectedModules, setSelectedModules] = useState<SelectedModules>(DEFAULT_SELECTED_MODULES)

  const [rewardConfig, setRewardConfig] = useState<RewardConfig>(DEFAULT_REWARD_CONFIG)

  const [conversionRates, setConversionRates] = useState<ConversionRates>(DEFAULT_CONVERSION_RATES)

  const [showMissingModulesPopup, setShowMissingModulesPopup] = useState(false)
  const [showSubscriptionInterface, setShowSubscriptionInterface] = useState(false)
  const [showContactInfo, setShowContactInfo] = useState(false)
  const [lastSubscribedConfig, setLastSubscribedConfig] = useState<any>(null)
  const [hasChangesSinceSubscription, setHasChangesSinceSubscription] = useState(false)
  const [showTimedMissingModulesPopup, setShowTimedMissingModulesPopup] = useState(false)
  const [showMissingModulesBeforeSubscription, setShowMissingModulesBeforeSubscription] = useState(false)

  // Load configuration on mount
  useEffect(() => {
    const subscriptionConfig = loadSubscriptionConfig()
    
    if (subscriptionConfig) {
      // Set subscription status and step
      if (subscriptionConfig.isSubscribed) {
        setIsSubscribed(true)
        setCurrentStep(4) // Always show final step for subscribed users
        
        // For subscribed users, restore from lastSubscribedConfig if available
        if (subscriptionConfig.lastSubscribedConfig) {
          const lastConfig = subscriptionConfig.lastSubscribedConfig
          setSelectedModules(lastConfig.selectedModules || DEFAULT_SELECTED_MODULES)
          setRewardConfig(lastConfig.rewardConfig || DEFAULT_REWARD_CONFIG)
          setConversionRates(lastConfig.conversionRates || DEFAULT_CONVERSION_RATES)
          setMonthlyOrders(lastConfig.monthlyOrders || DEFAULT_VALUES.monthlyOrders)
          setAov(lastConfig.aov || DEFAULT_VALUES.aov)
          setCurrencyMode(lastConfig.currencyMode || DEFAULT_VALUES.currencyMode)
          setLastSubscribedConfig(lastConfig)
        } else if (subscriptionConfig.currentConfig) {
          // Fallback to currentConfig if lastSubscribedConfig is not available
          const config = subscriptionConfig.currentConfig
          setSelectedModules(config.selectedModules || DEFAULT_SELECTED_MODULES)
          setRewardConfig(config.rewardConfig || DEFAULT_REWARD_CONFIG)
          setConversionRates(config.conversionRates || DEFAULT_CONVERSION_RATES)
          setMonthlyOrders(config.monthlyOrders || DEFAULT_VALUES.monthlyOrders)
          setAov(config.aov || DEFAULT_VALUES.aov)
          setCurrencyMode(config.currencyMode || DEFAULT_VALUES.currencyMode)
        }
      } else {
        // For non-subscribed users, restore from currentConfig
        if (subscriptionConfig.currentConfig) {
          const config = subscriptionConfig.currentConfig
          setSelectedModules(config.selectedModules || DEFAULT_SELECTED_MODULES)
          setRewardConfig(config.rewardConfig || DEFAULT_REWARD_CONFIG)
          setConversionRates(config.conversionRates || DEFAULT_CONVERSION_RATES)
          setMonthlyOrders(config.monthlyOrders || DEFAULT_VALUES.monthlyOrders)
          setAov(config.aov || DEFAULT_VALUES.aov)
          setCurrencyMode(config.currencyMode || DEFAULT_VALUES.currencyMode)
          setCurrentStep(config.currentStep || DEFAULT_VALUES.currentStep)
        }
        
        // Load last subscribed configuration for change detection
        if (subscriptionConfig.lastSubscribedConfig) {
          setLastSubscribedConfig(subscriptionConfig.lastSubscribedConfig)
        }
      }
    }
  }, [])

  // Check for changes since last subscription
  useEffect(() => {
    if (isSubscribed && lastSubscribedConfig) {
      const currentConfig = {
        selectedModules,
        rewardConfig,
        conversionRates,
        monthlyOrders,
        aov,
        currencyMode,
      }
      
      const hasChanges = JSON.stringify(currentConfig) !== JSON.stringify(lastSubscribedConfig)
      setHasChangesSinceSubscription(hasChanges)
    } else if (isSubscribed && !lastSubscribedConfig) {
      setHasChangesSinceSubscription(false)
    }
  }, [selectedModules, rewardConfig, conversionRates, monthlyOrders, aov, currencyMode, isSubscribed, lastSubscribedConfig])

  // Trigger missing modules popup immediately when entering Step 4
  useEffect(() => {
    if (currentStep === 4) {
      const missingModules = []
      if (!selectedModules.ugc) missingModules.push("UGC")
      if (!selectedModules.review) missingModules.push("Review")
      if (!selectedModules.survey) missingModules.push("Survey")
      
      if (missingModules.length > 0) {
        setShowTimedMissingModulesPopup(true)
      }
    }
  }, [currentStep, selectedModules])

  // Save configuration changes
  useEffect(() => {
    saveCurrentConfig(
      selectedModules,
      rewardConfig,
      conversionRates,
      monthlyOrders,
      aov,
      currencyMode,
      isSubscribed,
      currentStep
    )
  }, [selectedModules, rewardConfig, conversionRates, monthlyOrders, aov, currencyMode, isSubscribed, currentStep])

  // Calculate results
  const results = calculateAllResults(selectedModules, rewardConfig, conversionRates, monthlyOrders, aov, currencyMode)

  const canProceedToStep = (step: number) => {
    switch (step) {
      case 2:
        return true // Module selection is always valid (referral is always selected)
      case 3:
        return true // Reward config is always valid
      case 4:
        return monthlyOrders > 0 && aov > 0
      default:
        return true
    }
  }

  const resetToDefaults = () => {
    setCurrentStep(DEFAULT_VALUES.currentStep)
    setSelectedModules(DEFAULT_SELECTED_MODULES)
    setRewardConfig(DEFAULT_REWARD_CONFIG)
    setConversionRates(DEFAULT_CONVERSION_RATES)
    setMonthlyOrders(DEFAULT_VALUES.monthlyOrders)
    setAov(DEFAULT_VALUES.aov)
    setCurrencyMode(DEFAULT_VALUES.currencyMode)
    setIsSubscribed(false)
    setLastSubscribedConfig(null)
    setHasChangesSinceSubscription(false)
    setShowTimedMissingModulesPopup(false)
    setShowMissingModulesBeforeSubscription(false)
    clearSubscriptionConfig()
  }

  const confirmSubscription = () => {
    const config = {
      selectedModules,
      rewardConfig,
      conversionRates,
      monthlyOrders,
      aov,
      currencyMode,
    }
    
    saveCurrentConfig(selectedModules, rewardConfig, conversionRates, monthlyOrders, aov, currencyMode, true, currentStep)
    setShowSubscriptionInterface(false)
    setIsSubscribed(true)
    setLastSubscribedConfig(config)
    setHasChangesSinceSubscription(false)
    // TODO: Replace with proper toast notification
    // alert("Subscription confirmed! Welcome to Ripples!")
  }

  return {
    // State
    isSubscribed,
    currentStep,
    monthlyOrders,
    aov,
    currencyMode,
    selectedModules,
    rewardConfig,
    conversionRates,
    showMissingModulesPopup,
    showSubscriptionInterface,
    showContactInfo,
    lastSubscribedConfig,
    hasChangesSinceSubscription,
    showTimedMissingModulesPopup,
    showMissingModulesBeforeSubscription,
    results,

    // Setters
    setIsSubscribed,
    setCurrentStep,
    setMonthlyOrders,
    setAov,
    setCurrencyMode,
    setSelectedModules,
    setRewardConfig,
    setConversionRates,
    setShowMissingModulesPopup,
    setShowSubscriptionInterface,
    setShowContactInfo,
    setLastSubscribedConfig,
    setHasChangesSinceSubscription,
    setShowTimedMissingModulesPopup,
    setShowMissingModulesBeforeSubscription,

    // Functions
    canProceedToStep,
    resetToDefaults,
    confirmSubscription,
  }
} 