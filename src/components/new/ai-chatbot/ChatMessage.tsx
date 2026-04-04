import DoneRoundedIcon from "@mui/icons-material/DoneRounded";
import {
  Avatar,
  Box,
  Fade,
  IconButton,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";
import CopyIcon from "@/assets/icons/copy.svg?react";
import { type AIType, chatbotConfig } from "./config";

export default function ChatMessage({
  message,
  sender,
  type,
}: {
  message: string;
  sender: "bot" | "user";
  type: AIType;
}) {
  const { icon: Icon } = chatbotConfig[type];

  const theme = useTheme();
  const { t } = useTranslation();

  const [isCopied, setIsCopied] = useState(false);

  async function copyTextToClipboard(message: string) {
    if (isCopied) return;

    try {
      await navigator.clipboard.writeText(message);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: sender === "bot" ? "row" : "row-reverse",
        gap: 1,
      }}
    >
      {sender == "bot" ? (
        <Box
          component="span"
          sx={{
            p: "4px",
            bgcolor: type == "BRAINTREE_AI" ? "#C8766B" : "#EBE3A4",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
          }}
        >
          <Icon width={32} height={32} />
        </Box>
      ) : (
        <Avatar variant="circular" />
      )}

      <Box>
        <Box
          sx={{
            p: 1,
            borderRadius: "16px",
            border: "1px solid #E7E7E7",
            bgcolor:
              sender == "bot" && type == "BRAINTREE_AI"
                ? "#FEE1E1"
                : sender == "bot" && type == "MEDDLE_AI"
                  ? theme.palette.semantic.accent2
                  : "#F5F5F5",
            flex: 1,
          }}
        >
          <Typography
            sx={{
              whiteSpace: "pre-line",
              wordBreak: "break-word",
            }}
            variant="body1"
            fontSize={14}
          >
            <ReactMarkdown
              components={{
                p: ({ children }) => (
                  <p style={{ margin: "0.1em 0" }}>{children}</p>
                ),
              }}
            >
              {t(message)}
            </ReactMarkdown>
          </Typography>
        </Box>
        {sender == "bot" && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
            <IconButton
              sx={{ p: 0 }}
              onClick={() => copyTextToClipboard(message)}
            >
              <Box
                sx={{
                  position: "relative",
                  width: 24,
                  height: 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Copy Icon */}
                <Fade in={!isCopied} timeout={200}>
                  <Box
                    sx={{
                      position: "absolute",
                      display: "flex",
                    }}
                  >
                    <CopyIcon />
                  </Box>
                </Fade>

                {/* Check Icon */}
                <Fade in={isCopied} timeout={200}>
                  <Box
                    sx={{
                      position: "absolute",
                      display: "flex",
                    }}
                  >
                    <DoneRoundedIcon
                      sx={{ color: (theme) => theme.palette.primary.main }}
                    />
                  </Box>
                </Fade>
              </Box>
            </IconButton>
          </Box>
        )}
      </Box>
    </Box>
  );
}
