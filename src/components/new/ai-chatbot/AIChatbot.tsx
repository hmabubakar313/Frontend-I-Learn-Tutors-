import AssistantIcon from "@mui/icons-material/Assistant";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import {
  Box,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  keyframes,
  List,
  ListItem,
  Paper,
  Slide,
  TextField,
  Typography,
} from "@mui/material";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import ChatMessage from "./ChatMessage";

interface ChatbotModalProps {
  open: boolean;
  onClose: () => void;
  sendData?: () => void;
}

type ChatMessageOptions = {
  sender: "user" | "bot";
  text: string;
};

// Default messages shown before Clerk user is loaded. The first one will be
// updated to include the user's name once Clerk reports the current user.
const messagesMock: ChatMessageOptions[] = [
  {
    sender: "bot",
    text: "Hello",
  },
  {
    sender: "bot",
    text: "I'm your I Learn Tutor assistant. I am here to help you explore new career directions, education goals, and personal development. How can I support you today?",
  },
];

export default function AIChatbot({
  open,
  onClose,
  sendData,
  ...props
}: ChatbotModalProps) {
  const { user, isLoaded } = useUser();
  const listRef = useRef<HTMLUListElement>(null);
  const [messages, setMessages] = useState<ChatMessageOptions[]>(messagesMock);
  const [isLoading, setIsLoading] = useState(false);

  // Update the initial greeting to include the user's name once Clerk loads.
  useEffect(() => {
    if (!isLoaded) return;

    const name = (user as any)?.fullName || (user as any)?.firstName;

    setMessages((prev) => {
      if (!prev || prev.length === 0) return prev;

      const updated = [...prev];
      if (updated[0]?.sender === "bot") {
        updated[0] = {
          sender: "bot",
          text: name ? `Hello ${name}` : "Hello",
        };
      }
      return updated;
    });
  }, [isLoaded, user]);

  function addNewMessage(user: "bot" | "user", text: string) {
    setMessages((prevMessages) => [...prevMessages, { sender: user, text }]);
  }

  const handleSend = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // get sent message
    const messageInput = document.getElementById(
      "chatbot_user_input",
    ) as HTMLInputElement;
    const message = messageInput.value.trim();

    if (message) {
      // When a message is sent, clear the input value
      messageInput.value = "";

      // Simulate sending user message
      addNewMessage("user", message);

      setIsLoading(true);

      try {
        const requestOptions = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ message }),
        };
        const response = await fetch(
          "https://ai-chat-i-learn-tutors-development.up.railway.app/chat",
          requestOptions,
        );

        if (!response.ok) {
          throw new Error("Error fetching response");
        }
        const data = await response.json();

        addNewMessage(
          "bot",
          data.response || "I'm sorry, I don't have an answer for that.",
        );
      } catch (error) {
        console.error(error);
        addNewMessage(
          "bot",
          "😞 An error occurred while retrieving the response.",
        );
      } finally {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    if (!listRef.current) return;

    // scroll the List to the bottom
    const list = listRef.current;
    list.scrollTop = list.scrollHeight;
  }, [messages, listRef]);

  return (
    <Slide appear={false} in={open} direction="up" timeout={200}>
      <Paper
        sx={(theme) => ({
          width: 375,
          height: 550,
          display: "flex",
          flexDirection: "column",

          [theme.breakpoints.down("md")]: {
            width: "100%",
            height: "100%",
          },
        })}
        {...props}
      >
        <DialogTitle>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography
              sx={{ display: "flex", alignItems: "center" }}
              variant="h6"
            >
              <span>I Learn Tutors AI Chatbot</span>

              <AssistantIcon color="primary" sx={{ ml: 1 }} fontSize="small" />
            </Typography>
            <IconButton
              edge="end"
              color="inherit"
              onClick={() => {
                // setMessages(messagesMock);
                onClose();
              }}
              aria-label="close"
            >
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent ref={listRef} sx={{ overflowY: "auto" }} dividers>
          <List>
            {messages.map((message, index) => (
              <ListItem key={index} disableGutters>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent:
                      message.sender === "user" ? "flex-end" : "flex-start",
                    width: "100%",
                  }}
                >
                  <Box
                    sx={(theme) => ({
                      [theme.breakpoints.down("md")]: {
                        maxWidth: 300, // Shrinks when content is smaller
                        minWidth: 80,
                      },
                      [theme.breakpoints.up("md")]: {
                        maxWidth: 240, // Shrinks when content is smaller
                        minWidth: 60,
                      },
                    })}
                  >
                    <Paper
                      elevation={1}
                      sx={{
                        p: 1,
                        bgcolor:
                          message.sender === "user"
                            ? "primary.light"
                            : "grey.100",
                        color:
                          message.sender === "user"
                            ? "primary.contrastText"
                            : "text.primary",
                      }}
                    >
                      <ChatMessage
                        message={message.text}
                        sender={message.sender}
                      />
                    </Paper>
                  </Box>
                </Box>
              </ListItem>
            ))}
          </List>
          {isLoading && <TypingIndicator />}
        </DialogContent>
        <DialogActions>
          <Box
            component="form"
            id="userMessageForm"
            sx={{
              display: "flex",
              width: "100%",
            }}
            onSubmit={handleSend}
          >
            <TextField
              sx={{ flex: 1 }}
              name="chatbot_user_input"
              id="chatbot_user_input"
              placeholder={"Write a message"}
            />
            <IconButton
              sx={{ ml: 1 }}
              color="primary"
              type="submit"
              disabled={isLoading}
            >
              <SendIcon />
            </IconButton>
          </Box>
        </DialogActions>
      </Paper>
    </Slide>
  );
}

const bounce = keyframes`
  0%, 80%, 100% { transform: scale(0); opacity: 0.3; }
  40% { transform: scale(1); opacity: 1; }
`;

function TypingIndicator() {
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2.5,
        py: 0.5,
        borderRadius: "16px",

        backgroundColor: (theme) => theme.palette.grey[200],
        maxWidth: "fit-content",
      }}
    >
      <Typography variant="body2" sx={{ color: "text.secondary", mr: 1 }}>
        Thinking
      </Typography>
      {[0, 1, 2].map((i) => (
        <Box
          key={i}
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: (theme) => theme.palette.text.secondary,
            mx: 0.3,
            animation: `${bounce} 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </Box>
  );
}
