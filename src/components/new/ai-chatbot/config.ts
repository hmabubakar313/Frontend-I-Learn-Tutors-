import type { FunctionComponent, SVGProps } from "react";
import BrainTreeAIIcon from "@/assets/icons/avatar/braintree-ai.svg?react";
import MeddleAIIcon from "@/assets/icons/avatar/maddle-ai.svg?react";

export type AIType = "MEDDLE_AI" | "BRAINTREE_AI";

export const aiAvatarMapping: Record<
  AIType,
  {
    icon: FunctionComponent<SVGProps<SVGSVGElement>>;
    bgColor: string;
  }
> = {
  MEDDLE_AI: {
    icon: MeddleAIIcon,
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
  MEDDLE_AI: {
    icon: MeddleAIIcon,
    botName: "ai_chatbot.emotion_ai.title",
    subtitle: "ai_chatbot.emotion_ai.description",
    endpoint:
      "https://ai-chat-i-learn-tutors-development.up.railway.app/career-advisor/chat",
  },
  BRAINTREE_AI: {
    icon: BrainTreeAIIcon,
    botName: "ai_chatbot.career_ai.title",
    subtitle: "ai_chatbot.career_ai.description",
    endpoint:
      "https://ai-chat-i-learn-tutors-development.up.railway.app/emotion-tutor/chat",
  },
};
