import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { Avatar, Box, IconButton, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";
import useIsDesktopScreen from "@/hooks/useIsDesktopScreen";
import AIButtonChatBot from "./AIButtonChatBot";
import { useDrawer } from "./DrawerContext";

interface AppBarProps {
  title: ReactNode;
  TopLeftComponent?: ReactNode;
}

export default function AppBar({ title }: AppBarProps) {
  const { isDrawerOpen, openDrawer, closeDrawer } = useDrawer();
  const isDesktopScreen = useIsDesktopScreen();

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
        m: 2,
        px: 4,
        py: 2,
        borderRadius: 20,
        bgcolor: "#fff",
        borderBottom: "1px solid #ffffff",
      }}
    >
      {!isDesktopScreen && (
        <IconButton onClick={handleToggle}>
          <MenuRoundedIcon />
        </IconButton>
      )}

      <Typography variant="h4" fontWeight={700}>
        {title}
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <AIButtonChatBot />
        <Box
          sx={{
            marginLeft: "auto",
            display: "flex",
            gap: 2,
            alignItems: "center",
          }}
        >
          <Avatar sx={{ width: 48, height: 48 }}>JA</Avatar>
          <Box>
            <Typography fontWeight={500} fontSize={16}>
              Hello John
            </Typography>
            <Typography variant="body1">Tutor</Typography>
          </Box>
        </Box>
      </Box>
    </Stack>
  );
}
