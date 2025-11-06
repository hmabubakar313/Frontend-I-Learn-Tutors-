import { useUser } from "@clerk/clerk-react";
import { Typography } from "@mui/material";

export default function ChatMessage({
  message,
  sender,
}: {
  message: string;
  sender: "bot" | "user";
}) {
  const { user } = useUser();

  const username = user?.firstName || user?.lastName;

  return (
    <>
      <Typography
        sx={{
          color: sender === "bot" ? "#64748B" : "#FFF",
        }}
        variant="body2"
      >
        {sender === "user" ? username : "I Learn Tutors"}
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
