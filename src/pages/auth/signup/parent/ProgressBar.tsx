import {
  Box,
  LinearProgress,
  linearProgressClasses,
  styled,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";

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
  const { t, i18n } = useTranslation();
  const isMobileScreen = useIsMobileScreen();

  const steps = [
    "step_1.label",
    "step_2.label",
    "step_3.label",
    "step_4.label",
  ];

  function calculateProgressValue(step: number, totalSteps: number) {
    if (step == 1) return 12;
    if (step == 2) return 37;
    if (step == 3) return 72;

    return (step / totalSteps) * 100;
  }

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
      >
        {steps.map((label, index) => (
          <Typography
            key={label}
            fontWeight={600}
            fontSize={{ xs: 12, sm: 12, md: 14 }}
            color={index + 1 == step ? "#287C74" : "#131313"}
            sx={{
              whiteSpace: { xs: "nowrap", sm: "normal" },
              overflow: { xs: "hidden", sm: "visible" },
              textOverflow: { xs: "ellipsis", sm: "clip" },
            }}
          >
            {index + 1}
            {!isMobileScreen && `. ${t(`parent-signup:${label}`)}`}
            {isMobileScreen && index + 1 == step
              ? `. ${t(`parent-signup:${label}`)}`
              : ""}
          </Typography>
        ))}
      </Box>
      <BorderLinearProgress
        variant="determinate"
        value={calculateProgressValue(step, steps.length)}
        sx={{
          transform: i18n.language == "ar" ? "scaleX(-1)" : "none",
        }}
      />
    </Box>
  );
}
