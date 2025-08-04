import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Video, Star, FileText, Check } from "lucide-react"
import { SelectedModules, CurrencyMode } from "../types"
import { useCurrencyFormatter } from "../hooks/useCurrencyFormatter"

interface ModuleSelectionProps {
  selectedModules: SelectedModules
  onModuleToggle: (module: keyof SelectedModules) => void
  baseFeePerOrder: number
  currencyMode: CurrencyMode
  onCurrencyModeChange: (mode: CurrencyMode) => void
}

export const ModuleSelection = ({ 
  selectedModules, 
  onModuleToggle, 
  baseFeePerOrder, 
  currencyMode, 
  onCurrencyModeChange 
}: ModuleSelectionProps) => {
  const formatCurrency = useCurrencyFormatter(currencyMode)
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Choose Your Modules</h2>
        <p className="text-muted-foreground text-lg">
          Select the marketing modules you'd like to use. Each module adds a multiplier that affects your base pricing.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Referral - Always enabled */}
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6 text-blue-600" />
                <CardTitle className="text-xl">Referral Program</CardTitle>
              </div>
              <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">Required</div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Reward customers for bringing in new buyers. Essential for growth.
            </p>
            <div className="bg-white p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Base Multiplier:</span>
                <span className="font-bold text-blue-600">{formatCurrency(1)} per order</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* UGC */}
        <Card
          className={`border-2 cursor-pointer transition-all ${
            selectedModules.ugc ? "border-green-200 bg-green-50" : "border-gray-200 hover:border-gray-300"
          }`}
          onClick={() => onModuleToggle("ugc")}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Video className="h-6 w-6 text-green-600" />
                <CardTitle className="text-xl">UGC Content</CardTitle>
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedModules.ugc ? "bg-green-600 border-green-600" : "border-gray-300"
                }`}
              >
                {selectedModules.ugc && <Check className="h-4 w-4 text-white" />}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Encourage customers to create reels and stories featuring your products.
            </p>
            <div className="bg-white p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Base Multiplier:</span>
                <span className="font-bold text-green-600">
                  {selectedModules.ugc ? `${formatCurrency(1)} per order` : `${formatCurrency(0)} per order`}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Review */}
        <Card
          className={`border-2 cursor-pointer transition-all ${
            selectedModules.review ? "border-yellow-200 bg-yellow-50" : "border-gray-200 hover:border-gray-300"
          }`}
          onClick={() => onModuleToggle("review")}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Star className="h-6 w-6 text-yellow-600" />
                <CardTitle className="text-xl">Review Management</CardTitle>
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedModules.review ? "bg-yellow-600 border-yellow-600" : "border-gray-300"
                }`}
              >
                {selectedModules.review && <Check className="h-4 w-4 text-white" />}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Incentivize customers to leave detailed reviews and ratings.</p>
            <div className="bg-white p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Base Multiplier:</span>
                <span className="font-bold text-yellow-600">Free</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Survey */}
        <Card
          className={`border-2 cursor-pointer transition-all ${
            selectedModules.survey ? "border-purple-200 bg-purple-50" : "border-gray-200 hover:border-gray-300"
          }`}
          onClick={() => onModuleToggle("survey")}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="h-6 w-6 text-purple-600" />
                <CardTitle className="text-xl">Survey Tools</CardTitle>
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedModules.survey ? "bg-purple-600 border-purple-600" : "border-gray-300"
                }`}
              >
                {selectedModules.survey && <Check className="h-4 w-4 text-white" />}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Gather valuable customer feedback through targeted surveys.</p>
            <div className="bg-white p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Base Multiplier:</span>
                <span className="font-bold text-purple-600">
                  {selectedModules.survey ? `${formatCurrency(1)} per order` : `${formatCurrency(0)} per order`}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 p-6 bg-gray-50 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">Your Base Pricing</h3>
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
            <Button
              variant={currencyMode === "INR" ? "default" : "ghost"}
              size="sm"
              onClick={() => onCurrencyModeChange("INR")}
              className="text-sm"
            >
              ₹ INR
            </Button>
            <Button
              variant={currencyMode === "USD" ? "default" : "ghost"}
              size="sm"
              onClick={() => onCurrencyModeChange("USD")}
              className="text-sm"
            >
              $ USD
            </Button>
          </div>
        </div>
        <div className="text-2xl font-bold text-blue-600">{formatCurrency(baseFeePerOrder)} per order</div>
        <p className="text-muted-foreground mt-2">
          This is your base platform fee. Additional commission fees will apply based on your reward configuration.
        </p>
      </div>
    </div>
  )
} 