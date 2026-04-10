import { createTheme } from "@mui/material";

export function appTheme(language: string = "en") {
  const isArabic = language === "ar";
  const isUrdu = language === "ur";

  return createTheme({
    breakpoints: {
      values: {
        xs: 0,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1536,
        "2xl": 1920,
      },
    },

    palette: {
      mode: "light",

      primary: {
        main: "#287C74",
      },

      text: {
        primary: "#111111",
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
        accent5: "#F9ECFF",
      },

      progress_bar: {
        accent1: "#287C74",
        accent2: "#FF9F01",
        accent3: "#A168BE",
        accent4: "#379FFE",
      },

      keystage: {
        stage1_bg: "#F9ECFF",
        stage1_text: "#A168BE",
        stage2_bg: "#EAF5FF",
        stage2_text: "#3685C7",
        stage3_bg: "#D3F9D8",
        stage3_text: "#287C74",
        stage4_bg: "#FEEFE1",
        stage4_text: "#FF9F01",
        aLevels_bg: "#FEE1E1",
        aLevels_text: "#E51E1E",
        university_bg: "#EEE1FE",
        university_text: "#991EE5",
      },

      subject: {
        math: "#F7E5FF",
        physics: "#FFF5DB",
        chemistry: "#1A535C",
      },
    },

    typography: {
      fontSize: 12,
      fontFamily:
        isArabic || isUrdu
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
            fontFamily:
              isArabic || isUrdu
                ? "'Tajawal', sans-serif"
                : "'Poppins', sans-serif",
          },
        },
      },
    },
  });
}
