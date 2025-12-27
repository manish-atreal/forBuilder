import { X, Building, MapPin, Calendar, FileCheck } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";

interface ReraPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

/* ========== EDITABLE: RERA Details Configuration ========== */
const reraConfig = {
  registrationNumber: "P52100012345",
  projectName: "Skyline Heights",
  developerName: "Skyline Developers Pvt. Ltd.",
  projectLocation: "Sector 45, Gurgaon, Haryana",
  registrationDate: "15th January 2024",
  validUntil: "31st December 2027",
  qrCodeUrl: "https://rera.gov.in/project/P52100012345",
  websiteUrl: "https://rera.gov.in",
};

const ReraPopup = ({ isOpen, onClose }: ReraPopupProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Popup Content */}
      <div className="relative bg-card rounded-2xl shadow-strong max-w-md w-full p-6 md:p-8 animate-scale-in border border-border">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
          aria-label="Close popup"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <FileCheck className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-display text-2xl text-foreground mb-1">RERA Details</h2>
          <p className="text-sm text-muted-foreground">Registered Project Information</p>
        </div>

        {/* QR Code */}
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-background rounded-xl border border-border">
            <QRCodeSVG
              value={reraConfig.qrCodeUrl}
              size={150}
              level="H"
              includeMargin={false}
              bgColor="transparent"
              fgColor="hsl(220, 25%, 15%)"
            />
          </div>
        </div>

        {/* Details */}
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <FileCheck className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">RERA Registration No.</p>
              <p className="font-body font-semibold text-foreground">{reraConfig.registrationNumber}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <Building className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Project Name</p>
              <p className="font-body font-semibold text-foreground">{reraConfig.projectName}</p>
              <p className="text-sm text-muted-foreground">{reraConfig.developerName}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <MapPin className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-body font-semibold text-foreground">{reraConfig.projectLocation}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <Calendar className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Validity Period</p>
              <p className="font-body font-semibold text-foreground">
                {reraConfig.registrationDate} - {reraConfig.validUntil}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-border">
          <Button
            variant="default"
            className="w-full"
            onClick={() => window.open(reraConfig.websiteUrl, "_blank")}
          >
            Visit RERA Website
          </Button>
          <p className="text-xs text-center text-muted-foreground mt-3">
            Scan QR code to verify project registration
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReraPopup;
