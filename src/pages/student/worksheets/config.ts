import type { Theme } from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
import type { AutocompleteOption } from "@/components/new/Form/Autocomplete";

interface IWorkSheetCardData extends AutocompleteOption {
  image: FunctionComponent<SVGProps<SVGSVGElement>>;
  bgColor: keyof Theme["palette"]["keystage"];
  textColor: keyof Theme["palette"]["keystage"];
  ageRange: string;
}

// TODO : Data will add here
export const worksheetCardData: IWorkSheetCardData[] = [];
