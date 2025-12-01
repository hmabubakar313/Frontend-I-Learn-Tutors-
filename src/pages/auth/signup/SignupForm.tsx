import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { useState } from "react";
import Button from "@/components/new/Button";
import AuthWrapper from "../AuthWrapper";
import ProgressBar from "./ProgressBar";
import StudentProfile from "./StudentProfile";
import Welcome from "./Welcome";

export default function SignupForm() {
  const [step, setStep] = useState<1 | 2>(1);

  const theme = useTheme();

  const steps = {
    1: <Welcome />,
    2: <StudentProfile />,
  };

  return (
    <AuthWrapper sx={{ justifyContent: "space-between" }}>
      <Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {step != 1 ? (
            <IconButton
              sx={{
                width: 40,
                height: 40,
                bgcolor: theme.palette.button.secondary,
                "&:hover": {
                  bgcolor: theme.palette.button.secondary,
                  opacity: 0.9,
                },
              }}
              onClick={() => setStep((prev) => Math.max(prev - 1, 1))}
            >
              <ArrowBackIosNewRoundedIcon
                sx={{ color: "#fff", width: 24, height: 24 }}
              />
            </IconButton>
          ) : (
            <Box sx={{ width: 40, height: 40 }} />
          )}

          <Typography fontWeight={600} variant="h5" fontSize={24}>
            Sign Up
          </Typography>
          <Box />
        </Box>
        <ProgressBar step={step} />

        {steps[step]}
      </Box>

      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button
          label="Next"
          variant="contained"
          sx={{ maxWidth: 300 }}
          fullWidth
          onClick={() => setStep(2)}
        />
      </Box>
    </AuthWrapper>
  );
}
