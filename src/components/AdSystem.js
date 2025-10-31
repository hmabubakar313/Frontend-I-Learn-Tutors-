import { useUser } from "@clerk/clerk-react";
import { ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BACKEND_URL } from "../services/api";

const AdSystem = ({ placement = "banner", maxAds = 1, className = "" }) => {
  const { user } = useUser();
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAds, setShowAds] = useState(false);
  const [dismissedAds, setDismissedAds] = useState(new Set());

  // Check if user should see ads
  const shouldShowAds = () => {
    // Never show ads to premium/paid subscribers
    if (
      user?.subscription_status === "active" ||
      user?.isPremium ||
      user?.user_type === "premium"
    ) {
      return false;
    }

    // Never show ads during active learning sessions
    if (isInLearningSession()) {
      return false;
    }

    // Never show ads during live teaching sessions
    if (isInLiveTeaching()) {
      return false;
    }

    // Don't show ads if user is in a video call
    if (isInVideoCall()) {
      return false;
    }

    // Don't show ads on certain sensitive pages
    if (isOnSensitivePage()) {
      return false;
    }

    return true;
  };

  // Check if user is in an active learning session
  const isInLearningSession = () => {
    const currentPath = window.location.pathname;
    const learningPaths = [
      "/student/ai-tutor",
      "/student/worksheets",
      "/student/video-call",
      "/student/lesson",
      "/student/language-worksheets",
      "/worksheet-preview",
      "/language-worksheets",
      "/printable-worksheets",
      "/visual-learning",
    ];

    return learningPaths.some((path) => currentPath.includes(path));
  };

  // Check if user is in live teaching
  const isInLiveTeaching = () => {
    const currentPath = window.location.pathname;
    return (
      currentPath.includes("/video-call") ||
      currentPath.includes("/live-session") ||
      document.querySelector('[data-teaching-session="active"]') !== null
    );
  };

  // Check if user is in a video call
  const isInVideoCall = () => {
    return (
      document.querySelector("video[autoplay]") !== null ||
      window.location.pathname.includes("/video")
    );
  };

  // Check if on sensitive pages where ads shouldn't appear
  const isOnSensitivePage = () => {
    const currentPath = window.location.pathname;
    const sensitivePaths = [
      "/payment",
      "/checkout",
      "/subscription",
      "/profile",
      "/settings",
      "/privacy",
      "/terms",
    ];

    return sensitivePaths.some((path) => currentPath.includes(path));
  };

  // Fetch ads from backend
  const fetchAds = async () => {
    if (!shouldShowAds()) {
      setShowAds(false);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `${BACKEND_URL}/ads/active-ads?placement=${placement}&targetAudience=students&category=educational`,
      );

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.ads && data.ads.length > 0) {
          // Filter out dismissed ads
          const availableAds = data.ads.filter(
            (ad) => !dismissedAds.has(ad.id),
          );
          setAds(availableAds.slice(0, maxAds));
          setShowAds(availableAds.length > 0);
        } else {
          setShowAds(false);
        }
      }
    } catch (error) {
      console.error("Error fetching ads:", error);
      setShowAds(false);
    } finally {
      setLoading(false);
    }
  };

  // Track ad impression
  const trackImpression = async (adId) => {
    try {
      await fetch(`${BACKEND_URL}/ads/track-impression`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          adId,
          userId: user?.id || "anonymous",
          placement,
        }),
      });
    } catch (error) {
      console.error("Error tracking impression:", error);
    }
  };

  // Track ad click
  const trackClick = async (adId) => {
    try {
      await fetch(`${BACKEND_URL}/ads/track-click`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          adId,
          userId: user?.id || "anonymous",
          placement,
        }),
      });
    } catch (error) {
      console.error("Error tracking click:", error);
    }
  };

  // Handle ad click
  const handleAdClick = (ad) => {
    trackClick(ad.id);
    window.open(ad.link, "_blank", "noopener,noreferrer");
  };

  // Handle ad dismissal
  const handleDismiss = (adId) => {
    setDismissedAds((prev) => new Set([...prev, adId]));
    setAds((prev) => prev.filter((ad) => ad.id !== adId));

    // Store dismissed ads in localStorage (expires after 24 hours)
    const dismissed = JSON.parse(localStorage.getItem("dismissed_ads") || "{}");
    dismissed[adId] = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
    localStorage.setItem("dismissed_ads", JSON.stringify(dismissed));
  };

  // Load dismissed ads from localStorage
  const loadDismissedAds = () => {
    try {
      const dismissed = JSON.parse(
        localStorage.getItem("dismissed_ads") || "{}",
      );
      const now = Date.now();
      const activeDismissed = Object.keys(dismissed).filter(
        (adId) => dismissed[adId] > now,
      );
      setDismissedAds(new Set(activeDismissed));
    } catch (error) {
      console.error("Error loading dismissed ads:", error);
    }
  };

  useEffect(() => {
    loadDismissedAds();
  }, []);

  useEffect(() => {
    // Only fetch ads if conditions are met
    fetchAds();
  }, [placement, user, dismissedAds]);

  useEffect(() => {
    // Track impressions for loaded ads
    ads.forEach((ad) => {
      trackImpression(ad.id);
    });
  }, [ads]);

  // Don't render anything if ads shouldn't be shown
  if (!showAds || loading || ads.length === 0) {
    return null;
  }

  // Render banner ad
  const renderBannerAd = (ad) => (
    <div
      key={ad.id}
      className={`relative bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 mb-4 ${className}`}
    >
      <button
        onClick={() => handleDismiss(ad.id)}
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
        title="Dismiss ad"
      >
        <X size={16} />
      </button>

      <div className="flex items-center space-x-4">
        {ad.imageUrl && (
          <img
            src={ad.imageUrl}
            alt={ad.title}
            className="w-16 h-16 object-cover rounded-lg"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        )}
        <div className="flex-1">
          <h4 className="font-semibold text-gray-800 mb-1">{ad.title}</h4>
          <p className="text-sm text-gray-600 mb-2">{ad.description}</p>
          <button
            onClick={() => handleAdClick(ad)}
            className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            {ad.ctaText || "Learn More"}
            <ExternalLink size={14} className="ml-1" />
          </button>
        </div>
      </div>

      <div className="text-xs text-gray-400 mt-2">
        Educational Partnership • I Learn Tutors
      </div>
    </div>
  );

  return <div className="ad-system">{ads.map((ad) => renderBannerAd(ad))}</div>;
};

export default AdSystem;
