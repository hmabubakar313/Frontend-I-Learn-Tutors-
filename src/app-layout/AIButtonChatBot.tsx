import { Box, IconButton } from "@mui/material";
import { useState } from "react";
import AIBotIcon from "@/assets/icons/avatar/ai-bot.svg?react";
import AIChatbot from "@/components/new/ai-chatbot/AIChatbot";

export default function AIButtonChatBot() {
  const [isChatBotOpen, setIsChatBotOpen] = useState(false);

  return (
    <>
      <Box>
        <IconButton
          onClick={() => setIsChatBotOpen(!isChatBotOpen)}
          aria-label="open ai assistant"
          title="Asistente IA Uvicuo"
          sx={{
            bgcolor: "#A168BE",
            "&:hover": {
              bgcolor: "#A168BE",
              opacity: 0.9,
            },
          }}
        >
          <AIBotIcon />
        </IconButton>
      </Box>

      <Box
        sx={(theme) => ({
          display: isChatBotOpen ? "block" : "none",

          [theme.breakpoints.down("md")]: {
            position: "fixed",
            zIndex: 1350,
            left: 0,
            top: 0,
            bottom: 0,
            right: 0,
          },

          [theme.breakpoints.up("md")]: {
            position: "fixed",
            bottom: "2%",
            right: "2%",
            // left: "calc(50% - 275px)", // 275px is half of the 550px drawer width
            // top: "50%", // Center vertically
            // transform: "translate(-50%, -50%)",
          },
        })}
      >
        <AIChatbot
          open={isChatBotOpen}
          onClose={() => setIsChatBotOpen(false)}
        />
      </Box>
    </>
  );
}
