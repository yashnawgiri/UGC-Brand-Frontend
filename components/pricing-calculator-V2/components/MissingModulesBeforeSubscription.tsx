import { Button } from "@/components/ui/button"
import { Video, Star, FileText } from "lucide-react"
import { SelectedModules } from "../types"

interface MissingModulesBeforeSubscriptionProps {
  selectedModules: SelectedModules
  onAddModules: () => void
  onContinueToSubscribe: () => void
}

export const MissingModulesBeforeSubscription = ({
  selectedModules,
  onAddModules,
  onContinueToSubscribe,
}: MissingModulesBeforeSubscriptionProps) => {
  const missingModules = []
  if (!selectedModules.ugc)
    missingModules.push({
      name: "UGC Content",
      benefit: "Brand amplification through customer-created reels and stories",
      icon: Video,
      color: "text-green-600",
    })
  if (!selectedModules.review)
    missingModules.push({
      name: "Review Management",
      benefit: "Social proof and credibility building",
      icon: Star,
      color: "text-yellow-600",
    })
  if (!selectedModules.survey)
    missingModules.push({
      name: "Survey Tools",
      benefit: "Valuable customer insights and feedback",
      icon: FileText,
      color: "text-purple-600",
    })

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">You're Missing Out!</h3>
        <p className="text-gray-600 mb-4 text-sm">Consider adding these modules to maximize your marketing potential before confirming your subscription:</p>

        <div className="space-y-3 mb-6">
          {missingModules.map((module) => (
            <div key={module.name} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <module.icon className={`h-5 w-5 ${module.color} mt-0.5 flex-shrink-0`} />
              <div>
                <div className="font-semibold text-gray-900 text-base">{module.name}</div>
                <div className="text-gray-600 text-sm mt-1">{module.benefit}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <Button onClick={onAddModules} variant="outline" className="flex-1 py-2 text-sm">
            Add Modules
          </Button>
          <Button onClick={onContinueToSubscribe} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 text-sm">
            Continue to Subscribe
          </Button>
        </div>
      </div>
    </div>
  )
} 