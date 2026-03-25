import type { Theme } from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
import KeyStage5Icon from "@/assets/icons/avatar/a-level.svg?react";
import KeyStage1Icon from "@/assets/icons/avatar/ai-bot.svg?react";
import KeyStage2Icon from "@/assets/icons/avatar/stage-2.svg?react";

export enum Plans {
  FREE = "Free",
  PREMIUM = "Premium",
  YEARLY = "Yearly",
}

export type TPricingCard = {
  svgIcon: FunctionComponent<SVGProps<SVGSVGElement>>;
  planTitle: Plans;
  planDescription: string;
  planPricePerMonth: number;
  planPoints: string[];
  bgColor: keyof Theme["palette"]["keystage"];
  textColor: keyof Theme["palette"]["keystage"];
};

export const pricingConfig: TPricingCard[] = [
  {
    svgIcon: KeyStage5Icon,
    planTitle: Plans.PREMIUM,
    planDescription: "Popular",
    planPricePerMonth: 19.99,
    planPoints: ["30 Worksheets/month", "200 coins/month", "Priority support"],
    bgColor: "stage3_bg",
    textColor: "stage3_text",
  },
  {
    svgIcon: KeyStage2Icon,
    planTitle: Plans.FREE,
    planDescription: "3-Day Trial",
    planPricePerMonth: 0,
    planPoints: [
      "30 Worksheets per day",
      "Early Years Games Unlocked",
      "Basic Progress Tracker",
    ],
    bgColor: "stage2_bg",
    textColor: "stage2_text",
  },
  {
    svgIcon: KeyStage1Icon,
    planTitle: Plans.YEARLY,
    planDescription: "Best Value",
    planPricePerMonth: 199,
    planPoints: ["400 worksheets/year", "500 coins/month"],
    bgColor: "stage1_bg",
    textColor: "stage1_text",
  },
];
