import { createTheme } from "@mui/material";

export const appTheme = createTheme({
  palette: {
    mode: "light", // or 'dark'
    primary: {
      main: "#287C74",
    },

    button: {
      primary: "#287C74",
      secondary: "#FF9F01",
    },
  },
});
