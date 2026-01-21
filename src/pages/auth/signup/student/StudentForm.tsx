import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, IconButton, Slide, Typography, useTheme } from "@mui/material";
import { useMemo, useState } from "react";
import { type FieldPath, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import Button from "@/components/new/Button";
import { isRTL } from "@/utils/new";
import AuthWrapper from "../../AuthWrapper";
import VerifyOTP from "../VerifyOTP";
import AccountSetup from "./AccountSetup";
import { stepFields } from "./config";
import ProgressBar from "./ProgressBar";
import StudentProfile from "./StudentProfile";
import StudentVerification from "./StudentVerification";
import { type StudentSignupFormType, studentSignupSchema } from "./schema";

export default function StudentForm() {
  const signupForm = useForm({
    resolver: zodResolver(studentSignupSchema),
    defaultValues: {
      username: "",
      stage: {
        value: "",
        label: "",
      },
      phoneData: {
        countryData: {},
        dirtyPhoneNumber: "",
        rawPhoneNumber: 0,
      },
      accessibility_needs: [],
      learning_preferences: [],
      government_id: null,
      profile_picture: null,
      email: "",
      password: "",
      confirm_password: "",
      gdpr_and_safeguard: false,
      payment_terms: false,
      isOtpVerified: false,
    },
    mode: "onChange",
  });

  const { t, i18n } = useTranslation(["common", "auth"]);
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false);

  const watchStepValues = useWatch({
    control: signupForm.control,
    name: stepFields[step],
  });

  const theme = useTheme();

  const steps = {
    1: <StudentProfile signupForm={signupForm} />,
    2: <StudentVerification signupForm={signupForm} />,
    3: <AccountSetup signupForm={signupForm} />,
  };

  const isCurrentStepValid = useMemo(() => {
    const fields = stepFields[step];

    return fields.every((field, index) => {
      const hasError = Boolean(
        signupForm.getFieldState(field as FieldPath<StudentSignupFormType>)
          .error,
      );
      const value = watchStepValues?.[index];

      const hasValue = Array.isArray(value)
        ? value.length > 0
        : value && typeof value === "object"
          ? Object.keys(value).length > 0
          : Boolean(value);

      return !hasError && hasValue;
    });
  }, [step, watchStepValues, signupForm, signupForm.formState.errors]);

  function validateCurrentStep() {
    return signupForm.trigger(stepFields[step]);
  }

  function handleNext() {
    if (step == 1 && !signupForm.getValues("isOtpVerified")) {
      setIsOtpDialogOpen(true);
      return;
    }

    if (step == 3) {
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
      setStep((prev) => Math.min(prev + 1, 3) as 1 | 2 | 3);
    });
  }

  function getSlideDirection(dir: "left" | "right") {
    if (!isRTL(i18n.language)) return dir; // LTR (English)
    return dir === "left" ? "right" : "left"; // RTL (Arabic)
  }

  return (
    <>
      <AuthWrapper sx={{ justifyContent: "space-between", overflow: "hidden" }}>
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
                setStep((prev) => Math.max(prev - 1, 1) as 1 | 2 | 3);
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

          <Slide
            key={step}
            direction={getSlideDirection(direction)}
            timeout={350}
            in={true}
            mountOnEnter
            unmountOnExit
          >
            <Box>{steps[step]}</Box>
          </Slide>
        </Box>

        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            label={t(`auth:register.button.${step == 3 ? "submit" : "next"}`)}
            variant="contained"
            sx={{ height: "45px", maxWidth: 390 }}
            fullWidth
            onClick={handleNext}
            disabled={!isCurrentStepValid}
          />
        </Box>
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
          setStep((prev) => Math.min(prev + 1, 3) as 1 | 2 | 3);
        }}
      />
    </>
  );
}
