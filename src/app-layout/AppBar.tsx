import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { Avatar, Box, IconButton, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/contexts/AuthhContext";
import { useIsMobile } from "@/hooks/use-mobile";
import useIsDesktopScreen from "@/hooks/useIsDesktopScreen";
import AIButtonChatBot from "./AIButtonChatBot";
import { useDrawer } from "./DrawerContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { getDisplayName, getInitials, getRoleLabel } from "./utils";

interface AppBarProps {
  title: ReactNode;
}

export default function AppBar({ title }: AppBarProps) {
  const { isDrawerOpen, openDrawer, closeDrawer } = useDrawer();
  const isDesktopScreen = useIsDesktopScreen();
  const isMobileScreen = useIsMobile();
  const { user, isLoading } = useAuth();
  const { t } = useTranslation();

  function handleToggle() {
    if (isDrawerOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  }

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{
        m: { xs: "20px", md: "30px" },
        px: { xs: "20px", md: "30px" },
        py: { xs: 1, md: 2 },
        borderRadius: 20,
        height: 80,
        bgcolor: "#fff",
        borderBottom: "1px solid #ffffff",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
        {!isDesktopScreen && (
          <IconButton
            onClick={handleToggle}
            sx={{
              bgcolor: "#287C74",
              width: 42,
              height: 42,
              "&:hover": { bgcolor: "#287C74" },
            }}
          >
            <MenuRoundedIcon sx={{ color: "#fff" }} />
          </IconButton>
        )}

        <Typography
          variant="h4"
          fontSize={isMobileScreen ? 16 : 28}
          fontWeight={600}
        >
          {title}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Box sx={{ display: isDesktopScreen ? "block" : "none" }}>
          <LanguageSwitcher />
        </Box>
        {user?.user_type != "admin" && <AIButtonChatBot />}

        <Box
          sx={{
            marginLeft: "auto",
            gap: 2,
            alignItems: "center",
            display: { xs: "none", md: "flex" },
          }}
        >
          <Avatar sx={{ width: 48, height: 48 }} src={user?.name || undefined}>
            {getInitials(user)}
          </Avatar>
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Typography fontWeight={500} fontSize={16}>
              {isLoading ? "Loading..." : `${getDisplayName(user)}`}
            </Typography>
            <Typography variant="body1" fontSize={14}>
              {t(getRoleLabel(user))}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Stack>
  );
}
