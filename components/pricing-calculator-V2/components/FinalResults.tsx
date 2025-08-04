import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Users, Star, Video, FileText, Check, ArrowRight, ArrowLeft, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { SelectedModules, CalculationResults, CurrencyMode, RewardConfig, ConversionRates } from "../types"
import { useCurrencyFormatter } from "../hooks/useCurrencyFormatter"

interface FinalResultsProps {
  selectedModules: SelectedModules
  results: CalculationResults
  monthlyOrders: number
  aov: number
  currencyMode: CurrencyMode
  rewardConfig: RewardConfig
  conversionRates: ConversionRates
  isSubscribed: boolean
  hasChangesSinceSubscription: boolean
  onEditSubscription: () => void
  onConfirmSubscription: () => void
  onContactUs: () => void
  onPrevious: () => void
  onReset: () => void
  onShowMissingModulesBeforeSubscription: () => void
}

export const FinalResults = ({
  selectedModules,
  results,
  monthlyOrders,
  aov,
  currencyMode,
  rewardConfig,
  conversionRates,
  isSubscribed,
  hasChangesSinceSubscription,
  onEditSubscription,
  onConfirmSubscription,
  onContactUs,
  onPrevious,
  onReset,
  onShowMissingModulesBeforeSubscription,
}: FinalResultsProps) => {
  const formatCurrency = useCurrencyFormatter(currencyMode)

  const handleSubscribeClick = () => {
    const missingModules = []
    if (!selectedModules.ugc)
      missingModules.push({
        name: "UGC Content",
        benefit: "Brand amplification through customer-created reels and stories",
      })
    if (!selectedModules.review)
      missingModules.push({ name: "Review Management", benefit: "Social proof and credibility building" })
    if (!selectedModules.survey)
      missingModules.push({ name: "Survey Tools", benefit: "Valuable customer insights and feedback" })

    if (missingModules.length > 0) {
      // Trigger the missing modules before subscription popup
      onShowMissingModulesBeforeSubscription()
    } else {
      onConfirmSubscription()
    }
  }

  const handleSubscribedButtonClick = () => {
    if (hasChangesSinceSubscription) {
      // Check for missing modules first
      const missingModules = []
      if (!selectedModules.ugc)
        missingModules.push({
          name: "UGC Content",
          benefit: "Brand amplification through customer-created reels and stories",
        })
      if (!selectedModules.review)
        missingModules.push({ name: "Review Management", benefit: "Social proof and credibility building" })
      if (!selectedModules.survey)
        missingModules.push({ name: "Survey Tools", benefit: "Valuable customer insights and feedback" })

      if (missingModules.length > 0) {
        // Trigger the missing modules before subscription popup
        onShowMissingModulesBeforeSubscription()
      } else {
        onConfirmSubscription()
      }
    } else {
      onEditSubscription()
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold mb-2">Your Ripples Pricing Estimate</h2>
        <p className="text-muted-foreground">
          Based on your configuration, here's your estimated monthly investment and expected returns.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Pricing Overview */}
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl text-foreground">
              {formatCurrency(results.totalFee)} <span className="text-lg text-muted-foreground">/month</span>
            </CardTitle>
            <p className="text-muted-foreground">{monthlyOrders.toLocaleString()} orders/month</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
                             <div className="flex justify-between">
                 <div className="flex items-center gap-2">
                   <span className="text-muted-foreground text-sm">Base Platform Fee</span>
                   <TooltipProvider>
                     <Tooltip>
                       <TooltipTrigger asChild>
                         <Info className="h-3 w-3 text-blue-600 cursor-help" />
                       </TooltipTrigger>
                       <TooltipContent>
                         <p>
                           {formatCurrency(results.baseFeePerOrder)} per order × {monthlyOrders.toLocaleString()} orders
                         </p>
                       </TooltipContent>
                     </Tooltip>
                   </TooltipProvider>
                 </div>
                 <span className="text-foreground font-semibold text-sm">{formatCurrency(results.baseFee)}</span>
               </div>
                             <div className="flex justify-between">
                 <div className="flex items-center gap-2">
                   <span className="text-muted-foreground text-sm">Commission Fee</span>
                   <TooltipProvider>
                     <Tooltip>
                       <TooltipTrigger asChild>
                         <Info className="h-3 w-3 text-blue-600 cursor-help" />
                       </TooltipTrigger>
                       <TooltipContent>
                         <p>Based on customer rewards and our commission rates</p>
                       </TooltipContent> 
                     </Tooltip>
                   </TooltipProvider>
                 </div>
                 <span className="text-foreground font-semibold text-sm">{formatCurrency(results.totalRevenue)}</span>
               </div>
              <div className="border-t border-border pt-2">
                <div className="flex justify-between font-semibold">
                  <span className="text-foreground">Total Estimated Fee</span>
                  <span className="text-foreground">{formatCurrency(results.totalFee)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* What You Get for Your Investment */}
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-foreground text-lg">
              <TrendingUp className="h-4 w-4" />
              What You Get
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Users className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-foreground font-semibold text-sm">{results.referralOrders} Referral Orders</div>
                  <div className="text-muted-foreground text-xs">
                    <span className="font-medium text-green-700">{formatCurrency(results.referralOrders * aov)}</span> revenue
                  </div>
                </div>
              </div>

              {selectedModules.ugc && (
                <div className="flex items-start gap-2">
                  <Video className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-foreground font-semibold text-sm">{results.ugcOrders} UGC Pieces</div>
                    <div className="text-muted-foreground text-xs">Brand amplification</div>
                  </div>
                </div>
              )}

              {selectedModules.review && (
                <div className="flex items-start gap-2">
                  <Star className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-foreground font-semibold text-sm">{results.reviewOrders} Reviews</div>
                    <div className="text-muted-foreground text-xs">Social proof</div>
                  </div>
                </div>
              )}

              {selectedModules.survey && (
                <div className="flex items-start gap-2">
                  <FileText className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-foreground font-semibold text-sm">{results.surveyOrders} Responses</div>
                    <div className="text-muted-foreground text-xs">Customer insights</div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* What's Included */}
        <Card className="bg-gradient-to-br from-gray-100 to-gray-200 border-gray-300">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">What's Included</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {[
                "Referral Management",
                selectedModules.ugc && "UGC Content Creation",
                selectedModules.review && "Review Management",
                selectedModules.survey && "Survey Tools",
                "Analytics Dashboard",
                "24/7 Support",
              ]
                .filter((feature): feature is string => Boolean(feature))
                .map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <Check className="h-3 w-3 flex-shrink-0 text-blue-600" />
                    <span className="text-black text-xs">{feature}</span>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* What You Get vs What We Take - Matching Screenshot Format */}
      <Card>
        <CardHeader>
          <CardTitle>What You Get vs What We Take</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-muted-foreground pb-2 w-1/6">Module</th>
                  <th className="text-center text-muted-foreground pb-2 w-1/6">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="cursor-pointer">Conversion Rate</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>% of orders that result in this action</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </th>
                  <th className="text-left text-muted-foreground pb-2 w-1/6">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="cursor-pointer">You Get</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Business value you receive</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </th>
                  <th className="text-left text-muted-foreground pb-2 w-1/6">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="cursor-pointer">Customer Gets</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Rewards paid to customers</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </th>
                  <th className="text-left text-muted-foreground pb-2 w-1/6">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="cursor-pointer">Ripples Takes</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Our commission structure</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </th>
                  <th className="text-right text-muted-foreground pb-2 w-1/6">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="cursor-pointer">Ripples Fee</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Total Estimated Fee for this module</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-600" />
                      <span className="font-medium">Referral</span>
                    </div>
                  </td>
                  <td className="py-3 text-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="font-bold cursor-pointer">{conversionRates.referralRate}</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Conversion rate: {conversionRates.referralRate}% of orders result in referrals</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <span className="text-muted-foreground ml-1">%</span>
                  </td>
                  <td className="py-3">
                    <div>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="font-bold text-green-700 cursor-pointer">{results.referralOrders}</span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>New customers: {monthlyOrders} orders × {conversionRates.referralRate}% conversion rate = {results.referralOrders} referrals</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <span className="text-muted-foreground"> new customers</span>
                    </div>
                    <div className="text-xs">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="font-bold text-green-700 cursor-pointer">{formatCurrency(results.referralOrders * aov)}</span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Revenue: {results.referralOrders} referrals × {formatCurrency(aov)} AOV = {formatCurrency(results.referralOrders * aov)}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <span className="text-muted-foreground"> revenue</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <div>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="font-bold text-green-700 cursor-pointer">
                              {formatCurrency(results.referralOrders * aov * (rewardConfig.referralPercent / 100))}
                            </span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Total rewards: {results.referralOrders} referrals × {formatCurrency(aov)} AOV × {rewardConfig.referralPercent}% = {formatCurrency(results.referralOrders * aov * (rewardConfig.referralPercent / 100))}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <span className="text-muted-foreground"> rewards</span>
                    </div>
                    <div className="text-xs">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="font-bold text-green-700 cursor-pointer">
                              {formatCurrency(aov * (rewardConfig.referralPercent / 100))}
                            </span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Per referral reward: {formatCurrency(aov)} AOV × {rewardConfig.referralPercent}% = {formatCurrency(aov * (rewardConfig.referralPercent / 100))}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <span className="text-muted-foreground"> per referral</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className="font-medium">5% commission</span>
                  </td>
                  <td className="py-3 text-right">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="font-bold text-lg cursor-pointer">{formatCurrency(results.referralCommission)}</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Ripples fee: {formatCurrency(results.referralOrders * aov * (rewardConfig.referralPercent / 100))} rewards × 5% commission = {formatCurrency(results.referralCommission)}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </td>
                </tr>

                {selectedModules.ugc && (
                  <tr className="border-b border-border">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4 text-green-600" />
                        <span className="font-medium">UGC</span>
                      </div>
                    </td>
                    <td className="py-3 text-center">
                      <TooltipProvider>
                        <Tooltip>
                                                  <TooltipTrigger asChild>
                          <span className="font-bold cursor-pointer">{conversionRates.ugcRate}</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Conversion rate: {conversionRates.ugcRate}% of orders result in UGC content</p>
                        </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <span className="text-muted-foreground ml-1">%</span>
                    </td>
                    <td className="py-3">
                      <div>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold text-green-700 cursor-pointer">{results.ugcOrders}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>UGC pieces: {monthlyOrders} orders × {conversionRates.ugcRate}% conversion rate = {results.ugcOrders} UGC pieces</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> UGC pieces</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold text-green-700 cursor-pointer">
                                {formatCurrency(results.ugcOrders * results.ugcCashbackPerOrder)}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Total rewards: {results.ugcOrders} UGC pieces × {formatCurrency(results.ugcCashbackPerOrder)} per piece = {formatCurrency(results.ugcOrders * results.ugcCashbackPerOrder)}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> rewards</span>
                      </div>
                      <div className="text-xs">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold text-green-700 cursor-pointer">{formatCurrency(results.ugcCashbackPerOrder)}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Per reel reward: {formatCurrency(results.ugcCashbackPerOrder)} cashback per UGC piece</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> per reel</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div>
                        <span className="font-medium">50% of cashback</span>
                      </div>
                      <div className="text-xs">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold cursor-pointer">{formatCurrency(results.ugcCashbackPerOrder * 0.5)}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Ripples commission: {formatCurrency(results.ugcCashbackPerOrder)} per piece × 50% = {formatCurrency(results.ugcCashbackPerOrder * 0.5)}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> per reel</span>
                      </div>
                    </td>
                    <td className="py-3 text-right">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="font-bold text-lg cursor-pointer">{formatCurrency(results.ugcCommission)}</span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Ripples fee: {results.ugcOrders} pieces × {formatCurrency(results.ugcCashbackPerOrder * 0.5)} commission per piece = {formatCurrency(results.ugcCommission)}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </td>
                  </tr>
                )}

                {selectedModules.review && (
                  <tr className="border-b border-border">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-600" />
                        <span className="font-medium">Review</span>
                      </div>
                    </td>
                    <td className="py-3 text-center">
                      <TooltipProvider>
                        <Tooltip>
                                                  <TooltipTrigger asChild>
                          <span className="font-bold cursor-pointer">{conversionRates.reviewRate}</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Conversion rate: {conversionRates.reviewRate}% of orders result in reviews</p>
                        </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <span className="text-muted-foreground ml-1">%</span>
                    </td>
                    <td className="py-3">
                      <div>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold text-green-700 cursor-pointer">{results.reviewOrders}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Reviews: {monthlyOrders} orders × {conversionRates.reviewRate}% conversion rate = {results.reviewOrders} reviews</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> reviews</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold text-green-700 cursor-pointer">
                                {formatCurrency(results.reviewOrders * rewardConfig.reviewAmount)}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Total rewards: {results.reviewOrders} reviews × {formatCurrency(rewardConfig.reviewAmount)} per review = {formatCurrency(results.reviewOrders * rewardConfig.reviewAmount)}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> rewards</span>
                      </div>
                      <div className="text-xs">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold text-green-700 cursor-pointer">{formatCurrency(rewardConfig.reviewAmount)}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Per review reward: {formatCurrency(rewardConfig.reviewAmount)} per review</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> per review</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div>
                        <span className="font-medium">50% of reward</span>
                      </div>
                      <div className="text-xs">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold cursor-pointer">{formatCurrency(rewardConfig.reviewAmount * 0.5)}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Ripples commission: {formatCurrency(rewardConfig.reviewAmount)} per review × 50% = {formatCurrency(rewardConfig.reviewAmount * 0.5)}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> per review</span>
                      </div>
                    </td>
                    <td className="py-3 text-right">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="font-bold text-lg cursor-pointer">{formatCurrency(results.reviewCommission)}</span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Ripples fee: {results.reviewOrders} reviews × {formatCurrency(rewardConfig.reviewAmount * 0.5)} commission per review = {formatCurrency(results.reviewCommission)}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </td>
                  </tr>
                )}

                {selectedModules.survey && (
                  <tr className="border-b border-border">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-purple-600" />
                        <span className="font-medium">Survey</span>
                      </div>
                    </td>
                    <td className="py-3 text-center">
                      <TooltipProvider>
                        <Tooltip>
                                                  <TooltipTrigger asChild>
                          <span className="font-bold cursor-pointer">{conversionRates.surveyRate}</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Conversion rate: {conversionRates.surveyRate}% of orders result in survey responses</p>
                        </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <span className="text-muted-foreground ml-1">%</span>
                    </td>
                    <td className="py-3">
                      <div>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold text-green-700 cursor-pointer">{results.surveyOrders}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Survey responses: {monthlyOrders} orders × {conversionRates.surveyRate}% conversion rate = {results.surveyOrders} responses</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> survey responses</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold text-green-700 cursor-pointer">
                                {formatCurrency(results.surveyOrders * rewardConfig.surveyAmount)}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Total rewards: {results.surveyOrders} responses × {formatCurrency(rewardConfig.surveyAmount)} per response = {formatCurrency(results.surveyOrders * rewardConfig.surveyAmount)}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> rewards</span>
                      </div>
                      <div className="text-xs">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold text-green-700 cursor-pointer">{formatCurrency(rewardConfig.surveyAmount)}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Per survey reward: {formatCurrency(rewardConfig.surveyAmount)} per survey response</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> per survey</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div>
                        <span className="font-medium">50% of reward</span>
                      </div>
                      <div className="text-xs">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="font-bold cursor-pointer">{formatCurrency(rewardConfig.surveyAmount * 0.5)}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Ripples commission: {formatCurrency(rewardConfig.surveyAmount)} per response × 50% = {formatCurrency(rewardConfig.surveyAmount * 0.5)}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <span className="text-muted-foreground"> per response</span>
                      </div>
                    </td>
                    <td className="py-3 text-right">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="font-bold text-lg cursor-pointer">{formatCurrency(results.surveyCommission)}</span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Ripples fee: {results.surveyOrders} responses × {formatCurrency(rewardConfig.surveyAmount * 0.5)} commission per response = {formatCurrency(results.surveyCommission)}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </td>
                  </tr>
                )}

                <tr className="border-t-2 border-border font-semibold bg-gray-50">
                  <td className="py-3 font-bold">Total</td>
                  <td className="py-3"></td>
                  <td className="py-3"></td>
                  <td className="py-3"></td>
                  <td className="py-3"></td>
                  <td className="py-3 text-right">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                                                     <span className="font-bold text-xl cursor-pointer">{formatCurrency(
                             results.referralCommission + 
                             (selectedModules.ugc ? results.ugcCommission : 0) + 
                             (selectedModules.review ? results.reviewCommission : 0) + 
                             (selectedModules.survey ? results.surveyCommission : 0)
                           )}</span>
                        </TooltipTrigger>
                        <TooltipContent>
                                                     <p>Total Ripples fee: {formatCurrency(results.referralCommission)} referral + {selectedModules.ugc ? formatCurrency(results.ugcCommission) + ' UGC' : '0 UGC'} + {selectedModules.review ? formatCurrency(results.reviewCommission) + ' review' : '0 review'} + {selectedModules.survey ? formatCurrency(results.surveyCommission) + ' survey' : '0 survey'} = {formatCurrency(
                             results.referralCommission + 
                             (selectedModules.ugc ? results.ugcCommission : 0) + 
                             (selectedModules.review ? results.reviewCommission : 0) + 
                             (selectedModules.survey ? results.surveyCommission : 0)
                           )}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4">
        {isSubscribed ? (
          <Button
            onClick={handleSubscribedButtonClick}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8"
          >
            {hasChangesSinceSubscription ? "Confirm Subscription" : "Edit Subscription"}
          </Button>
        ) : (
          <Button
            onClick={handleSubscribeClick}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8"
          >
            <TrendingUp className="h-5 w-5 mr-2" />
            Subscribe Now
          </Button>
        )}
        <Button variant="outline" onClick={onContactUs}>
          Contact Us
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex justify-center gap-4">
        {!isSubscribed && (
          <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Previous
          </Button>
        )}
        {isSubscribed && (
          <Button variant="outline" onClick={onPrevious} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Previous
          </Button>
        )}
        <Button variant="outline" onClick={onReset} className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Start Over
        </Button>
      </div>
    </div>
  )
} 