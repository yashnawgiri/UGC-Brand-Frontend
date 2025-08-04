import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Users, Video, Star, FileText, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { SelectedModules, ConversionRates, CurrencyMode } from "../types"
import { formatCurrency } from "../utils/currency"

interface BusinessAssumptionsProps {
  selectedModules: SelectedModules
  conversionRates: ConversionRates
  onConversionRatesChange: (rates: ConversionRates) => void
  monthlyOrders: number
  aov: number
  onMonthlyOrdersChange: (value: number) => void
  onAovChange: (value: number) => void
  referralOrders: number
  ugcOrders: number
  reviewOrders: number
  surveyOrders: number
  currencyMode: CurrencyMode
}

export const BusinessAssumptions = ({
  selectedModules,
  conversionRates,
  onConversionRatesChange,
  monthlyOrders,
  aov,
  onMonthlyOrdersChange,
  onAovChange,
  referralOrders,
  ugcOrders,
  reviewOrders,
  surveyOrders,
  currencyMode,
}: BusinessAssumptionsProps) => {
  const updateConversionRate = (key: keyof ConversionRates, value: number) => {
    onConversionRatesChange({ ...conversionRates, [key]: value })
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Your Business Details & Assumptions</h2>
        <p className="text-muted-foreground text-lg">
          Help us calculate your ROI by providing your business metrics and expected conversion rates.
        </p>
      </div>

      <div className="space-y-6">
        {/* Business Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Business Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Monthly Orders</Label>
                <Input
                  type="number"
                  value={monthlyOrders === 0 ? "" : monthlyOrders}
                  onChange={(e) => onMonthlyOrdersChange(Math.max(0, Number(e.target.value) || 0))}
                  placeholder="Enter monthly orders"
                  min="0"
                />
                <p className="text-sm text-muted-foreground">Average number of orders you receive per month</p>
              </div>
              <div className="space-y-2">
                <Label>Average Order Value (AOV)</Label>
                <div className="flex gap-2">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-muted-foreground">{currencyMode === "INR" ? "₹" : "$"}</span>
                    <Input
                      type="number"
                      value={aov === 0 ? "" : aov}
                      onChange={(e) => onAovChange(Math.max(0, Number(e.target.value) || 0))}
                      placeholder="Enter AOV"
                      min="0"
                    />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">Average value of each order in your store</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conversion Rate Assumptions */}
        <Card>
          <CardHeader>
            <CardTitle>Conversion Rate Assumptions</CardTitle>
            <p className="text-muted-foreground">
              These rates represent what percentage of your orders will result in each action. Be realistic based on
              your industry and customer behavior.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Referral Rate */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                <Label className="font-medium">Referral Conversion Rate</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="h-4 w-4 text-blue-600 cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <p>
                        What percentage of your customers will successfully refer someone who makes a purchase? Industry
                        average: 2-8%
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <div className="flex items-center gap-4">
                <Slider
                  value={[conversionRates.referralRate]}
                  onValueChange={(value) => updateConversionRate("referralRate", value[0])}
                  max={20}
                  min={0.1}
                  step={0.1}
                  className="flex-1"
                />
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={conversionRates.referralRate}
                    onChange={(e) =>
                      updateConversionRate(
                        "referralRate",
                        Math.max(0.1, Math.min(20, Number(e.target.value) || 0.1))
                      )
                    }
                    className="w-20 text-center"
                    min="0.1"
                    max="20"
                    step="0.1"
                  />
                  <span className="text-muted-foreground">%</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Expected: {referralOrders} referral orders per month</p>
            </div>

            {/* UGC Rate */}
            {selectedModules.ugc && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-green-600" />
                  <Label className="font-medium">UGC Creation Rate</Label>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-4 w-4 text-green-600 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>
                          What percentage of customers will create UGC content (reels/stories) for cashback? Typically
                          1-5%
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <div className="flex items-center gap-4">
                  <Slider
                    value={[conversionRates.ugcRate]}
                    onValueChange={(value) => updateConversionRate("ugcRate", value[0])}
                    max={10}
                    min={0.1}
                    step={0.1}
                    className="flex-1"
                  />
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={conversionRates.ugcRate}
                      onChange={(e) =>
                        updateConversionRate(
                          "ugcRate",
                          Math.max(0.1, Math.min(10, Number(e.target.value) || 0.1))
                        )
                      }
                      className="w-20 text-center"
                      min="0.1"
                      max="10"
                      step="0.1"
                    />
                    <span className="text-muted-foreground">%</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">Expected: {ugcOrders} UGC pieces per month</p>
              </div>
            )}

            {/* Review Rate */}
            {selectedModules.review && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-600" />
                  <Label className="font-medium">Review Submission Rate</Label>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-4 w-4 text-yellow-600 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>What percentage of customers will submit detailed reviews for rewards? Usually 5-15%</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <div className="flex items-center gap-4">
                  <Slider
                    value={[conversionRates.reviewRate]}
                    onValueChange={(value) => updateConversionRate("reviewRate", value[0])}
                    max={25}
                    min={0.1}
                    step={0.1}
                    className="flex-1"
                  />
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={conversionRates.reviewRate}
                      onChange={(e) =>
                        updateConversionRate(
                          "reviewRate",
                          Math.max(0.1, Math.min(25, Number(e.target.value) || 0.1))
                        )
                      }
                      className="w-20 text-center"
                      min="0.1"
                      max="25"
                      step="0.1"
                    />
                    <span className="text-muted-foreground">%</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">Expected: {reviewOrders} reviews per month</p>
              </div>
            )}

            {/* Survey Rate */}
            {selectedModules.survey && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-purple-600" />
                  <Label className="font-medium">Survey Completion Rate</Label>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-4 w-4 text-purple-600 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>What percentage of customers will complete surveys for rewards? Typically 3-12%</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <div className="flex items-center gap-4">
                  <Slider
                    value={[conversionRates.surveyRate]}
                    onValueChange={(value) => updateConversionRate("surveyRate", value[0])}
                    max={20}
                    min={0.1}
                    step={0.1}
                    className="flex-1"
                  />
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={conversionRates.surveyRate}
                      onChange={(e) =>
                        updateConversionRate(
                          "surveyRate",
                          Math.max(0.1, Math.min(20, Number(e.target.value) || 0.1))
                        )
                      }
                      className="w-20 text-center"
                      min="0.1"
                      max="20"
                      step="0.1"
                    />
                    <span className="text-muted-foreground">%</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">Expected: {surveyOrders} survey responses per month</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 