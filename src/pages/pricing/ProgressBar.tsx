import {
  Box,
  LinearProgress,
  linearProgressClasses,
  styled,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const BorderLinearProgress = styled(LinearProgress)(() => ({
  height: 15,
  borderRadius: 40,
  borderColor: "#ccc",
  borderWidth: 1,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: "#fff",
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 40,
    backgroundColor: "#287C74",
  },
}));

export default function ProgressBar({ step }: { step: number }) {
  const { i18n } = useTranslation();

  const steps = 2;
  return (
    <Box sx={{ mt: 4 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: "15px",
          gap: { xs: 0.5, sm: 1 },
        }}
      ></Box>
      <BorderLinearProgress
        variant="determinate"
        value={(step / steps) * 100}
        sx={{
          transform: i18n.language == "ar" ? "scaleX(-1)" : "none",
        }}
      />
    </Box>
  );
}
