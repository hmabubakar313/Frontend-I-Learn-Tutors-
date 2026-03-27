import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import BrandUpdater from "./components/BrandUpdater";
import GDPRConsentPopup from "./components/GDPRConsentPopup";
import { ConfirmDialogProvider } from "./components/new/ConfirmationDialogue/context";
import ErrorBoundary from "./components/new/Error/ErrorBoundary";
import PageLoading from "./components/new/Loading/PageLoading";

const queryClient = new QueryClient();

function MainComponent() {
  const [showGDPRConsent, setShowGDPRConsent] = useState(false);

  useEffect(() => {
    // Only show GDPR consent for landing page visitors, not authenticated users
    const isAuthenticated = localStorage.getItem("ilearnttutors_user");
    const hasConsent = localStorage.getItem("ilearnttutors_gdpr_consent");

    // Only show GDPR popup if not authenticated and no consent given
    if (!isAuthenticated && !hasConsent) {
      const timer = setTimeout(() => {
        setShowGDPRConsent(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleGDPRConsent = () => {
    setShowGDPRConsent(false);
  };

  const handleGDPRDeclined = () => {
    setShowGDPRConsent(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="App w-full min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <BrandUpdater />
        {showGDPRConsent && (
          <GDPRConsentPopup
            onConsentGiven={handleGDPRConsent}
            onConsentDeclined={handleGDPRDeclined}
          />
        )}
        <Outlet />
      </div>
    </QueryClientProvider>
  );
}

export default function App() {
  return (
    <Suspense fallback={<PageLoading />}>
      <ErrorBoundary>
        <ConfirmDialogProvider>
          <MainComponent />
        </ConfirmDialogProvider>
      </ErrorBoundary>
    </Suspense>
  );
}
