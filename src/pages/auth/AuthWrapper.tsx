import { Box, Container, type ContainerProps } from "@mui/material";
import type { PropsWithChildren } from "react";
import LogoILearn from "@/assets/icons/logo_iLearn.svg";

export default function AuthWrapper({
  children,
  ...props
}: PropsWithChildren<ContainerProps>) {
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
      }}
    >
      <Box
        component="img"
        sx={{
          width: 68,
          position: "absolute",
          top: 30,
          left: 30,
          zIndex: 9999,
          display: { xs: "none", md: "block" },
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
          minHeight: 810,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </Container>
    </Box>
  );
}
