import { Box, IconButton } from "@mui/material";
import { useState } from "react";
import BrainTreeAIIcon from "@/assets/icons/avatar/braintree-ai.svg?react";
import MaddleAIIcon from "@/assets/icons/avatar/maddle-ai.svg?react";
import AIChatbot from "@/components/new/ai-chatbot/AIChatbot";

export default function AIButtonChatBot() {
  const [isBrainteeChatBotOpen, setIsBraintreeChatBotOpen] = useState(false);
  const [isMaddleChatBotOpen, setIsMaddleChatBotOpen] = useState(false);

  const handleBraintreeOpen = () => {
    setIsBraintreeChatBotOpen(true);
    setIsMaddleChatBotOpen(false);
  };

  const handleMaddleOpen = () => {
    setIsMaddleChatBotOpen(true);
    setIsBraintreeChatBotOpen(false);
  };

  return (
    <>
      <Box sx={{ display: "flex", gap: 2 }}>
        <IconButton
          onClick={handleBraintreeOpen}
          aria-label="open ai assistant"
          sx={{
            bgcolor: "#C8766B",
            "&:hover": {
              bgcolor: "#C8766B",
              opacity: 0.9,
            },
          }}
        >
          <BrainTreeAIIcon />
        </IconButton>
        <IconButton
          onClick={handleMaddleOpen}
          aria-label="open ai assistant"
          sx={{
            bgcolor: "#EBE3A4",
            "&:hover": {
              bgcolor: "#EBE3A4",
              opacity: 0.9,
            },
          }}
        >
          <MaddleAIIcon />
        </IconButton>
      </Box>

      <Box
        sx={(theme) => ({
          display: isBrainteeChatBotOpen ? "block" : "none",

          zIndex: 1500,
          [theme.breakpoints.down("md")]: {
            position: "fixed",
            left: 0,
            top: 0,
            bottom: 0,
            right: 0,
          },
          [theme.breakpoints.up("md")]: {
            position: "fixed",
            bottom: "2%",
            right: "2%",
          },
        })}
      >
        <AIChatbot
          open={isBrainteeChatBotOpen}
          onClose={() => setIsBraintreeChatBotOpen(false)}
          type="BRAINTREE_AI"
        />
      </Box>
      <Box
        sx={(theme) => ({
          display: isMaddleChatBotOpen ? "block" : "none",

          zIndex: 1500,
          [theme.breakpoints.down("md")]: {
            position: "fixed",
            left: 0,
            top: 0,
            bottom: 0,
            right: 0,
          },
          [theme.breakpoints.up("md")]: {
            position: "fixed",
            bottom: "2%",
            right: "2%",
          },
        })}
      >
        <AIChatbot
          open={isMaddleChatBotOpen}
          onClose={() => setIsMaddleChatBotOpen(false)}
          type="MADDLE_AI"
        />
      </Box>
      {/* <Box
        sx={(theme) => ({
          display: isMaddleChatBotOpen ? "block" : "none",
          zIndex: 1500,
          [theme.breakpoints.down("md")]: {
            position: "fixed",
            left: 0,
            top: 0,
            bottom: 0,
            right: 0,
          },
          [theme.breakpoints.up("md")]: {
            position: "fixed",
            bottom: "2%",
            right: "2%",
          },
        })}
      >
        <AIChatbot
          open={isMaddleChatBotOpen}
          onClose={() => setIsMaddleChatBotOpen(false)}
          type="MADDLE_AI"
        />
      </Box>
      <Box
        sx={(theme) => ({
          display: isBrainteeChatBotOpen ? "block" : "none",
          zIndex: 1600,
          [theme.breakpoints.down("md")]: {
            position: "fixed",
            left: 0,
            top: 0,
            bottom: 0,
            right: 0,
          },
          [theme.breakpoints.up("md")]: {
            position: "fixed",
            bottom: "2%",
            right: "2%",
          },
        })}
      >
        <AIChatbot
          open={isBrainteeChatBotOpen}
          onClose={() => setIsBraintreeChatBotOpen(false)}
          type="BRAINTREE_AI"
        />
      </Box> */}
      {/* Maddle AI Chatbot */}
    </>
  );
}
