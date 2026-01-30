import { Box, IconButton } from "@mui/material";
import ReloadIcon from "@/assets/icons/superpower/arrow-reload.svg?react";
import CopyIcon from "@/assets/icons/superpower/copy.svg?react";
import ThumbDownIcon from "@/assets/icons/superpower/thumbs-down.svg?react";
import ThumbsUpIcon from "@/assets/icons/superpower/thumbs-up.svg?react";

const ChatReactionButtons = () => {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
      <IconButton aria-label="copy">
        <CopyIcon />
      </IconButton>
      <IconButton aria-label="reload">
        <ReloadIcon />
      </IconButton>
      <IconButton aria-label="thumbs up">
        <ThumbsUpIcon />
      </IconButton>
      <IconButton aria-label="thumbs down">
        <ThumbDownIcon />
      </IconButton>
    </Box>
  );
};

export default ChatReactionButtons;
