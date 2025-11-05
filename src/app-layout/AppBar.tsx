import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { Avatar, Box, IconButton, Stack, Typography } from "@mui/material";
import { useUser } from "@clerk/clerk-react";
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
  const { user, isLoaded } = useUser();

  const displayName =
    user?.fullName || user?.firstName || user?.primaryEmailAddress || "User";
  const initials = (() => {
    const name = user?.fullName || user?.firstName || user?.lastName || "";
    if (!name) return "U";
    const parts = name.split(" ").filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  })();
  const roleLabel = (() => {
    try {
      const pm = user?.publicMetadata;
      if (!pm) return "Member";
      if (typeof pm === "string") return pm;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const anyPm = pm as any;
      return anyPm.role ? String(anyPm.role) : String(pm || "Member");
    } catch (e) {
      return "Member";
    }
  })();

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
          <Avatar sx={{ width: 48, height: 48 }} src={user?.imageUrl}>
            {initials}
          </Avatar>
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Typography fontWeight={500} fontSize={16}>
              {isLoaded ? `${displayName}` : "Hello"}
            </Typography>
            <Typography variant="body1">{roleLabel}</Typography>
          </Box>
        </Box>
      </Box>
    </Stack>
  );
}
