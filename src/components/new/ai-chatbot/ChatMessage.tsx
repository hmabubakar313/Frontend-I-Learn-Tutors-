import { Typography } from "@mui/material";

export default function ChatMessage({
  message,
  sender,
}: {
  message: string;
  sender: "bot" | "user";
}) {
  return (
    <>
      <Typography
        sx={{
          color: sender === "bot" ? "#64748B" : "#FFF",
        }}
        variant="body2"
      >
        {sender === "user" ? "Javed" : "I Learn Tutors"}
      </Typography>
      <Typography
        sx={{
          whiteSpace: "pre-line",
          wordBreak: "break-word",
        }}
        variant="body1"
      >
        {message}
      </Typography>
    </>
  );
}
