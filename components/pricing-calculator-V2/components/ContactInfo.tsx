import { Button } from "@/components/ui/button"
import { EmailIcon, PhoneIcon, LocationIcon } from "../assets/icons"

interface ContactInfoProps {
  onClose: () => void
}

export const ContactInfo = ({ onClose }: ContactInfoProps) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Contact Us</h3>
          <p className="text-gray-600">Get in touch with our team</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <EmailIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="font-semibold text-gray-900">Email</div>
              <div className="text-sm text-gray-600">pranav.nahal@goripples.com</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <PhoneIcon className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="font-semibold text-gray-900">Phone</div>
              <div className="text-sm text-gray-600">+91 7019932367</div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
              <LocationIcon className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="font-semibold text-gray-900">Address</div>
              <div className="text-sm text-gray-600">176, Dollars Colony, JP Nagar Phase 4, Bengaluru - 560078</div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <Button
            onClick={onClose}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  )
} 