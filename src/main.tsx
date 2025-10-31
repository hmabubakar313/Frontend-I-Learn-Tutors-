import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import { ClerkProvider } from "@clerk/clerk-react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import App from "./App";
import { appTheme } from "./theme";

// import { appTheme } from '@/theme'

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element not found!");
}

const clerkFrontendApi = "https://secure-gecko-2.clerk.accounts.dev";
const PUBLISHABLE_KEY =
  import.meta.env.CLERK_PUBLISHABLE_KEY ||
  "pk_test_c2VjdXJlLWdlY2tvLTIuY2xlcmsuYWNjb3VudHMuZGV2JA";

createRoot(root).render(
  <StrictMode>
    <ClerkProvider
      frontendApi={clerkFrontendApi}
      publishableKey={PUBLISHABLE_KEY}
    >
      <ThemeProvider theme={appTheme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </ClerkProvider>
  </StrictMode>,
);
