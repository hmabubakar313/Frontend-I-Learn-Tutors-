import { useUser } from "@clerk/clerk-react";
import { ExpandMoreRounded } from "@mui/icons-material";
import { Box, Button, Collapse, Tab, Tabs, Typography } from "@mui/material";
import { Fragment, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useMatch, useNavigate } from "react-router-dom";
import {
  getSidebarListConfig,
  type SidebarItemConfig,
} from "./SidebarListConfig";

export default function Sidebar() {
  const { user, isLoaded } = useUser();

  const navigate = useNavigate();
  const location = useLocation();

  const sidebarList = useMemo(() => {
    return getSidebarListConfig(user);
  }, [user]);

  // if (!isLoaded) {
  //   return <h1> Loading...</h1>;
  // }

  // if (!user) return;

  const activeItem = sidebarList.findIndex(
    (item) => item.path && location.pathname.startsWith(item.path),
  );

  return (
    <Tabs
      orientation="vertical"
      variant="scrollable"
      aria-label="sidebar list"
      value={activeItem == -1 ? 0 : activeItem}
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
      {sidebarList.map((item, index) => {
        return (
          <Fragment key={`${item.label}_${index}`}>
            <SidebarListItem
              item={item}
              index={index}
              key={index}
              onTabClick={(path) => {
                if (path) {
                  navigate(path);
                }
              }}
            />
          </Fragment>
        );
      })}
    </Tabs>
  );
}

function a11yProps(index: number) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

function SidebarListItem({
  item,
  index,
  onTabClick,
}: {
  isChildren?: boolean;
  item: SidebarItemConfig;
  index: number;
  onTabClick: (path?: string) => void;
}) {
  const { t } = useTranslation();

  const [isCollapsed, setIsCollapsed] = useState(true);
  const pathMatch = useMatch({ path: item.path || "", end: item.path === "/" });
  const selected = item.path !== undefined && pathMatch !== null;

  return (
    <Box sx={{ px: 2, position: "relative" }}>
      <Box
        sx={{
          width: "4px",
          height: "44px",
          bgcolor: selected && !item.children ? "#287C74" : "transparent",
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
          if (item.children?.length) {
            // onTabClick();
            setIsCollapsed(!isCollapsed);
          } else if (item.path) {
            onTabClick?.(item.path);
          }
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
                {t(item.label)}
              </Typography>
              {item.children && (
                <ExpandMoreRounded
                  fontSize="medium"
                  sx={{
                    transform: isCollapsed ? "rotate(0deg)" : "rotate(180deg)",
                    transition: "all 0.3s",
                    color: "#287C74",
                  }}
                />
              )}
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
      {item.children && (
        <Collapse
          in={!isCollapsed}
          timeout="auto"
          unmountOnExit
          sx={{ px: "16px" }}
        >
          <Box
            sx={{
              width: "100%",
              position: "relative",
              "&::before": {
                content: '""',
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: "1.5px",
                background:
                  "linear-gradient(to bottom, rgba(40, 124, 116, 0.1) 0%, rgba(40, 124, 116, 0.6) 50%, rgba(40, 124, 116, 0.1) 100%)",
                borderRadius: "2px",
                height: "90%",
              },
            }}
          >
            {item.children.map((childItem) => (
              <Box
                key={`${item.label}_${childItem.label}`}
                sx={{
                  pl: "7px",
                }}
              >
                <SidebarChildrenItem
                  item={childItem}
                  onTabClick={() => {
                    onTabClick(childItem.path);
                  }}
                />
              </Box>
            ))}
          </Box>
        </Collapse>
      )}
    </Box>
  );
}

function SidebarChildrenItem({
  item,
  onTabClick,
}: {
  item: SidebarItemConfig;
  onTabClick?: () => void;
}) {
  const { t } = useTranslation();

  const pathMatch = useMatch({ path: item.path || "", end: item.path === "/" });
  const selected = item.path !== undefined && pathMatch !== null;

  return (
    <Button
      sx={{
        borderRadius: 8,
        minHeight: 37,
        mb: "0.4em",
        width: "100%",
        opacity: 1,
        textTransform: "none",
        justifyContent: "flex-start",
        height: "37px",
        px: "10px",
        fontSize: 14,
        fontWeight: 400,

        // Sidebar active Styling
        ...(selected && {
          bgcolor: "#287C74",
          color: "#FFFFFF",

          "& svg path": {
            stroke: "#fff",
          },
        }),
      }}
      onClick={onTabClick}
    >
      {t(item.label)}
    </Button>
  );
}
