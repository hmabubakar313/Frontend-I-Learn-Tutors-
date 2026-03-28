import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import {
  Avatar,
  Box,
  Button,
  IconButton,
  SwipeableDrawer,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import LogoILearn from "@/assets/icons/logo_iLearn.svg";
import LogoutIcon from "@/assets/icons/sidebar/logout.svg?react";
import { useConfirm } from "@/components/new/ConfirmationDialogue/useConfirm";
import { useAuth } from "@/contexts/AuthContext";
import useIsDesktopScreen from "@/hooks/useIsDesktopScreen";
import { useDrawer } from "./DrawerContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import Sidebar from "./Sidebar";
import { getDisplayName, getInitials, getRoleLabel } from "./utils";

export const DRAWER_WIDTH_OPEN = 260;

export default function AppDrawer() {
  const isDesktopScreen = useIsDesktopScreen();
  const { isDrawerOpen, closeDrawer, openDrawer } = useDrawer();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isLoading, user, logout } = useAuth();

  const { confirm } = useConfirm();

  async function handleLogout() {
    const isConfirmed = await confirm({
      title: t("confirm-modal.logout.label"),
      body: t("confirm-modal.logout.body"),
      confirmLabel: t("confirm-modal.label.logout"),
      confirmButtonProps: {
        sx: { bgcolor: "error.main", "&:hover": { bgcolor: "error.dark" } },
      },
    });

    if (isConfirmed) {
      logout();
      navigate("/login");
    }
  }

  return (
    <SwipeableDrawer
      sx={{
        zIndex: (theme) => theme.zIndex.drawer,
      }}
      variant={isDesktopScreen ? "permanent" : "temporary"}
      transitionDuration={250}
      slotProps={{
        paper: {
          sx: (theme) => ({
            py: 2,
            borderTopRightRadius: isDesktopScreen ? "30px" : 0,
            borderBottomRightRadius: isDesktopScreen ? "30px" : 0,
            border: "none",
            position: "relative",
            height: "100dvh",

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
      onOpen={openDrawer}
      onClose={closeDrawer}
    >
      <IconButton
        sx={{
          position: "absolute",
          top: "20px",
          right: "20px",
          width: 20,
          height: 20,
          display: { xs: "block", md: "none" },
        }}
        onClick={closeDrawer}
      >
        <CloseRoundedIcon sx={{ color: "#DC060A" }} />
      </IconButton>
      <Box
        sx={{
          mx: 2,
          borderBottom: "2px solid #E5E5EF",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          py: "20px",
        }}
      >
        <Box
          component="img"
          sx={{
            width: 68,
          }}
          src={LogoILearn}
          alt="I Learn Tutors"
          title="I Learn Tutors"
        />
        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            flexDirection: "column",
            justifyContent: "center",
            gap: "1px",
            alignItems: "center",
            mt: "20px",
          }}
        >
          <Avatar
            sx={{ width: 48, height: 48, border: "2px solid #287C74" }}
            src={user?.name || undefined}
          >
            {getInitials(user)}
          </Avatar>
          <Typography fontWeight={500} fontSize={18} sx={{ mt: "10px" }}>
            {isLoading ? "Loading..." : `${getDisplayName(user)}`}
          </Typography>
          <Typography variant="body1" fontSize={14} sx={{ color: "#4C4C4C" }}>
            {t(getRoleLabel(user))}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
        <Sidebar />
      </Box>

      <Box
        sx={{
          px: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Button
          disableRipple
          color="error"
          sx={{ textTransform: "capitalize", gap: "10px", fontSize: 16 }}
          onClick={handleLogout}
        >
          <LogoutIcon />
          {t("layout.logout.label")}
        </Button>
        <Box sx={{ display: isDesktopScreen ? "none" : "block" }}>
          <LanguageSwitcher />
        </Box>
      </Box>
    </SwipeableDrawer>
  );
}
