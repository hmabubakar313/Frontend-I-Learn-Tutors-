import { Box, LinearProgress, Typography } from "@mui/material";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

type StrengthLabel = "Weak" | "Medium" | "Strong";

const defaultRequirements = [
  { name: "minLen8", test: (v: string) => v.length >= 8 },
  { name: "lower", test: (v: string) => /[a-z]/.test(v) },
  { name: "upper", test: (v: string) => /[A-Z]/.test(v) },
  { name: "number", test: (v: string) => /\d/.test(v) },
  { name: "special", test: (v: string) => /[!@#$%^&*]/.test(v) },
];

function getStrengthLabel(score: number): StrengthLabel {
  if (score >= 80) return "Strong";
  if (score >= 45) return "Medium";
  return "Weak";
}

function getStrengthColor(label: StrengthLabel) {
  // Uses theme palette keys (universal across themes)
  if (label === "Strong") return { bar: "success.main", text: "success.main" };
  if (label === "Medium") return { bar: "warning.main", text: "warning.main" };
  return { bar: "error.main", text: "error.main" };
}

export default function PasswordStrength({
  password,
  requirements = defaultRequirements,
}: {
  password: string;
  requirements?: typeof defaultRequirements;
}) {
  const { t } = useTranslation();

  const fulfilledCount = useMemo(() => {
    return requirements.reduce((acc, r) => acc + (r.test(password) ? 1 : 0), 0);
  }, [requirements, password]);

  const score = useMemo(() => {
    if (requirements.length === 0) return 0;
    return Math.round((fulfilledCount / requirements.length) * 100);
  }, [fulfilledCount, requirements.length]);

  const label = useMemo(() => getStrengthLabel(score), [score]);
  const colors = useMemo(() => getStrengthColor(label), [label]);

  return (
    <Box sx={{ mt: 1 }}>
      <LinearProgress
        variant="determinate"
        value={score}
        sx={{
          height: 4,
          borderRadius: 0,
          bgcolor: "#E0E0E0",
          "& .MuiLinearProgress-bar": {
            bgcolor: colors.bar,
            borderRadius: 0,
          },
        }}
      />
      <Typography
        variant="body2"
        sx={{
          fontWeight: 400,
          color: colors.text,
          textAlign: "right",
          mt: "8px",
        }}
      >
        {t(`form.password_strength.${label.toLowerCase()}`)}
      </Typography>
    </Box>
  );
}
