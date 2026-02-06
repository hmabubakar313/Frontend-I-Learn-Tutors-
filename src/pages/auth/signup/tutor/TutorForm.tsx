import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, IconButton, Slide, Typography, useTheme } from "@mui/material";
import { useMemo, useState } from "react";
import { type FieldPath, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  Outlet,
  useActionData,
  useMatch,
  useNavigate,
  useNavigation,
  useSubmit,
} from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import Button from "@/components/new/Button";
import type { ActionDataOptions } from "@/hooks/useActionSnackbar";
import useActionSnacbar from "@/hooks/useActionSnackbar";
import useSnackbar from "@/hooks/useSnackbar";
import type { OTPDTO } from "@/types/user";
import { isRTL } from "@/utils/new";
import AuthWrapper from "../../AuthWrapper";
import VerifyOTP from "../../VerifyOTP";
import { getSlideDirection } from "../config";
import { signupPath } from "../path";
import AccountSetup from "./AccountSetup";
import Availability from "./Availability";
import { defaultValues, stepFields } from "./config";
import Profile from "./Profile";
import ProgressBar from "./ProgressBar";
import { type TutorSignupFormType, tutorSignupSchema } from "./schema";
import TeachingAndProfile from "./TeachingAndProfile";
import Verification from "./Verification";

export default function TutorForm() {
  const signupForm = useForm<TutorSignupFormType>({
    resolver: zodResolver(tutorSignupSchema),
    defaultValues: defaultValues,
    mode: "onChange",
  });

  const { t, i18n } = useTranslation(["common", "tutor-signup"]);
  const navigate = useNavigate();
  const theme = useTheme();
  const { showSnackbar } = useSnackbar();
  const submit = useSubmit();
  const actionData = useActionData() as ActionDataOptions;
  const navigation = useNavigation();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [availabilityStep, setAvailabilityStep] = useState<1 | 2>(1);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false);
  const [isOTPLoading, setIsOTPLoading] = useState(false);

  const watchStepValues = useWatch({
    control: signupForm.control,
    name: stepFields[step],
  });

  const steps = {
    1: <Profile signupForm={signupForm} step={step} />,
    2: <TeachingAndProfile signupForm={signupForm} />,
    3: <Verification signupForm={signupForm} />,
    4: (
      <Availability
        signupForm={signupForm}
        step={availabilityStep}
        setStep={setAvailabilityStep}
        onNext={() => {
          setDirection("left");
          setStep(5);
        }}
      />
    ),
    5: <AccountSetup signupForm={signupForm} />,
  };

  const isCurrentStepValid = useMemo(() => {
    const fields = stepFields[step];

    return fields.every((field, index) => {
      const hasError = Boolean(
        signupForm.getFieldState(field as FieldPath<TutorSignupFormType>).error,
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

  async function handleNext() {
    if (step == 1 && !signupForm.getValues("isOtpVerified")) {
      try {
        setIsOTPLoading(true);
        const response: OTPDTO = await ILearnApi.post("auth/send-otp", {
          user_email: signupForm.getValues("email"),
        });

        if (
          !response.success &&
          (response?.message.includes("OTP already sent") ||
            response?.message.includes(
              "Please wait before requesting another OTP",
            ))
        ) {
          throw new Error(response.message);
        }
        setIsOtpDialogOpen(true);
      } catch (error: unknown) {
        const message =
          error instanceof Error
            ? error.message
            : typeof error === "string"
              ? error
              : "Failed to send OTP.";

        showSnackbar({
          message,
          AlertProps: { severity: "error" },
        });
      } finally {
        setIsOTPLoading(false);
      }

      return;
    }

    if (step == 5) {
      signupForm.handleSubmit((data) => {
        const formData = new FormData();

        Object.entries(data).forEach(([key, value]) => {
          if (value === undefined || value === null) return;

          // ✅ File
          if (value instanceof File) {
            formData.append(key, value);
            return;
          }

          // ✅ Arrays & Objects → JSON
          if (Array.isArray(value) || typeof value === "object") {
            formData.append(key, JSON.stringify(value));
            return;
          }

          // ✅ Primitives
          formData.append(key, String(value));
        });

        submit(formData, {
          method: "POST",
          encType: "multipart/form-data",
        });
      })();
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

  function handleBack() {
    if (step == 1) {
      return navigate("..");
    }

    if (step == 4 && availabilityStep == 2) {
      setAvailabilityStep(1);
      return;
    }

    setDirection("right");
    setStep((prev) => Math.max(prev - 1, 1) as 1 | 2 | 3 | 4 | 5);
  }

  useActionSnacbar({
    actionData,
    onSuccess: () => {
      navigate("success", {
        state: {
          type: "tutor-register-success",
          user: {
            username: signupForm.getValues("username"),
            email: signupForm.getValues("email"),
          },
        },
        replace: true,
      });
    },
    showNotificationOnSuccess: false,
  });

  const isActionInProgress =
    isOTPLoading ||
    navigation.state == "loading" ||
    navigation.state == "submitting";

  const isButonDisabled = isActionInProgress || !isCurrentStepValid;

  const tutorSuccessPath = useMatch({
    path: `/${signupPath.main}/${signupPath.tutor}/${signupPath.tutor_success}`,
  });

  return (
    <>
      <AuthWrapper sx={{ overflow: "hidden" }}>
        {tutorSuccessPath ? (
          <Outlet />
        ) : (
          <>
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
                    onClick={handleBack}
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
                  label={t(
                    `tutor-signup:button.${step == 5 ? "submit" : "next"}`,
                  )}
                  variant="contained"
                  sx={{ height: "45px", maxWidth: 390 }}
                  fullWidth
                  onClick={handleNext}
                  disabled={isButonDisabled}
                  isLoading={isActionInProgress}
                />
              </Box>
            )}
          </>
        )}
      </AuthWrapper>

      <VerifyOTP
        isOpen={isOtpDialogOpen}
        email={signupForm.getValues("email")}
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
