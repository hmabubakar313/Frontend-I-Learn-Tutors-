import { Box, Container, type ContainerProps } from "@mui/material";
import type { PropsWithChildren } from "react";
import LogoILearn from "@/assets/icons/logo_iLearn.svg";
import useIsDesktopScreen from "@/hooks/useIsDesktopScreen";

export default function AuthWrapper({
  children,
  ...props
}: PropsWithChildren<ContainerProps>) {
  const isDesktopScreen = useIsDesktopScreen();

  return (
    <Box
      sx={{
        bgcolor: "#F5F5F5",
        minHeight: "100dvh",
        height: "auto",
        position: "relative",
        p: 4,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <Box
        component="img"
        sx={{
          width: isDesktopScreen ? 68 : 44,
          ...(isDesktopScreen && {
            position: "absolute",
            top: "30px",
            left: "30px",
          }),
          mb: isDesktopScreen ? 0 : "20px",
          zIndex: 9999,
        }}
        src={LogoILearn}
        alt="I Learn Tutors"
        title="I Learn Tutors"
      />
      <Container
        {...props}
        sx={{
          ...props.sx,
          bgcolor: "#fff",
          minWidth: 320,
          borderRadius: "20px",
          maxWidth: "810px !important",
          p: "20px !important",
          minHeight: isDesktopScreen ? 810 : 750,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </Container>
    </Box>
  );
}
