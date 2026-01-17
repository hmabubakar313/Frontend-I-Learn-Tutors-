import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, IconButton, Slide, Typography, useTheme } from "@mui/material";
import { useMemo, useState } from "react";
import { type FieldPath, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import type { z } from "zod";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import Button from "@/components/new/Button";
import { isRTL } from "@/utils/new";
import AuthWrapper from "../../AuthWrapper";
import { getSlideDirection } from "../config";
import VerifyOTP from "../VerifyOTP";
import AccountSetup from "./AccountSetup";
import Availability from "./Availability";
import { defaultValues, stepFields } from "./config";
import Profile from "./Profile";
import ProgressBar from "./ProgressBar";
import { tutorSignupSchema } from "./schema";
import TeachingAndProfile from "./TeachingAndProfile";
import Verification from "./Verification";

type TutorSignupFormValues = z.infer<typeof tutorSignupSchema>;

export default function TutorForm() {
  const signupForm = useForm<TutorSignupFormValues>({
    resolver: zodResolver(tutorSignupSchema),
    defaultValues: defaultValues,
    mode: "onChange",
  });

  const { t, i18n } = useTranslation(["common", "tutor-signup"]);
  const navigate = useNavigate();
  const theme = useTheme();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false);

  const watchedStepValues = useWatch({
    control: signupForm.control,
    name: stepFields[step],
  });

  const steps = {
    4: <Profile signupForm={signupForm} />,
    2: <TeachingAndProfile signupForm={signupForm} />,
    3: <Verification signupForm={signupForm} />,
    1: <Availability signupForm={signupForm} setCurrentStep={setStep} />,
    5: <AccountSetup signupForm={signupForm} />,
  };

  const isCurrentStepValid = useMemo(() => {
    const fields = stepFields[step];

    return fields.every((field, index) => {
      const hasError = Boolean(
        signupForm.getFieldState(field as FieldPath<TutorSignupFormValues>)
          .error,
      );
      const value = watchedStepValues?.[index];

      const hasValue = Array.isArray(value)
        ? value.length > 0
        : value && typeof value === "object"
          ? Object.keys(value).length > 0
          : Boolean(value);

      return !hasError && hasValue;
    });
  }, [step, watchedStepValues, signupForm, signupForm.formState.errors]);

  function validateCurrentStep() {
    return signupForm.trigger(stepFields[step]);
  }

  function handleNext() {
    if (step == 1 && !signupForm.getValues("isOtpVerified")) {
      setIsOtpDialogOpen(true);
      return;
    }

    if (step == 5) {
      signupForm.handleSubmit(
        (data) => {
          console.log("data", data);
          alert("Form completed ready to be submitted!");
          // submit to API here
        },
        () => {
          // invalid submit
        },
      )();
      return;
    }

    validateCurrentStep().then((isValid) => {
      if (!isValid) {
        return;
      }

      setDirection("left");
      setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4 | 5);
    });
  }

  return (
    <>
      <AuthWrapper sx={{ overflow: "hidden" }}>
        <Box
          flex={1}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "30px",
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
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
                onClick={() => {
                  if (step == 1) {
                    return navigate("..");
                  }

                  setDirection("right");
                  setStep((prev) => Math.max(prev - 1, 1) as 1 | 2 | 3 | 4 | 5);
                }}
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

              <Typography fontWeight={600} variant="h5" fontSize={24}>
                {t("auth:register.title")}
              </Typography>
              <LanguageSwitcher />
            </Box>
            <ProgressBar step={step} />
          </Box>

          <Slide
            key={step}
            direction={getSlideDirection(isRTL(i18n.language), direction)}
            timeout={350}
            in={true}
            mountOnEnter
            unmountOnExit
            style={{ display: "flex" }}
          >
            <Box
              sx={{
                flex: 1,
              }}
            >
              {steps[step]}
            </Box>
          </Slide>
        </Box>

        {step != 4 && (
          <Box sx={{ textAlign: "center", mt: 4 }}>
            <Button
              label={t(`tutor-signup:button.${step == 5 ? "submit" : "next"}`)}
              variant="contained"
              sx={{ height: "45px", maxWidth: 390 }}
              fullWidth
              onClick={handleNext}
              disabled={!isCurrentStepValid}
            />
          </Box>
        )}
      </AuthWrapper>

      <VerifyOTP
        isOpen={isOtpDialogOpen}
        phoneNumber={signupForm.getValues("phoneData.dirtyPhoneNumber")}
        onClose={() => {
          setIsOtpDialogOpen(false);
        }}
        onSuccess={() => {
          signupForm.setValue("isOtpVerified", true);
          setIsOtpDialogOpen(false);
          setDirection("left");
          setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4 | 5);
        }}
      />
    </>
  );
}
