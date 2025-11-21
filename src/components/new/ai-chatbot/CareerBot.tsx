import { Backdrop, Box, IconButton } from "@mui/material";
import { useState } from "react";
import BrainTreeAIIcon from "@/assets/icons/avatar/braintree-ai.svg?react";
import AIChatbot from "./AIChatbot";

export default function CareerBot() {
  const [isChatBotOpen, setIsChatBotOpen] = useState(false);

  return (
    <>
      <IconButton
        onClick={() => setIsChatBotOpen(true)}
        aria-label="open ai assistant"
        sx={{
          bgcolor: "#C8766B",
          width: 48,
          height: 48,
          p: 0,
          "&:hover": {
            bgcolor: "#C8766B",
            opacity: 0.9,
          },
        }}
      >
        <BrainTreeAIIcon />
      </IconButton>
      <Backdrop
        open={isChatBotOpen}
        sx={{
          zIndex: 1500,
        }}
      >
        <Box
          sx={(theme) => ({
            [theme.breakpoints.up("md")]: {
              position: "fixed",
              bottom: "2%",
              right: "2%",
            },
            [theme.breakpoints.down("md")]: {
              position: "fixed",
              left: 0,
              top: 0,
              bottom: 0,
              right: 0,
            },
          })}
        >
          <AIChatbot
            open={isChatBotOpen}
            onClose={() => setIsChatBotOpen(false)}
            type="BRAINTREE_AI"
          />
        </Box>
      </Backdrop>
    </>
  );
}
