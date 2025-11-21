import { Shield } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Button } from "./ui/button";
import { useTranslation } from "react-i18next";

const GDPRConsentPopup = ({
  onConsentGiven,
  onConsentDeclined,
  forRecording = false,
}) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [showPopup, setShowPopup] = useState(false);
  const [consentStep, setConsentStep] = useState(1);
  const [selectedConsents, setSelectedConsents] = useState({
    essential: true, // Always required
    analytics: false,
    marketing: false,
    recording: false,
  });
  const { i18n, t } = useTranslation();

  const consentText = {
    essential: {
      title: "Essential Cookies & Data Processing",
      description:
        "Required for the platform to function properly, including authentication, session management, and security.",
      required: true,
      details: [
        "User authentication and session management",
        "Security and fraud prevention",
        "Platform functionality and performance",
        "Error logging and system monitoring",
      ],
    },
    analytics: {
      title: "Analytics & Performance",
      description:
        "Help us understand how you use our platform to improve your learning experience.",
      required: false,
      details: [
        "Usage patterns and feature popularity",
        "Performance metrics and load times",
        "Educational progress analytics",
        "Anonymous usage statistics",
      ],
    },
    marketing: {
      title: "Marketing & Communications",
      description:
        "Allow us to send you relevant educational content and platform updates.",
      required: false,
      details: [
        "Educational newsletters and tips",
        "New feature announcements",
        "Personalised learning recommendations",
        "Special offers and promotions",
      ],
    },
    recording: {
      title: "Session Recording & Storage",
      description:
        "Record tutoring sessions for educational review and safeguarding purposes.",
      required: false,
      details: [
        "Video and audio recording of tutoring sessions",
        "Automatic deletion after 30 days",
        "Access limited to session participants only",
        "Used for educational review and safeguarding",
        "Can be withdrawn at any time",
      ],
    },
  };

  useEffect(() => {
    // Check if user has already given consent
    const hasConsent = localStorage.getItem("ilearnttutors_gdpr_consent");
    const lastConsentDate = localStorage.getItem(
      "ilearnttutors_gdpr_consent_date"
    );

    if (!hasConsent || shouldRequestConsentAgain(lastConsentDate)) {
      // Show popup after a short delay
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 2000);
      return () => clearTimeout(timer);
    }

    // If recording consent is specifically needed
    if (forRecording) {
      const hasRecordingConsent = localStorage.getItem(
        "ilearnttutors_recording_consent"
      );
      if (!hasRecordingConsent) {
        setSelectedConsents((prev) => ({ ...prev, recording: false }));
        setShowPopup(true);
      }
    }
  }, [forRecording]);

  // Add a function to handle escape key
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === "Escape" && showPopup) {
        handleDecline();
      }
    };

    window.addEventListener("keydown", handleEscKey);
    return () => window.removeEventListener("keydown", handleEscKey);
  }, [showPopup]);

  const shouldRequestConsentAgain = (lastConsentDate) => {
    if (!lastConsentDate) return true;

    const lastConsent = new Date(lastConsentDate);
    const now = new Date();
    const daysDifference = (now - lastConsent) / (1000 * 60 * 60 * 24);

    // Request consent again after 365 days
    return daysDifference > 365;
  };

  // const handleConsentChange = (type, value) => {
  //   setSelectedConsents((prev) => ({
  //     ...prev,
  //     [type]: value,
  //   }));
  // };

  // const handleAcceptAll = () => {
  //   setSelectedConsents({
  //     essential: true,
  //     analytics: true,
  //     marketing: true,
  //     recording: forRecording,
  //   });
  //   setConsentStep(2);
  // };

  // const handleAcceptSelected = () => {
  //   setConsentStep(2);
  // };

  // const handleDeclineAll = () => {
  //   setSelectedConsents({
  //     essential: true, // Essential always required
  //     analytics: false,
  //     marketing: false,
  //     recording: false,
  //   });
  //   setConsentStep(2);
  // };

  const handleEssentialAccept = () => {
    setSelectedConsents({
      essential: true,
      analytics: false,
      marketing: false,
      recording: false,
    });
    submitConsent();
  };

  const submitConsent = async () => {
    try {
      // Store consent in localStorage
      const consentData = {
        consents: selectedConsents,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        ipAddress: null, // Would be captured on backend
      };

      localStorage.setItem(
        "ilearnttutors_gdpr_consent",
        JSON.stringify(consentData)
      );
      localStorage.setItem(
        "ilearnttutors_gdpr_consent_date",
        new Date().toISOString()
      );

      if (selectedConsents.recording) {
        localStorage.setItem("ilearnttutors_recording_consent", "true");
      }

      // Send to backend if available
      try {
        await fetch(`${BACKEND_URL}/gdpr/consent`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_id: user?.id,
            consents: selectedConsents,
            consent_text: JSON.stringify(consentText),
            user_agent: navigator.userAgent,
          }),
        });
      } catch {
        console.log("Backend consent storage failed, using localStorage only");
      }

      setShowPopup(false);

      toast({
        title: "✅ Consent Preferences Saved",
        description: "Your privacy preferences have been saved successfully.",
      });

      if (onConsentGiven) {
        onConsentGiven(selectedConsents);
      }
    } catch {
      toast({
        title: "Error",
        description: "Failed to save consent preferences. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDecline = () => {
    // Store minimal consent in localStorage to prevent popup from showing again
    const minimalConsentData = {
      consents: {
        essential: true, // Essential always required
        analytics: false,
        marketing: false,
        recording: false,
      },
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      ipAddress: null,
    };

    localStorage.setItem(
      "ilearnttutors_gdpr_consent",
      JSON.stringify(minimalConsentData)
    );
    localStorage.setItem(
      "ilearnttutors_gdpr_consent_date",
      new Date().toISOString()
    );

    setShowPopup(false);
    if (onConsentDeclined) {
      onConsentDeclined();
    }

    toast({
      title: "❌ Consent Declined",
      description: "Some features may be limited without consent.",
      variant: "destructive",
    });
  };

  // Don't show popup if already consented
  if (!showPopup) return null;

  return (
    <div
      className={`fixed bottom-4 ${
        i18n.language === "ar" ? "left-4" : "right-4"
      } z-30 max-w-sm w-80`}
    >
      <div className="bg-white rounded-lg shadow-2xl border border-gray-200">
        {/* Header */}
        <div className="flex justify-between items-center p-3 border-b">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-600" />
            <h3 className="text-sm font-semibold text-gray-900">
              {t("cookies_and_privacy.title")}
            </h3>
          </div>
          <button
            onClick={() => setShowPopup(false)}
            className="text-gray-400 hover:text-gray-600 text-lg leading-none"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-3">
          <p className="text-xs text-gray-600 mb-3">
            {t("cookies_and_privacy.description")}
          </p>

          {/* Buttons */}
          <div className="flex flex-col gap-2">
            <Button
              onClick={handleEssentialAccept}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs py-2"
              size="sm"
            >
              {t("cookies_and_privacy.button.accept_essential")}
            </Button>
            <Button
              onClick={() => setConsentStep(2)}
              variant="outline"
              className="w-full text-xs py-2"
              size="sm"
            >
              {t("cookies_and_privacy.button.manage_preferences")}
            </Button>
          </div>
        </div>

        {/* Detailed preferences modal (overlay when needed) */}
        {consentStep === 2 && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-lg font-semibold">
                  {t("cookies_and_privacy.preferences.title")}
                </h3>
                <button
                  onClick={() => setConsentStep(1)}
                  className="text-gray-400 hover:text-gray-600 text-xl"
                >
                  ×
                </button>
              </div>

              <div className="p-4 space-y-4">
                {/* Essential Cookies */}
                <div className="flex items-start justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">
                      {t("cookies_and_privacy.essential.title")}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {t("cookies_and_privacy.essential.description")}
                    </p>
                  </div>
                  <div className="ml-4">
                    <input
                      type="checkbox"
                      checked={true}
                      disabled
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded"
                    />
                  </div>
                </div>

                {/* Analytics Cookies */}
                <div className="flex items-start justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">
                      {t("cookies_and_privacy.analytics.title")}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {t("cookies_and_privacy.analytics.description")}
                    </p>
                  </div>
                  <div className="ml-4">
                    <input
                      type="checkbox"
                      checked={selectedConsents.analytics}
                      onChange={(e) =>
                        setSelectedConsents((prev) => ({
                          ...prev,
                          analytics: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded"
                    />
                  </div>
                </div>

                {/* Marketing Cookies */}
                <div className="flex items-start justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">
                      {t("cookies_and_privacy.marketing.title")}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {t("cookies_and_privacy.marketing.description")}
                    </p>
                  </div>
                  <div className="ml-4">
                    <input
                      type="checkbox"
                      checked={selectedConsents.marketing}
                      onChange={(e) =>
                        setSelectedConsents((prev) => ({
                          ...prev,
                          marketing: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 p-4 border-t">
                <Button variant="outline" onClick={() => setConsentStep(1)}>
                  {t("cookies_and_privacy.button.cancel")}
                </Button>
                <Button
                  onClick={submitConsent}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {t("cookies_and_privacy.button.cancel")}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GDPRConsentPopup;
