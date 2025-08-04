import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Users, Video, Star, FileText } from "lucide-react"
import { SelectedModules, RewardConfig, CurrencyMode } from "../types"
import { useCurrencyFormatter } from "../hooks/useCurrencyFormatter"

interface RewardsConfigurationProps {
  selectedModules: SelectedModules
  rewardConfig: RewardConfig
  onRewardConfigChange: (config: RewardConfig) => void
  aov: number
  currencyMode: CurrencyMode
}

export const RewardsConfiguration = ({
  selectedModules,
  rewardConfig,
  onRewardConfigChange,
  aov,
  currencyMode,
}: RewardsConfigurationProps) => {
  const formatCurrency = useCurrencyFormatter(currencyMode)
  
  const updateRewardConfig = (key: keyof RewardConfig, value: number) => {
    onRewardConfigChange({ ...rewardConfig, [key]: value })
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Configure Customer Rewards</h2>
        <p className="text-muted-foreground text-lg">
          Set how much you'll reward customers for each action. This directly impacts your commission fees.
        </p>
      </div>

      <div className="space-y-6">
        {/* Referral Rewards */}
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Users className="h-6 w-6 text-blue-600" />
              <CardTitle>Referral Rewards</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Percentage of order value given to customers who successfully refer new buyers.
              </p>
              <div className="flex items-center gap-4">
                <Label className="min-w-0 flex-shrink-0">Reward Percentage:</Label>
                <div className="flex items-center gap-2 flex-1">
                  <Slider
                    value={[rewardConfig.referralPercent]}
                    onValueChange={(value) => updateRewardConfig("referralPercent", value[0])}
                    max={20}
                    min={1}
                    step={1}
                    className="flex-1"
                  />
                  <div className="min-w-0 flex-shrink-0 w-16">
                    <Input
                      type="number"
                      value={rewardConfig.referralPercent}
                      onChange={(e) =>
                        updateRewardConfig(
                          "referralPercent",
                          Math.max(1, Math.min(20, Number(e.target.value) || 1))
                        )
                      }
                      className="text-center"
                      min="1"
                      max="20"
                    />
                  </div>
                  <span className="text-muted-foreground">%</span>
                </div>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Example:</strong> With {formatCurrency(aov)} Average Order Value, each referrer gets{" "}
                  {formatCurrency(Math.round((aov * rewardConfig.referralPercent) / 100))}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* UGC Rewards */}
        {selectedModules.ugc && (
          <Card className="border-2 border-green-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Video className="h-6 w-6 text-green-600" />
                <CardTitle>UGC Content Rewards</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Percentage of order value given as cashback for creating UGC content (reels/stories).
                </p>
                <div className="flex items-center gap-4">
                  <Label className="min-w-0 flex-shrink-0">Cashback Percentage:</Label>
                  <div className="flex items-center gap-2 flex-1">
                    <Slider
                      value={[rewardConfig.ugcPercent]}
                      onValueChange={(value) => updateRewardConfig("ugcPercent", value[0])}
                      max={100}
                      min={10}
                      step={5}
                      className="flex-1"
                    />
                    <div className="min-w-0 flex-shrink-0 w-16">
                      <Input
                        type="number"
                        value={rewardConfig.ugcPercent}
                        onChange={(e) =>
                          updateRewardConfig(
                            "ugcPercent",
                            Math.max(10, Math.min(100, Number(e.target.value) || 10))
                          )
                        }
                        className="text-center"
                        min="10"
                        max="100"
                      />
                    </div>
                    <span className="text-muted-foreground">%</span>
                  </div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-sm text-green-800">
                                      <strong>Example:</strong> With {formatCurrency(aov)} Average Order Value, each UGC creator gets{" "}
                  {formatCurrency(Math.round((aov * rewardConfig.ugcPercent) / 100))} cashback
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Review Rewards */}
        {selectedModules.review && (
          <Card className="border-2 border-yellow-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Star className="h-6 w-6 text-yellow-600" />
                <CardTitle>Review Rewards</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Fixed cash amount given to customers for submitting detailed reviews.
                </p>
                <div className="flex items-center gap-4">
                  <Label className="min-w-0 flex-shrink-0">Reward Amount:</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{currencyMode === "INR" ? "₹" : "$"}</span>
                    <Input
                      type="number"
                      value={rewardConfig.reviewAmount}
                      onChange={(e) =>
                        updateRewardConfig("reviewAmount", Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-32"
                      min="1"
                    />
                  </div>
                </div>
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> Each customer gets {formatCurrency(rewardConfig.reviewAmount)} for a qualifying review
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Survey Rewards */}
        {selectedModules.survey && (
          <Card className="border-2 border-purple-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <FileText className="h-6 w-6 text-purple-600" />
                <CardTitle>Survey Rewards</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-muted-foreground">Fixed cash amount given to customers for completing surveys.</p>
                <div className="flex items-center gap-4">
                  <Label className="min-w-0 flex-shrink-0">Reward Amount:</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{currencyMode === "INR" ? "₹" : "$"}</span>
                    <Input
                      type="number"
                      value={rewardConfig.surveyAmount}
                      onChange={(e) =>
                        updateRewardConfig("surveyAmount", Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-32"
                      min="1"
                    />
                  </div>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <p className="text-sm text-purple-800">
                    <strong>Note:</strong> Each customer gets {formatCurrency(rewardConfig.surveyAmount)} for completing a survey
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
} 