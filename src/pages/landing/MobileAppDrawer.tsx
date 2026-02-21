import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { Box, Drawer, IconButton, Tab, Tabs, Typography } from "@mui/material";
import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { useMatch, useNavigate } from "react-router-dom";
import LogoILearn from "@/assets/icons/logo_iLearn.svg";
import Button from "@/components/new/Button";
import { type NavbarItemConfig, navItems } from "./config";

export const DRAWER_WIDTH_OPEN = 312;

interface MobileAppDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

function a11yProps(index: number) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

export default function MobileAppDrawer({
  isOpen,
  onClose,
}: MobileAppDrawerProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const activeItem = navItems.findIndex(
    (item) => item.path && location.pathname.startsWith(item.path),
  );

  return (
    <Drawer
      sx={{
        zIndex: (theme) => theme.zIndex.drawer,
      }}
      transitionDuration={250}
      slotProps={{
        paper: {
          sx: (theme) => ({
            py: 2,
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
      open={isOpen}
      onClose={onClose}
    >
      <IconButton
        sx={{
          position: "absolute",
          top: "20px",
          right: "20px",
          width: 20,
          height: 20,
        }}
        onClick={onClose}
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
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
        <Tabs
          orientation="vertical"
          variant="scrollable"
          aria-label="sidebar list"
          value={activeItem === -1 ? 0 : activeItem}
          sx={{
            mt: 4,
            "& .MuiTabs-indicator": {
              display: "none",
              borderRadius: 2,
              width: 4,
              left: 0,
            },
          }}
        >
          {navItems.map((item, index) => {
            return (
              <Fragment key={`${item.label}_${index}`}>
                <SidebarListItem
                  item={item}
                  index={index}
                  key={index}
                  onTabClick={(path) => {
                    if (path) {
                      //   navigate(path);
                    }
                  }}
                />
              </Fragment>
            );
          })}
        </Tabs>
        {/* <Sidebar /> */}
      </Box>

      <Box
        sx={{
          px: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <Button
          label={t("landing:button.free_trial")}
          variant="contained"
          sx={{ height: 48, bgcolor: "#A168BE", whiteSpace: "nowrap" }}
          fullWidth
          onClick={() => navigate("/register")}
        />
        <Button
          label={t("landing:button.sign_in")}
          variant="contained"
          sx={{ height: 48, whiteSpace: "nowrap" }}
          fullWidth
          onClick={() => navigate("/login")}
        />
      </Box>
    </Drawer>
  );
}

function SidebarListItem({
  item,
  index,
  onTabClick,
}: {
  item: NavbarItemConfig;
  index: number;
  onTabClick: (path?: string) => void;
}) {
  const { t } = useTranslation();

  const pathMatch = useMatch({ path: item.path || "", end: item.path === "/" });
  const selected = item.path !== undefined && pathMatch !== null;

  return (
    <Box sx={{ px: 2, position: "relative" }}>
      <Box
        sx={{
          width: "4px",
          height: "44px",
          bgcolor: selected ? "#287C74" : "transparent",
          borderRadius: "0 8px 8px 0",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      />

      <Tab
        key={index}
        iconPosition="start"
        onClick={() => {
          onTabClick?.(item.path);
        }}
        label={
          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            {item.Icon && <item.Icon />}

            <Box
              sx={{
                flex: 1,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography
                fontWeight={500}
                fontSize={16}
                sx={{
                  textTransform: "capitalize",
                  textWrap: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: 150,
                }}
              >
                {t(`landing:${item.label}`)}
              </Typography>
            </Box>
          </Box>
        }
        sx={{
          borderRadius: 8,
          minHeight: 44,
          mb: "0.4em",
          width: "100%",
          opacity: 1,

          // Sidebar active Styling
          ...(selected && {
            bgcolor: "#287C74",
            color: "#FFFFFF",

            "& svg path": {
              stroke: "#fff",
            },
          }),
        }}
        {...a11yProps(index)}
      />
    </Box>
  );
}
