import type { Theme } from "@mui/material";
import FranceFlag from "@/assets/images/language-worksheet/france-flag.png";
import PalestineFlag from "@/assets/images/language-worksheet/palestine-flag.png";
import SpainFlag from "@/assets/images/language-worksheet/spain-flag.png";
import UKFlag from "@/assets/images/language-worksheet/uk-flag.png";

interface ILanguageWorksheetCardData {
  flagImage: string;
  language: string;
  dueDate: string;
  bgColor: keyof Theme["palette"]["keystage"];
  textColor: keyof Theme["palette"]["keystage"];
}

export const languageWorksheetCardData: ILanguageWorksheetCardData[] = [
  {
    flagImage: FranceFlag,
    language: "French",
    dueDate: "12th Jan 2024",
    bgColor: "stage2_bg",
    textColor: "stage2_text",
  },
  {
    flagImage: SpainFlag,
    language: "Spanish",
    dueDate: "12th Jan 2024",
    bgColor: "stage3_bg",
    textColor: "stage3_text",
  },
  {
    flagImage: UKFlag,
    language: "English",
    dueDate: "12th Jan 2024",
    bgColor: "stage4_bg",
    textColor: "stage4_text",
  },
  {
    flagImage: PalestineFlag,
    language: "Arabic",
    dueDate: "12th Jan 2024",
    bgColor: "stage1_bg",
    textColor: "stage1_text",
  },
];
