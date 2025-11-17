import { Box, keyframes, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { AIType } from "./config";

const bounce = keyframes`
  0%, 80%, 100% { transform: scale(0); opacity: 0.3; }
  40% { transform: scale(1); opacity: 1; }
`;

export default function TypingIndicator({ type }: { type: AIType }) {
  const { t } = useTranslation();

  const typingKey =
    type == "BRAINTREE_AI"
      ? "ai_chatbot.career_ai.typing.label"
      : "ai_chatbot.emotion_ai.typing.label";

  // const type =

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2.5,
        py: 0.5,
        borderRadius: "16px",

        backgroundColor: (theme) => theme.palette.grey[200],
        maxWidth: "fit-content",
      }}
    >
      <Typography variant="body2" sx={{ color: "text.secondary", mr: 1 }}>
        {t(typingKey)}
      </Typography>
      {[0, 1, 2].map((i) => (
        <Box
          key={i}
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: (theme) => theme.palette.text.secondary,
            mx: 0.3,
            animation: `${bounce} 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </Box>
  );
}
