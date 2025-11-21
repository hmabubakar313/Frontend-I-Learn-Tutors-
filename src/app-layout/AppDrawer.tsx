import { Box, Button, Drawer } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import LogoILearn from "@/assets/icons/logo_iLearn.svg";
import LogoutIcon from "@/assets/icons/sidebar/logout.svg?react";
import { useAuth } from "@/contexts/AuthContext";
import useIsDesktopScreen from "@/hooks/useIsDesktopScreen";
import { useDrawer } from "./DrawerContext";
import Sidebar from "./Sidebar";

export const DRAWER_WIDTH_OPEN = 260;

export default function AppDrawer() {
  const isDesktopScreen = useIsDesktopScreen();
  const { isDrawerOpen, closeDrawer } = useDrawer();
  const { logout } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirm = window.confirm("Are you sure?");

    if (confirm) {
      logout();
      navigate("/");
    }
  };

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
            py: 2,
            borderTopRightRadius: "30px",
            borderBottomRightRadius: "30px",
            border: "none",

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
            mx: 2,
          }}
        >
          <Box
            component="img"
            sx={{
              width: 68,
              // mb: 2,
            }}
            src={LogoILearn}
            alt="I Learn Tutors"
            title="I Learn Tutors"
          />
        </Box>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
        <Sidebar />
      </Box>

      <Box sx={{ p: 2 }}>
        <Button
          disableRipple
          color="error"
          sx={{ textTransform: "capitalize", gap: "10px", fontSize: 16 }}
          onClick={handleLogout}
        >
          <LogoutIcon />
          {t("layout.logout.label")}
        </Button>
      </Box>
    </Drawer>
  );
}
