import { createTheme } from "@mui/material";

export function appTheme(language: string = "en") {
  const isArabic = language === "ar";
  return createTheme({
    palette: {
      mode: "light", // or 'dark'
      primary: {
        main: "#287C74",
      },

      progress: {
        assignment: "#287C74",
        course: "#FF9F01",
        streak: "#A168BE",
      },

      button: {
        primary: "#287C74",
        secondary: "#FF9F01",
      },

      subject: {
        math: "#F7E5FF",
        physics: "#FFF5DB",
        chemistry: "#1A535C",
      },
    },

    typography: {
      fontSize: 12,
      fontFamily: isArabic ? "'Tajawal', sans-serif" : "'Poppins', sans-serif",
    },

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            minHeight: "-webkit-fill-available",
          },
          body: {
            backgroundColor: "#FAFAFB",
            boxSizing: "border-box",
            fontFamily: isArabic
              ? "'Tajawal', sans-serif"
              : "'Poppins', sans-serif",
          },
        },
      },
    },
  });
}
