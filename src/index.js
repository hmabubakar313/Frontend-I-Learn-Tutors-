import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { ClerkProvider } from '@clerk/clerk-react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const theme = createTheme({
  palette: {
    mode: 'light', // or 'dark'
    primary: {
      main: '#1976d2',
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById("root"));
const clerkFrontendApi = "https://secure-gecko-2.clerk.accounts.dev";
const PUBLISHABLE_KEY = process.env.CLERK_PUBLISHABLE_KEY || "pk_test_c2VjdXJlLWdlY2tvLTIuY2xlcmsuYWNjb3VudHMuZGV2JA";
root.render(
  <React.StrictMode>
    <ClerkProvider frontendApi={clerkFrontendApi} publishableKey={PUBLISHABLE_KEY}>
      <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
    </ClerkProvider>
  </React.StrictMode>,
);
