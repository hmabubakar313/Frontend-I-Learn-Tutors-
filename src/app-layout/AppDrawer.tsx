import { Box, Drawer, Typography } from "@mui/material";
import LogoILearn from "@/assets/icons/logo_iLearn.svg";
import useIsDesktopScreen from "@/hooks/useIsDesktopScreen";
import { useDrawer } from "./DrawerContext";
// import Sidebar from "./Sidebar";

export const DRAWER_WIDTH_OPEN = 260;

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
            borderTopRightRadius: "30px",
            borderBottomRightRadius: "30px",

            [theme.breakpoints.up("md")]: {
              width: DRAWER_WIDTH_OPEN,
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
        <Box
          sx={{
            width: "100%",
            textAlign: "center",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            py: "20px",
            borderBottom: "2px solid #E5E5EF",
          }}
        >
          <Box
            component="img"
            sx={{
              width: 70,
              mb: 2,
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
      <Box>Logout aayeha</Box>
    </Drawer>
  );
}
