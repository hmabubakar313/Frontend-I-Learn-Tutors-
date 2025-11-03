import { Box } from "@mui/material";
import type { PropsWithChildren } from "react";
import AppDrawer, { DRAWER_WIDTH_OPEN } from "./AppDrawer";
import { DrawerProvider } from "./DrawerContext";

export default function AppLayout(props: PropsWithChildren) {
  return (
    <DrawerProvider>
      <AppLayoutUI>{props.children}</AppLayoutUI>
    </DrawerProvider>
  );
}

const AppLayoutUI = ({ children }: PropsWithChildren) => {
  return (
    <Box
      sx={(theme) => ({
        height: "100%",
        display: "flex",

        [theme.breakpoints.down("md")]: {
          flexDirection: "column",
        },
      })}
    >
      <Box
        component="nav"
        sx={(theme) => ({
          [theme.breakpoints.up("md")]: {
            width: DRAWER_WIDTH_OPEN,
            transition: theme.transitions.create("width", {
              easing: theme.transitions.easing.sharp,
              duration: 250,
            }),
          },

          [theme.breakpoints.down("md")]: {
            display: "none",
          },
        })}
      >
        <AppDrawer />
      </Box>
      <Box
        sx={(theme) => ({
          flex: 1,
          overflow: "hidden",
          [theme.breakpoints.up("md")]: {
            position: "relative",
          },
          bgcolor: "#fafafa",

          [theme.breakpoints.down("md")]: {
            mt: 0,
          },
        })}
      >
        {children}
      </Box>
    </Box>
  );
};
