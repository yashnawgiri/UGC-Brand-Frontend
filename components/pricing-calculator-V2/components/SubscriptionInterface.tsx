import { Button } from "@/components/ui/button"
import { Users, Video, Star, FileText } from "lucide-react"
import { SelectedModules, CalculationResults, CurrencyMode } from "../types"
import { useCurrencyFormatter } from "../hooks/useCurrencyFormatter"

interface SubscriptionInterfaceProps {
  selectedModules: SelectedModules
  results: CalculationResults
  monthlyOrders: number
  aov: number
  currencyMode: CurrencyMode
  hasChangesSinceSubscription: boolean
  isSubscribed: boolean
  onClose: () => void
  onConfirm: () => void
}

export const SubscriptionInterface = ({
  selectedModules,
  results,
  monthlyOrders,
  aov,
  currencyMode,
  hasChangesSinceSubscription,
  isSubscribed,
  onClose,
  onConfirm,
}: SubscriptionInterfaceProps) => {
  const formatCurrency = useCurrencyFormatter(currencyMode)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[85vh] overflow-y-auto">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Subscribe to Ripples</h3>
          <p className="text-gray-600">Review your plan details and confirm your subscription</p>
        </div>

        {/* Plan Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 mb-6 border border-blue-200">
          <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">Your Plan Summary</h4>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Business Details */}
            <div className="space-y-3">
              <h5 className="font-semibold text-gray-800 mb-3 border-b border-blue-200 pb-2">
                Business Details
              </h5>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 font-medium">Monthly Orders:</span>
                  <span className="font-bold text-gray-900">{monthlyOrders.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 font-medium">Average Order Value:</span>
                  <span className="font-bold text-gray-900">{formatCurrency(aov)}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 font-medium">Selected Modules:</span>
                  <span className="font-bold text-gray-900">
                    {Object.values(selectedModules).filter(Boolean).length}
                  </span>
                </div>
              </div>
            </div>

            {/* Pricing Breakdown */}
            <div className="space-y-3">
              <h5 className="font-semibold text-gray-800 mb-3 border-b border-blue-200 pb-2">
                Pricing Breakdown
              </h5>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 font-medium">Base Platform Fee:</span>
                  <span className="font-bold text-gray-900">{formatCurrency(results.baseFee)}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 font-medium">Commission Fee:</span>
                  <span className="font-bold text-gray-900">{formatCurrency(results.totalRevenue)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-t-2 border-blue-300 mt-3">
                  <span className="font-bold text-gray-900">Total Monthly Fee:</span>
                  <span className="font-bold text-blue-600 text-xl">{formatCurrency(results.totalFee)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expected Returns */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4 mb-6 border border-green-200">
          <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">Expected Monthly Returns</h4>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-700 mb-1">{results.referralOrders}</div>
              <div className="text-gray-600 font-medium text-sm">Referral Orders</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-700 mb-1">{formatCurrency(results.referralOrders * aov)}</div>
              <div className="text-gray-600 font-medium text-sm">Referral Revenue</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-700 mb-1">
                {results.totalFee > 0 ? (((results.referralOrders * aov) / results.totalFee) * 100).toFixed(0) : 0}%
              </div>
              <div className="text-gray-600 font-medium text-sm">ROI</div>
            </div>
          </div>
        </div>

        {/* Selected Modules */}
        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">Your Selected Modules</h4>
          <div className="grid md:grid-cols-2 gap-3">
            {selectedModules.referral && (
              <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-blue-200">
                <Users className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Referral Program</div>
                  <div className="text-xs text-gray-600">Essential for growth</div>
                </div>
              </div>
            )}
            {selectedModules.ugc && (
              <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-green-200">
                <Video className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-semibold text-gray-900 text-sm">UGC Content</div>
                  <div className="text-xs text-gray-600">Brand amplification</div>
                </div>
              </div>
            )}
            {selectedModules.review && (
              <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-yellow-200">
                <Star className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Review Management</div>
                  <div className="text-xs text-gray-600">Social proof</div>
                </div>
              </div>
            )}
            {selectedModules.survey && (
              <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-purple-200">
                <FileText className="h-5 w-5 text-purple-600" />
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Survey Tools</div>
                  <div className="text-xs text-gray-600">Customer insights</div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-4">
          <Button variant="outline" onClick={onClose} className="flex-1 py-2">
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 font-semibold"
          >
            {!hasChangesSinceSubscription && isSubscribed ? "Edit Subscription" : "Confirm Subscription"}
          </Button>
        </div>
      </div>
    </div>
  )
} 