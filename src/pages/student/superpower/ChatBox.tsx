import { Avatar, Box, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import ChecksIcon from "@/assets/icons/superpower/checks.svg?react";
import SeenChecksIcon from "@/assets/icons/superpower/seen-checks.svg?react";
import ChatReactionButtons from "./ChatReactionButtons";
import { chatsKeys } from "./config";
import { IsLinkComponent } from "./LinkChatComponent";
import { IsListComponent } from "./ListChatComponent";

const ChatBox = () => {
  const theme = useTheme();
  const { t } = useTranslation(["superpower"]);

  return (
    <Box
      sx={{
        display: "flex",
        gap: "14px",
        width: "100%",
        flexDirection: "column",
        flex: 1,
        overflowY: "auto",
        paddingBottom: "40px",
      }}
    >
      {chatsKeys.map((chat, index) => {
        const isAdmin = chat.sender === "admin";
        const ImageComponent = chat.image;
        const lastIndex = chatsKeys.length - 1;
        const listItems = t(`superpower:dummy_chat.${index}.${chat.list}`, {
          returnObjects: true,
        }) as string[];
        return (
          <Box
            key={index}
            sx={{
              display: "flex",
              gap: "8px",
              flexDirection: isAdmin ? "row" : "row-reverse",
            }}
          >
            <Avatar
              key={index}
              alt="avatar-icon"
              sx={{
                bgcolor: isAdmin ? theme.palette.keystage.stage1_text : "",
              }}
            >
              <ImageComponent />
            </Avatar>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <Box
                maxWidth={500}
                sx={{
                  border: "1px solid #E7E7E7",
                  borderRadius: "16px",
                  padding: chat.link ? "4px" : "12px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  backgroundColor: isAdmin ? "#F9ECFF" : "#F5F5F5",
                }}
              >
                {chat.link ? (
                  <IsLinkComponent
                    linkTitle={`superpower:dummy_chat.${index}.${chat.link_title}`}
                    linkDescription={`superpower:dummy_chat.${index}.${chat.link_description}`}
                  />
                ) : chat.list ? (
                  <>
                    <Typography
                      fontSize={14}
                      fontWeight={500}
                      sx={{ lineHeight: "20px", letterSpacing: -0.6 }}
                      color="#1E293B"
                      mb={2}
                    >
                      {/* {chat.message} */}
                      {t(`superpower:dummy_chat.${index}.${chat.message}`)}
                    </Typography>
                    <IsListComponent list={listItems} />
                  </>
                ) : (
                  <Typography
                    fontSize={14}
                    fontWeight={500}
                    sx={{ lineHeight: "20px", letterSpacing: -0.6 }}
                    color="#1E293B"
                  >
                    {t(`superpower:dummy_chat.${index}.${chat.message}`)}
                    {/* {chat.message} */}
                  </Typography>
                )}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: chat.link ? "space-between" : "flex-end",
                    padding: chat.link ? "8px" : "0px",
                  }}
                >
                  {chat.link && (
                    <Typography
                      fontSize={14}
                      fontWeight={500}
                      sx={{ lineHeight: "20px", letterSpacing: -0.6 }}
                      color="#121212"
                    >
                      {/* {chat.link} */}
                      {t(`superpower:dummy_chat.${index}.${chat.link}`)}
                    </Typography>
                  )}
                  <Box
                    sx={{
                      display: "flex",
                      gap: "4px",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      fontSize={12}
                      fontWeight={500}
                      sx={{ lineHeight: "16px", letterSpacing: -0.5 }}
                      color="#475569"
                    >
                      {/* {chat.time} */}
                      {t(`superpower:dummy_chat.${index}.${chat.time}`)}
                    </Typography>
                    {chat.isSeen ? <SeenChecksIcon /> : <ChecksIcon />}
                  </Box>
                </Box>
              </Box>
              {lastIndex === index && <ChatReactionButtons />}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};

export default ChatBox;
