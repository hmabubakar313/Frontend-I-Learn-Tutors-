import { Avatar, Box, Typography } from "@mui/material";

export default function ChatMessage({
  message,
  sender,
}: {
  message: string;
  sender: "bot" | "user";
}) {
  // const { user } = useUser();

  // const username = user?.firstName || user?.lastName;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: sender === "bot" ? "row" : "row-reverse",
        gap: 1,
      }}
    >
      <Avatar variant="circular" />

      <Box
        sx={{
          p: 0.5,
          borderRadius: 2,
          // bgcolor: "red",
          border: "1px solid #E7E7E7",
          bgcolor: sender === "bot" ? "#FFF5DB" : "#F5F5F5",

          flex: 1,
        }}
      >
        <Typography
          sx={{
            whiteSpace: "pre-line",
            wordBreak: "break-word",
            // bgcolor: sender === "bot" ? "#F1F5F9" : "#287C74",
          }}
          variant="body1"
        >
          {message}
        </Typography>
      </Box>
    </Box>
  );
}
