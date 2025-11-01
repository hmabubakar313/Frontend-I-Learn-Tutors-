import { Box, Drawer, Typography } from "@mui/material";
import LogoILearn from "@/assets/icons/logo_iLearn.svg?react";
import useIsDesktopScreen from "@/hooks/useIsDesktopScreen";
import { useDrawer } from "./DrawerContext";
// import Sidebar from "./Sidebar";

export const DRAWER_WIDTH_OPEN = 300;
export const DRAWER_WIDTH_CLOSE = 120;

export default function AppDrawer() {
  const isDesktopScreen = useIsDesktopScreen();
  const { isDrawerOpen, closeDrawer } = useDrawer();

  return (
    <Drawer
      sx={{
        zIndex: (theme) => theme.zIndex.drawer,
      }}
      variant={isDesktopScreen ? "permanent" : "temporary"}
      transitionDuration={250}
      slotProps={{
        paper: {
          sx: (theme) => ({
            px: 2,
            py: 1,

            [theme.breakpoints.up("md")]: {
              width: isDrawerOpen ? DRAWER_WIDTH_OPEN : DRAWER_WIDTH_CLOSE,
              transition: theme.transitions.create("width", {
                easing: theme.transitions.easing.sharp,
                duration: 250,
              }),
            },

            [theme.breakpoints.down("md")]: {
              width: 280,
            },
          }),
        },
      }}
      open={isDrawerOpen}
      onClose={closeDrawer}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "start",
        }}
      >
        <Box>
          <Box
            component="img"
            sx={{
              width: 160,
              height: "80px",
              mb: 2,
              objectFit: "cover",
            }}
            src={LogoILearn}
            alt="I Learn Tutors"
            title="I Learn Tutors"
          />
        </Box>
      </Box>

      <Typography
        variant="body2"
        sx={{
          mt: 2,
          fontWeight: 600,
          fontSize: "16px",
          lineHeight: "22px",
          color: "#21282CB2",
        }}
      >
        Navigation
      </Typography>

      <Box sx={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
        Sidebar aaye ha
        {/* <Sidebar /> */}
      </Box>
    </Drawer>
  );
}
