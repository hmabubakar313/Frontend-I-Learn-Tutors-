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
      }}
    >
      <AppBar title={title} />

      <Box
        sx={{
          px: 4,
          height: "100%",
          width: "100%",
          overflow: "auto",
          flex: 1,
        }}
      >
        {Array.from({ length: 30 }).map((_, index) => (
          <p key={index}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
            debitis ea itaque ab nesciunt voluptatem? Error, consectetur eaque
            reprehenderit natus amet nesciunt. Pariatur ipsa ab quos architecto
            accusamus, optio repellat!
          </p>
        ))}

        {children}
      </Box>
    </Box>
  );
}
