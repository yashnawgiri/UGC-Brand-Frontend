"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft } from "lucide-react"
import { usePricingCalculator } from "./hooks/usePricingCalculator"
import { ModuleSelection } from "./components/ModuleSelection"
import { RewardsConfiguration } from "./components/RewardsConfiguration"
import { BusinessAssumptions } from "./components/BusinessAssumptions"
import { FinalResults } from "./components/FinalResults"
import { SubscriptionInterface } from "./components/SubscriptionInterface"
import { ContactInfo } from "./components/ContactInfo"
import { MissingModulesPopup } from "./components/MissingModulesPopup"
import { TimedMissingModulesPopup } from "./components/TimedMissingModulesPopup"
import { MissingModulesBeforeSubscription } from "./components/MissingModulesBeforeSubscription"

export default function PricingCalculator() {
  const {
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
    hasChangesSinceSubscription,
    showTimedMissingModulesPopup,
    showMissingModulesBeforeSubscription,
    results,

    // Setters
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
    setShowTimedMissingModulesPopup,
    setShowMissingModulesBeforeSubscription,

    // Functions
    canProceedToStep,
    resetToDefaults,
    confirmSubscription,
  } = usePricingCalculator()

  const handleModuleToggle = (module: keyof typeof selectedModules) => {
    setSelectedModules((prev) => ({ ...prev, [module]: !prev[module] }))
  }

  const handleRewardConfigChange = (config: typeof rewardConfig) => {
    setRewardConfig(config)
  }

  const handleConversionRatesChange = (rates: typeof conversionRates) => {
    setConversionRates(rates)
  }

  const handleMonthlyOrdersChange = (value: number) => {
    setMonthlyOrders(value)
  }

  const handleAovChange = (value: number) => {
    setAov(value)
  }

  const handleEditSubscription = () => {
    setCurrentStep(1)
  }

  const handleConfirmSubscription = () => {
    setShowSubscriptionInterface(true)
  }

  const handleContactUs = () => {
    setShowContactInfo(true)
  }

  const handlePrevious = () => {
    setCurrentStep(Math.max(1, currentStep - 1))
  }

  const handleAddModules = () => {
    setShowMissingModulesPopup(false)
    setShowMissingModulesBeforeSubscription(false)
    setShowTimedMissingModulesPopup(false)
    setCurrentStep(1)
  }

  const handleContinueAnyway = () => {
    setShowMissingModulesPopup(false)
    setShowSubscriptionInterface(true)
  }

  const handleContinueToSubscribe = () => {
    setShowMissingModulesBeforeSubscription(false)
    setShowSubscriptionInterface(true)
  }

  const handleDismissTimedPopup = () => {
    setShowTimedMissingModulesPopup(false)
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-foreground">Ripples Pricing Calculator</h1>
          <p className="text-muted-foreground">Calculate your ROI with our referral marketing platform</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    currentStep >= step ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {step}
                </div>
                {step < 4 && <div className={`w-16 h-1 mx-2 ${currentStep > step ? "bg-blue-600" : "bg-gray-200"}`} />}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="mb-12">
          {currentStep === 1 && (
            <ModuleSelection
              selectedModules={selectedModules}
              onModuleToggle={handleModuleToggle}
              baseFeePerOrder={results.baseFeePerOrder}
              currencyMode={currencyMode}
              onCurrencyModeChange={setCurrencyMode}
            />
          )}
          {currentStep === 2 && (
            <RewardsConfiguration
              selectedModules={selectedModules}
              rewardConfig={rewardConfig}
              onRewardConfigChange={handleRewardConfigChange}
              aov={aov}
              currencyMode={currencyMode}
            />
          )}
          {currentStep === 3 && (
            <BusinessAssumptions
              selectedModules={selectedModules}
              conversionRates={conversionRates}
              onConversionRatesChange={handleConversionRatesChange}
              monthlyOrders={monthlyOrders}
              aov={aov}
              onMonthlyOrdersChange={handleMonthlyOrdersChange}
              onAovChange={handleAovChange}
              referralOrders={results.referralOrders}
              ugcOrders={results.ugcOrders}
              reviewOrders={results.reviewOrders}
              surveyOrders={results.surveyOrders}
              currencyMode={currencyMode}
            />
          )}
          {currentStep === 4 && (
            <FinalResults
              selectedModules={selectedModules}
              results={results}
              monthlyOrders={monthlyOrders}
              aov={aov}
              currencyMode={currencyMode}
              rewardConfig={rewardConfig}
              conversionRates={conversionRates}
              isSubscribed={isSubscribed}
              hasChangesSinceSubscription={hasChangesSinceSubscription}
              onEditSubscription={handleEditSubscription}
              onConfirmSubscription={handleConfirmSubscription}
              onContactUs={handleContactUs}
              onPrevious={handlePrevious}
              onReset={resetToDefaults}
              onShowMissingModulesBeforeSubscription={() => setShowMissingModulesBeforeSubscription(true)}
            />
          )}
        </div>

        {/* Navigation */}
        {currentStep < 4 && (
          <div className="flex justify-between max-w-4xl mx-auto">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
              disabled={!canProceedToStep(currentStep + 1)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white"
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Modals */}
        {showSubscriptionInterface && (
          <SubscriptionInterface
            selectedModules={selectedModules}
            results={results}
            monthlyOrders={monthlyOrders}
            aov={aov}
            currencyMode={currencyMode}
            hasChangesSinceSubscription={hasChangesSinceSubscription}
            isSubscribed={isSubscribed}
            onClose={() => setShowSubscriptionInterface(false)}
            onConfirm={confirmSubscription}
          />
        )}

        {showContactInfo && (
          <ContactInfo onClose={() => setShowContactInfo(false)} />
        )}

        {showMissingModulesPopup && (
          <MissingModulesPopup
            selectedModules={selectedModules}
            onAddModules={handleAddModules}
            onContinueAnyway={handleContinueAnyway}
            onClose={() => setShowMissingModulesPopup(false)}
          />
        )}

        {showTimedMissingModulesPopup && (
          <TimedMissingModulesPopup
            selectedModules={selectedModules}
            onAddModules={handleAddModules}
            onDismiss={handleDismissTimedPopup}
          />
        )}

        {showMissingModulesBeforeSubscription && (
          <MissingModulesBeforeSubscription
            selectedModules={selectedModules}
            onAddModules={handleAddModules}
            onContinueToSubscribe={handleContinueToSubscribe}
          />
        )}
      </div>
    </div>
  )
} 