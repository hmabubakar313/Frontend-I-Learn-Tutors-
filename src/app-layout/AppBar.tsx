import { useUser } from "@clerk/clerk-react";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { Avatar, Box, IconButton, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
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
  const { user, isLoaded } = useUser();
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
        m: "30px",
        px: 4,
        py: 2,
        borderRadius: 20,
        height: 80,
        bgcolor: "#fff",
        borderBottom: "1px solid #ffffff",
      }}
    >
      {!isDesktopScreen && (
        <IconButton onClick={handleToggle}>
          <MenuRoundedIcon />
        </IconButton>
      )}

      <Typography variant="h4" fontSize={28} fontWeight={600}>
        {title}
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <LanguageSwitcher />
        {user?.publicMetadata.role != "admin" && <AIButtonChatBot />}

        <Box
          sx={{
            marginLeft: "auto",
            display: "flex",
            gap: 2,
            alignItems: "center",
          }}
        >
          <Avatar sx={{ width: 48, height: 48 }} src={user?.imageUrl}>
            {getInitials(user)}
          </Avatar>
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Typography fontWeight={500} fontSize={16}>
              {isLoaded ? `${getDisplayName(user)}` : "Hello"}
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
