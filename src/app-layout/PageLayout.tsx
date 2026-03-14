import { Box } from "@mui/material";
import type { PropsWithChildren, ReactNode } from "react";
import AppBar from "./AppBar";

interface PageLayoutProps extends PropsWithChildren {
  title: ReactNode;
  TopLeftComponent?: ReactNode;
  showHeading?: boolean;
}

export default function PageLayout({ title, children }: PageLayoutProps) {
  return (
    <Box
      sx={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        pb: { xs: 2, md: 4 },
      }}
    >
      <AppBar title={title} />

      <Box
        sx={{
          px: { xs: "20px", md: "30px" },
          height: "100%",
          width: "100%",
          overflow: "auto",
          flex: 1,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
