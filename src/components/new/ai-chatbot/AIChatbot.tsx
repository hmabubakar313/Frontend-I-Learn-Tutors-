import { useUser } from "@clerk/clerk-react";
import {
  Box,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  Paper,
  Slide,
  TextField,
  Typography,
} from "@mui/material";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import crossIcon from "@/assets/icons/cross.png";
import SendIcon from "@/assets/icons/sent.svg?react";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";
import getUserGreeting from "@/utils/new/getUserGreeting";
import ChatMessage from "./ChatMessage";
import { type AIType, chatbotConfig } from "./config";
import TypingIndicator from "./TypingInficator";

interface ChatbotModalProps {
  open: boolean;
  onClose: () => void;
  type: AIType;
}

type ChatMessageOptions = {
  sender: "user" | "bot";
  text: string;
};

function mockMessages(type: AIType): ChatMessageOptions[] {
  const { user } = useUser();
  const { t } = useTranslation();

  const greeingKey = getUserGreeting();

  const message = t("greetings.hello_user", {
    name: user?.firstName,
    greeting: t(greeingKey),
  });

  return [
    {
      sender: "bot",
      text: message,
    },
    {
      sender: "bot",
      text:
        type == "BRAINTREE_AI"
          ? "ai_chatbot.emotion_ai.welcome_message"
          : "ai_chatbot.career_ai.welcome_message",
    },
  ];
}

export default function AIChatbot({
  open,
  onClose,
  type = "MEDDLE_AI",
}: ChatbotModalProps) {
  const { icon: Icon, botName, subtitle, endpoint } = chatbotConfig[type];
  const { user } = useUser();
  const { t } = useTranslation();
  const isMobileScreen = useIsMobileScreen();

  const listRef = useRef<HTMLUListElement>(null);
  const [messages, setMessages] = useState<ChatMessageOptions[]>(
    mockMessages(type),
  );
  const [isTyping, setIsTyping] = useState(false);

  function addNewMessage(user: "bot" | "user", text: string) {
    setMessages((prevMessages) => [...prevMessages, { sender: user, text }]);
  }

  const handleSend = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // get sent message
    const messageInput = document.getElementById(
      `${type}_chatbot_user_input`,
    ) as HTMLInputElement;
    const message = messageInput.value.trim();

    if (message) {
      // When a message is sent, clear the input value
      messageInput.value = "";

      // Simulate sending user message
      addNewMessage("user", message);

      setIsTyping(true);

      try {
        const requestOptions = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: user?.id,
            message,
          }),
        };
        const response = await fetch(endpoint, requestOptions);

        if (!response.ok) {
          throw new Error("Error fetching response");
        }
        const data = await response.json();

        addNewMessage(
          "bot",
          data.response ||
            data.ai_response ||
            "I'm sorry, I don't have an answer for that.",
        );
      } catch (error) {
        console.error(error);
        addNewMessage(
          "bot",
          "😞 An error occurred while retrieving the response.",
        );
      } finally {
        setIsTyping(false);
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
          width: 600,
          height: 660,
          maxWidth: 600,
          display: "flex",
          flexDirection: "column",
          bgcolor:
            type == "BRAINTREE_AI" ? "#FEE1E1" : theme.palette.semantic.accent2,
          borderRadius: "60px",
          p: "10px",
          border: `1px solid ${type == "BRAINTREE_AI" ? "#F1393A" : theme.palette.progress_bar.accent2}`,

          [theme.breakpoints.down("md")]: {
            width: "100%",
            height: "100%",
          },
        })}
      >
        <DialogTitle>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                component="span"
                sx={{
                  p: 1.4,
                  bgcolor: "#fff",
                  borderRadius: "50%",
                  width: 70,
                  height: 70,
                  minWidth: 70,
                  minHeight: 70,
                }}
              >
                <Icon width="100%" height="100%" />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={600} fontSize={20}>
                  {t(botName)}
                </Typography>
                <Typography variant="body1" fontSize={14}>
                  {t(subtitle)}
                </Typography>
              </Box>
            </Box>

            <IconButton
              edge="end"
              disableRipple
              onClick={() => {
                onClose();
              }}
              sx={{
                "&:focus": { scale: 0.9 },
              }}
            >
              <img src={crossIcon} alt="close" width={42} />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent
          sx={{
            overflowY: "hidden",
            bgcolor: "#fff",
            borderRadius: "60px",
            p: 3,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flexGrow: 1,
            gap: 2,
            height: "100%",
          }}
        >
          <Box sx={{ overflowY: "auto" }} ref={listRef}>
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
                      sx={{
                        maxWidth: "75%",
                        minWidth: 80,
                      }}
                    >
                      <Paper
                        elevation={1}
                        sx={{
                          py: 1,
                          boxShadow: "none",
                        }}
                      >
                        <ChatMessage
                          message={message.text}
                          sender={message.sender}
                          type={type}
                        />
                      </Paper>
                    </Box>
                  </Box>
                </ListItem>
              ))}
            </List>
            {isTyping && <TypingIndicator type={type} />}
          </Box>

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
              sx={{
                flex: 1,

                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderRadius: "30px",
                    border: "none",
                  },

                  "& input": {
                    bgcolor: "#F5F5F5",
                    borderRadius: "30px",
                  },
                },
              }}
              name={`${type}_chatbot_user_input`}
              id={`${type}_chatbot_user_input`}
              placeholder={t("ai_chatbot.input_placeholder")}
            />
            <IconButton
              sx={{
                ml: 1,
                bgcolor: "#287C74",
                width: 50,
                height: 50,
                "&:hover": { bgcolor: "#287C74", opacity: 0.9 },
              }}
              type="submit"
              disabled={isTyping}
            >
              <SendIcon />
            </IconButton>
          </Box>
        </DialogContent>
      </Paper>
    </Slide>
  );
}
