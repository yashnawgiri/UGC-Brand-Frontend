import { Button } from "@/components/ui/button"
import { Video, Star, FileText } from "lucide-react"
import { SelectedModules } from "../types"

interface TimedMissingModulesPopupProps {
  selectedModules: SelectedModules
  onAddModules: () => void
  onDismiss: () => void
}

export const TimedMissingModulesPopup = ({
  selectedModules,
  onAddModules,
  onDismiss,
}: TimedMissingModulesPopupProps) => {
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

  // Don't render if no missing modules
  if (missingModules.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 max-w-sm">
      <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-5 animate-in slide-in-from-right-2 duration-300">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-bold text-gray-900">You're Missing Out!</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onDismiss}
            className="h-6 w-6 p-0 text-gray-400 hover:text-gray-600"
          >
            ×
          </Button>
        </div>
        
        <p className="text-sm text-gray-600 mb-3">Consider adding these modules to maximize your marketing potential:</p>

        <div className="space-y-2 mb-4">
          {missingModules.slice(0, 2).map((module) => (
            <div key={module.name} className="flex items-start gap-2 p-2 bg-gray-50 rounded text-xs">
              <module.icon className={`h-4 w-4 ${module.color} mt-0.5 flex-shrink-0`} />
              <div>
                <div className="font-semibold text-gray-900">{module.name}</div>
                <div className="text-gray-600">{module.benefit}</div>
              </div>
            </div>
          ))}
          {missingModules.length > 2 && (
            <div className="text-xs text-gray-500 text-center">
              +{missingModules.length - 2} more modules available
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            onClick={onAddModules}
            size="sm"
            className="flex-1 text-xs bg-blue-600 hover:bg-blue-700 text-white"
          >
            Add Modules
          </Button>
          <Button
            onClick={onDismiss}
            variant="outline"
            size="sm"
            className="flex-1 text-xs"
          >
            Dismiss
          </Button>
        </div>
      </div>
    </div>
  )
} 