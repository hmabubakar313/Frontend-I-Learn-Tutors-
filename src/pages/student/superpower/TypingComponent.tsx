import { Box, IconButton, TextField, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import AttachFileIcon from "@/assets/icons/superpower/file-add.svg?react";
import MicIcon from "@/assets/icons/superpower/mic-02.svg?react";
import SendIcon from "@/assets/icons/superpower/sent.svg?react";

const TypingComponent = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  return (
    <Box
      sx={{
        position: "absolute",
        bottom: 20,
        left: 30,
        right: 30,
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <Box
        sx={{
          flex: 1,
          height: 50,
          bgcolor: "#F5F5F5",
          borderRadius: "110px",
          display: "flex",
          alignItems: "center",
          px: 2,
          gap: 1,
        }}
      >
        <TextField
          placeholder={t("superpower:placeholder")}
          variant="standard"
          fullWidth
          InputProps={{
            disableUnderline: true,
          }}
          sx={{
            flex: 1,
          }}
        />

        <IconButton size="small">
          <AttachFileIcon fontSize="small" />
        </IconButton>

        <IconButton size="small">
          <MicIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Send button */}
      <IconButton
        sx={{
          bgcolor: theme.palette.primary.main,
          color: "#fff",
          width: 48,
          height: 48,
          "&:hover": { bgcolor: "#111" },
        }}
      >
        <SendIcon />
      </IconButton>
    </Box>
  );
};

export default TypingComponent;
