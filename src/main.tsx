import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import { ClerkProvider } from "@clerk/clerk-react";
import CssBaseline from "@mui/material/CssBaseline";
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import { AuthProvider as OldAuthprovider } from "./contexts/AuthContext";

import { LanguageProvider } from "./contexts/LanguageContext";
import appRoutes from "./routes/routes";
import "@/i18n";
import { Toaster } from "react-hot-toast";
import GlobalSnackbar from "./components/new/GlobalSnackbar";
import { RtlProvider } from "./theme/rtlPlugin";
import ThemeWrapper from "./theme/ThemeWrapper";

import "react-phone-input-2/lib/style.css";
import { AuthProvider } from "./contexts/AuthhContext";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element not found!");
}

const clerkFrontendApi = "https://secure-gecko-2.clerk.accounts.dev";
// const clerkFrontendApi = "https://resolved-gator-63.clerk.accounts.dev";
const PUBLISHABLE_KEY =
  import.meta.env.CLERK_PUBLISHABLE_KEY ||
  "pk_test_c2VjdXJlLWdlY2tvLTIuY2xlcmsuYWNjb3VudHMuZGV2JA";

const router = createBrowserRouter(createRoutesFromElements(appRoutes));

createRoot(root).render(
  <StrictMode>
    <ClerkProvider
      frontendApi={clerkFrontendApi}
      publishableKey={PUBLISHABLE_KEY}
    >
      <GlobalSnackbar />
      <RtlProvider>
        <ThemeWrapper>
          <CssBaseline />
          <OldAuthprovider>
            <AuthProvider>
              <LanguageProvider>
                <RouterProvider router={router} />
              </LanguageProvider>
            </AuthProvider>
          </OldAuthprovider>
        </ThemeWrapper>
      </RtlProvider>
    </ClerkProvider>
    <Toaster />
  </StrictMode>,
);
