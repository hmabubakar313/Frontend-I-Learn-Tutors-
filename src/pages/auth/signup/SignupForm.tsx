import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import Button from "@/components/new/Button";
import useSnackbar from "@/hooks/useSnackbar";
import AuthWrapper from "../AuthWrapper";
import AccountSetup from "./AccountSetup";
import ProgressBar from "./ProgressBar";
import StudentProfile from "./StudentProfile";
import StudentVerification from "./StudentVerification";
import { signupSchema } from "./schema";
import Welcome from "./Welcome";

export default function SignupForm() {
  const signupForm = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      dob: "",
      stage: {
        value: "",
        label: "",
      },
      schoolName: "",
      accessibilityNeed: null,
      learningPreferences: null,
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onChange",
  });
  const { showSnackbar } = useSnackbar();
  const { t, i18n } = useTranslation(["common", "auth"]);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const theme = useTheme();

  const steps = {
    1: <Welcome signupForm={signupForm} />,
    2: <StudentProfile signupForm={signupForm} />,
    3: <StudentVerification />,
    4: <AccountSetup signupForm={signupForm} />,
  };

  function handleNext() {
    if (step == 1) {
      // Validate only user_type field for step 1
      signupForm.trigger("user_type").then((isValid) => {
        if (isValid) {
          setStep(2);
        } else {
          showSnackbar({
            message: t("form.required_role"),
            AlertProps: { severity: "error" },
          });
        }
      });
    } else if (step == 2) {
      // Validate name, dob, stage, and schoolName
      signupForm
        .trigger([
          "name",
          "dob",
          "stage",
          "schoolName",
          "accessibilityNeed",
          "learningPreferences",
        ])
        .then((isValid) => {
          if (isValid) {
            console.log(signupForm.getValues());
            setStep(3);
          }
        });
    } else if (step == 3) {
      setStep(4);
    } else {
      // Validate step 3 fields and submit
      signupForm.trigger().then((isValid) => {
        if (isValid) {
          // Handle form submission
          signupForm.handleSubmit((data) => {
            console.log(data);
            // Submit to API
          })();
        }
      });
    }
  }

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
              onClick={() =>
                setStep((prev) => Math.max(prev - 1, 1) as 1 | 2 | 3 | 4)
              }
            >
              <ArrowBackIosNewRoundedIcon
                sx={{
                  color: "#fff",
                  width: 24,
                  height: 24,
                  rotate: i18n.language === "ar" ? "180deg" : "0deg",
                }}
              />
            </IconButton>
          ) : (
            <Box sx={{ width: 40, height: 40 }} />
          )}

          <Typography fontWeight={600} variant="h5" fontSize={24}>
            {t("auth:register.title")}
          </Typography>
          <LanguageSwitcher />
        </Box>
        <ProgressBar step={step} />

        {steps[step]}
      </Box>

      <Box sx={{ textAlign: "center", mt: 4 }}>
        {step == 4 && (
          <Typography
            sx={{ color: "#FF9F01" }}
            fontSize={16}
            fontWeight={600}
            mb={1}
          >
            Start your 3-day free trial. No payment require
          </Typography>
        )}
        <Button
          label={t("auth:register.button.next")}
          variant="contained"
          sx={{ maxWidth: 300 }}
          fullWidth
          onClick={handleNext}
        />
      </Box>
    </AuthWrapper>
  );
}
