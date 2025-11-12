import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import BrandUpdater from "./components/BrandUpdater";
import GDPRConsentPopup from "./components/GDPRConsentPopup";

// Removed TutorApplicationForm - component doesn't exist

// Add ad demo route back for testing
// const AdSystemDemo = () => (
//   <div className="p-8 max-w-4xl mx-auto">
//     <h1 className="text-3xl font-bold mb-6">Advertising System Demo</h1>
//     <div className="space-y-8">
//       <div>
//         <h2 className="text-xl font-semibold mb-4">Banner Ad Example</h2>
//         <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
//           <div className="flex items-center space-x-4">
//             <div className="w-16 h-16 bg-blue-200 rounded-lg flex items-center justify-center">
//               📚
//             </div>
//             <div className="flex-1">
//               <h4 className="font-semibold text-gray-800 mb-1">
//                 Educational Partner Content
//               </h4>
//               <p className="text-sm text-gray-600 mb-2">
//                 Discover more learning resources from our trusted partners
//               </p>
//               <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
//                 Learn More →
//               </button>
//             </div>
//           </div>
//           <div className="text-xs text-gray-400 mt-2">
//             Educational Partnership • I Learn Tutors
//           </div>
//         </div>
//       </div>

//       <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
//         <h3 className="font-semibold text-yellow-800 mb-2">
//           ⚠️ Important Notes
//         </h3>
//         <ul className="text-sm text-yellow-700 space-y-1">
//           <li>• Ads are never shown to premium subscribers</li>
//           <li>• Ads are never shown during active learning sessions</li>
//           <li>• Ads are never shown during live teaching</li>
//           <li>• All ads are educational and relevant to students</li>
//           <li>• Users can dismiss ads at any time</li>
//         </ul>
//       </div>
//     </div>
//   </div>
// );

const queryClient = new QueryClient();

function App() {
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
    // console.log("GDPR consents granted:", consents);
  };

  const handleGDPRDeclined = () => {
    setShowGDPRConsent(false);
    console.log("GDPR consent declined");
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

export default App;
