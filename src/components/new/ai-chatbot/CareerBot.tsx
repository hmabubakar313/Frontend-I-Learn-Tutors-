import { Backdrop, Box, IconButton } from "@mui/material";
import { useState } from "react";
import BrainTreeAIIcon from "@/assets/icons/avatar/braintree-ai.svg?react";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";
import AIChatbot from "./AIChatbot";

export default function CareerBot() {
  const [isChatBotOpen, setIsChatBotOpen] = useState(false);
  const isMobileScreen = useIsMobileScreen();

  return (
    <>
      <IconButton
        onClick={() => setIsChatBotOpen(true)}
        aria-label="open ai assistant"
        sx={{
          bgcolor: "#C8766B",
          width: isMobileScreen ? 42 : 48,
          height: isMobileScreen ? 42 : 48,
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
              bottom: "4%",
              right: "4%",
            },
            [theme.breakpoints.down("md")]: {
              position: "fixed",
              top: "160px",
              left: "20px",
              bottom: "20px",
              right: "20px",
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
