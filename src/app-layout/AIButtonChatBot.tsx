import { Box } from "@mui/material";
import CareerBot from "@/components/new/ai-chatbot/CareerBot";
import EmotionBot from "@/components/new/ai-chatbot/EmotionBot";

export default function AIButtonChatBot() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: { xs: "5px", md: "20px" },
      }}
    >
      <CareerBot />
      <EmotionBot />
    </Box>
  );
}
