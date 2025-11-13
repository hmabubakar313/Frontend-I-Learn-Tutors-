import type { FunctionComponent, SVGProps } from "react";
import BrainTreeAIIcon from "@/assets/icons/avatar/braintree-ai.svg?react";
import MaddleAIIcon from "@/assets/icons/avatar/maddle-ai.svg?react";

export type AIType = "MADDLE_AI" | "BRAINTREE_AI";

export const aiAvatarMapping: Record<
  AIType,
  {
    icon: FunctionComponent<SVGProps<SVGSVGElement>>;
    bgColor: string;
  }
> = {
  MADDLE_AI: {
    icon: MaddleAIIcon,
    bgColor: "#EBE3A4",
  },
  BRAINTREE_AI: {
    icon: BrainTreeAIIcon,
    bgColor: "#C8766B",
  },
};

export const chatbotConfig: Record<
  AIType,
  {
    icon: FunctionComponent<SVGProps<SVGSVGElement>>;
    botName: string;
    subtitle: string;
    endpoint: string;
  }
> = {
  MADDLE_AI: {
    icon: MaddleAIIcon,
    botName: "Maddle",
    subtitle: "Tell me how you feel",
    endpoint:
      "https://ai-chat-i-learn-tutors-development.up.railway.app/career-advisor/chat",
  },
  BRAINTREE_AI: {
    icon: BrainTreeAIIcon,
    botName: "Braintree",
    subtitle: "Talk to me about your goals",
    endpoint:
      "https://ai-chat-i-learn-tutors-development.up.railway.app/emotion-tutor/chat",
  },
};
