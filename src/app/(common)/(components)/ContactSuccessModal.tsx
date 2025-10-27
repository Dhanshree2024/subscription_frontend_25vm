import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../(components)/(models)/dialog";
import { Button } from "../(components)/(models)/button";
import {
  CheckCircle,
  Calendar,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface ContactSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBackToPricing: () => void;
}

export function ContactSuccessModal({
  isOpen,
  onClose,
  onBackToPricing,
}: ContactSuccessModalProps) {
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowAnimation(true);
      const timer = setTimeout(() => setShowAnimation(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleBackToPricing = () => {
    onClose();
    onBackToPricing();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg border-0 bg-white shadow-2xl">
        <div className="text-center space-y-6 py-4">
          {/* Success Icon with Animation */}
          <div className="relative mx-auto">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-white animate-bounce" />
            </div>
            {showAnimation && (
              <div className="absolute -top-2 -right-2">
                <Sparkles className="h-6 w-6 text-yellow-500 animate-ping" />
              </div>
            )}
          </div>

          {/* Header */}
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-gray-900">
              🎉 Request Submitted Successfully!
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Thank you for your interest in NorbiK Asset. Our sales team will
              contact you soon.
            </DialogDescription>
          </DialogHeader>

          {/* Next Steps */}
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 space-y-4">
            <h4 className="font-semibold text-gray-900 text-lg">
              What happens next?
            </h4>
            <div className="space-y-3 text-left">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Within 2 hours</p>
                  <p className="text-sm text-gray-600">
                    You'll receive a confirmation email with your request
                    details
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Within 24 hours</p>
                  <p className="text-sm text-gray-600">
                    One of our sales specialists will contact you via phone or
                    email
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Calendar className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Within 48 hours</p>
                  <p className="text-sm text-gray-600">
                    We'll schedule a personalized demo tailored to your needs
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-3">
              Need immediate assistance?
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-center gap-2">
                <Phone className="h-4 w-4 text-blue-600" />
                <span>+91 80-4567-8901</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Mail className="h-4 w-4 text-green-600" />
                <span>sales@norbik.com</span>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-4">
            <Button
              onClick={handleBackToPricing}
              className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg"
            >
              <span className="flex items-center gap-2">
                Back to Pricing
                <ArrowRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
