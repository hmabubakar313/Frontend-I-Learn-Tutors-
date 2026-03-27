import { Box } from "@mui/material";
import IlearnIcon from "@/assets/icons/logo_iLearn.svg";

export default function PageLoading() {
  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        gap: 2,
      }}
    >
      <Box
        component="img"
        src={IlearnIcon}
        alt="iLearn Logo"
        sx={{
          width: 100,
          height: 100,
          animation: "pulse-scale 3s ease-in-out infinite",
          "@keyframes pulse-scale": {
            "0%": { transform: "scale(1)" },
            "50%": { transform: "scale(1.5)" },
            "100%": { transform: "scale(1)" },
          },
        }}
      />
    </Box>
  );
}
