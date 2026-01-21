import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, IconButton, Slide, Typography, useTheme } from "@mui/material";
import { useMemo, useState } from "react";
import { type FieldPath, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Outlet, useMatch, useNavigate } from "react-router-dom";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import Button from "@/components/new/Button";
import { isRTL } from "@/utils/new";
import AuthWrapper from "../../AuthWrapper";
import { signupPath } from "../path";
import VerifyOTP from "../VerifyOTP";
import ConfirmationAndAccess from "./ConfirmationAndAccess";
import { stepFields } from "./config";
import ParentRoleSelection from "./ParentRoleSelection";
import Profile from "./Profile";
import ProgressBar from "./ProgressBar";
import StudentLinkingChoice from "./StudentLinkingChoice";
import { type ParentSignupFormType, parentSignupSchema } from "./schema";
import Verification from "./Verification";

export default function ParentForm() {
  const signupForm = useForm({
    resolver: zodResolver(parentSignupSchema),
    defaultValues: {
      parent_role: "",
      username: "",
      email: "",
      password: "",
      confirm_password: "",
      country: {
        value: "GB",
        label: "United Kingdom",
      },
      phoneData: undefined,
      government_id: null,
      isOtpVerified: false,
    },
    mode: "onChange",
  });

  const { t, i18n } = useTranslation(["common", "parent-signup"]);
  const navigate = useNavigate();
  const theme = useTheme();

  const [step, setStep] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [linkingStep, setLinkingStep] = useState<1 | 2>(1);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false);

  const watchStepValues = useWatch({
    control: signupForm.control,
    name: stepFields[step],
  });

  const steps = {
    0: (
      <ParentRoleSelection
        signupForm={signupForm}
        onNext={() => {
          setDirection("left");
          setStep(1);
        }}
      />
    ),
    1: <Profile signupForm={signupForm} />,
    2: (
      <StudentLinkingChoice
        currentStep={linkingStep}
        setCurrentStep={setLinkingStep}
        onNo={() => {
          navigate(`${signupPath.student}/create`);
        }}
        onNext={() => {
          handleNext();
        }}
      />
    ),
    3: <Verification signupForm={signupForm} />,
    4: <ConfirmationAndAccess />,
    5: <div>Parent Step 5</div>,
  };

  const isCurrentStepValid = useMemo(() => {
    if (step == 0) return;

    const fields = stepFields[step];

    const baseValid = fields.every((field, index) => {
      const hasError = Boolean(
        signupForm.getFieldState(field as FieldPath<ParentSignupFormType>)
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

    if (step == 1) {
      const password = watchStepValues?.[2];
      const confirm = watchStepValues?.[3];

      // Require both values + equality
      const passwordsMatch =
        Boolean(password) && Boolean(confirm) && password === confirm;

      return baseValid && passwordsMatch;
    }

    return baseValid;
  }, [step, watchStepValues, signupForm, signupForm.formState.errors]);

  function getSlideDirection(dir: "left" | "right") {
    if (!isRTL(i18n.language)) return dir; // LTR (English)
    return dir === "left" ? "right" : "left"; // RTL (Arabic)
  }

  function validateCurrentStep() {
    return signupForm.trigger(stepFields[step]);
  }

  function handleNext() {
    if (step == 1 && !signupForm.getValues("isOtpVerified")) {
      setIsOtpDialogOpen(true);
      return;
    }

    if (step == 4) {
      navigate("/dashboard");
      // signupForm.handleSubmit(
      //   (data) => {
      //     console.log("data", data);
      //     alert("Form completed ready to be submitted!");
      //     // submit to API here
      //   },
      //   () => {
      //     // invalid submit
      //   }
      // )();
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

  function handleClose() {
    if (step == 0) {
      return navigate("..");
    }

    if (step == 2 && linkingStep > 1) {
      setDirection("right");
      setLinkingStep((prev) => (prev - 1) as 1 | 2);
      return;
    }

    setDirection("right");
    setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4 | 5);
  }

  const createStudentPathMatch = useMatch({
    path: `/${signupPath.main}/${signupPath.parent}/${signupPath.student}/create`,
    end: true,
  });

  if (createStudentPathMatch) {
    return <Outlet />;
  }

  return (
    <>
      <AuthWrapper sx={{ overflow: "hidden", justifyContent: "space-between" }}>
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
                onClick={handleClose}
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
                {t("parent-signup:signup.title")}
              </Typography>
              <LanguageSwitcher />
            </Box>
            {step != 0 && <ProgressBar step={step} />}
          </Box>

          <Slide
            key={step}
            direction={getSlideDirection(direction)}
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
        {step != 0 && step != 2 && (
          <Box sx={{ textAlign: "center", mt: 4 }}>
            <Button
              label={t(
                `parent-signup:button.${
                  step == 4
                    ? "view_dashboard"
                    : step > 2
                      ? "continue_to_verification"
                      : "next"
                }`,
              )}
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
          setStep((prev) => Math.min(prev + 1, 3) as 1 | 2 | 3);
        }}
      />
    </>
  );
}
