import { Box, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import Breadcrumbs from "@/components/new/Breadcrumbs";
import ChatBox from "./ChatBox";

import TypingComponent from "./TypingComponent";

export default function SuperPower() {
  const { t } = useTranslation(["superpower"]);
  const theme = useTheme();

  const recentchats = t("recent_chats", { returnObjects: true }) as {
    chat: string;
    time: string;
  }[];

  return (
    <PageLayout
      title={
        <Breadcrumbs
          items={[
            // { labelKey: "superpower" },
            { labelKey: "superpower:page_title" },
          ]}
        />
      }
    >
      <Box
        sx={{
          bgcolor: "#fff",
          borderRadius: "60px",
          display: "flex",
          height: "78vh",
        }}
      >
        {/* chat list box  */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "start",
            flexDirection: "column",
            alignItems: "start",
            gap: "15px",
            maxWidth: "260px",
            bgcolor: theme.palette.semantic.accent4,
            // height: "759px",
            borderRadius: "60px 30px 30px 60px",
            padding: "30px 15px",
            // height: "80vh",
            overflowY: "auto",
            // border: "1px solid red",
          }}
        >
          <Typography
            fontWeight={700}
            fontSize={18}
            color="#1E293B"
            sx={{
              letterSpacing: -0.8,
              lineHeight: "24px",
            }}
          >
            Recent Chats
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "10px",
              width: "100%",
            }}
          >
            {recentchats.map((chat, index) => {
              const isActive = chat.time === "...";
              return (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    position: "relative",
                    justifyContent: "space-between",
                    gap: "10px",
                    width: "100%",
                    padding: "16px 24px",
                    maxHeight: "60px",
                    boxSizing: "border-box",
                    bgcolor: isActive ? "#fff" : "transparent",
                    borderRadius: isActive ? "80px" : "0px",
                  }}
                >
                  {isActive && (
                    <Box
                      sx={{
                        position: "absolute",
                        left: -15,
                        top: 0,
                        width: "6px",
                        height: "100%",
                        borderRadius: "4px",
                        bgcolor: theme.palette.primary.main,
                      }}
                    />
                  )}
                  <Typography
                    fontSize={14}
                    color="#1E293B"
                    fontWeight={500}
                    sx={{
                      flexGrow: 1,
                      minWidth: 0,
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                      lineHeight: "22px",
                      letterSpacing: -0.7,
                    }}
                  >
                    {chat.chat}
                  </Typography>
                  {isActive ? (
                    <Typography
                      fontSize={24}
                      color="#94A3B8"
                      sx={{
                        lineHeight: 1,
                        letterSpacing: 0.5,
                      }}
                    >
                      •••
                    </Typography>
                  ) : (
                    <Typography
                      fontSize={14}
                      fontWeight={400}
                      color="#525252"
                      sx={{
                        flexShrink: 0,
                        marginLeft: "8px",
                        lineHeight: "20px",
                        letterSpacing: -0.6,
                      }}
                    >
                      {chat.time}
                    </Typography>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>
        {/* chat box  */}
        <Box
          sx={{
            padding: "30px",
            width: "100%",
            display: "flex",
            position: "relative",
            // border: "1px solid red",
            // height: "100vh",
            overflow: "hidden",
          }}
        >
          <ChatBox />
          <TypingComponent />
        </Box>
      </Box>
    </PageLayout>
  );
}
