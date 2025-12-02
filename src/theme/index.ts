import { createTheme } from "@mui/material";

export function appTheme(language: string = "en") {
  const isArabic = language === "ar";
  return createTheme({
    palette: {
      mode: "light",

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

      semantic: {
        accent1: "#D3F9D8",
        accent2: "#FEEFE1",
        accent3: "#F7E5FF",
        accent4: "#EAF5FF",
      },

      progress_bar: {
        accent1: "#287C74",
        accent2: "#FF9F01",
        accent3: "#A168BE",
        accent4: "#379FFE",
      },

      subject: {
        math: "#F7E5FF",
        physics: "#FFF5DB",
        chemistry: "#1A535C",
      },
    },

    typography: {
      fontSize: 12,
      // "Noto Sans Arabic", sans-serif;
      fontFamily: isArabic
        ? "'Noto Sans Arabic', sans-serif"
        : "'Poppins', sans-serif",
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
