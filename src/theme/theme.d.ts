import type {
  PaletteOptions as PaletteOptionsMUI,
  SimplePaletteColorOptions as SimplePaletteColorOptionsMUI,
  ThemeOptions as ThemeOptionsMUI,
  TypeText as TypeTextMUI,
} from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface BreakpointOverrides {
    "2xl": true;
  }

  interface PaletteOptions extends PaletteOptionsMUI {
    button: {
      primary: string;
      secondary: string;
    };

    progress: {
      assignment: string;
      course: string;
      streak: string;
    };

    subject: {
      math: string;
      physics: string;
      chemistry: string;
    };

    semantic: {
      accent1: string;
      accent2: string;
      accent3: string;
      accent4: string;
      accent5: string;
    };

    keystage: {
      stage1_bg: string;
      stage1_text: string;
      stage2_bg: string;
      stage2_text: string;
      stage3_bg: string;
      stage3_text: string;
      stage4_bg: string;
      stage4_text: string;
      aLevels_bg: string;
      aLevels_text: string;
      university_bg: string;
      university_text: string;
    };

    progress_bar: {
      accent1: string;
      accent2: string;
      accent3: string;
      accent4: string;
    };
  }

  interface Palette extends PaletteOptions {}

  interface SimplePaletteColorOptions extends SimplePaletteColorOptionsMUI {
    shade1?: string;
    shade2?: string;
  }

  interface TypeText extends TypeTextMUI {
    main: string;
    shade1: string;
    shade2: string;
    shade3: string;
    shade4: string;
    shade5: string;
  }

  interface Shape {
    borderRadius: number;
    borderRadiusSmall: number;
    borderRadiusMedium: number;
    borderRadiusLarge: number;
    borderRadiusRound: number;
  }

  interface ThemeOptions extends ThemeOptionsMUI {
    shape?: Partial<Shape>;
    shadow?: string[];
  }

  interface Theme {
    shape: Shape;
    shadow: string[];
  }
}
