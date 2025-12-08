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
          p: "20px",
          minHeight: 800,
          display: "flex",
          flexDirection: "column",
        }}
        maxWidth="lg"
      >
        {children}
      </Container>
    </Box>
  );
}
