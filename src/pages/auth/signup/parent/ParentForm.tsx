import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, IconButton, Slide, Typography, useTheme } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router-dom";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import Button from "@/components/new/Button";
import AuthWrapper from "../../AuthWrapper";
import { shakeAnimation } from "../../shakeAnimation";
import ConfirmationAndAccess from "./ConfirmationAndAccess";
import NewAccountSetup from "./NewAccountSetup";
import ParentRoleSelection from "./ParentRoleSelection";
import Profile from "./Profile";
import ProgressBar from "./ProgressBar";
import StudentLinkingChoice from "./StudentLinkingChoice";
import { parentSignupSchema } from "./schema";
import { stepFields } from "./utils";
import Verification from "./Verification";
import VerifyOTP from "./VerifyOTP";

export default function ParentForm() {
  const signupForm = useForm({
    resolver: zodResolver(parentSignupSchema),
    defaultValues: {
      parent_role: "father",
      otp: "",
      username: "Javed Akhtar",
      email: "test@gmail.com",
      password: "Hello@123123",
      confirm_password: "Hello@123123",
      country: {
        value: "AI",
        label: "Anguilla",
      },
      phoneData: {
        dirtyPhoneNumber: "447312352212",
        rawPhoneNumber: 447312352212,
        countryData: {
          name: "United Kingdom",
          dialCode: "44",
          countryCode: "gb",
          format: "+.. .... ......",
        },
      },
      government_id: null,
      supporting_document: null,
      isOtpVerified: false,
    },
    mode: "onChange",
  });

  const { t, i18n } = useTranslation(["common", "parent-signup"]);
  const isRTL = i18n.language === "ar";
  const navigate = useNavigate();
  const theme = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();

  const isCreateFlow = searchParams.get("flow") == "create";

  const [step, setStep] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [linkingStep, setLinkingStep] = useState<1 | 2>(1);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [shake, setShake] = useState(false);
  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false);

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
          setSearchParams({ flow: "create" });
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

  const isCurrentStepValid =
    step > 0 &&
    stepFields[step].every(
      (field) =>
        !signupForm.formState.errors?.[
          field as keyof typeof signupForm.formState.errors
        ] &&
        (() => {
          const value = signupForm.getValues(field);
          if (Array.isArray(value)) return value.length > 0;
          if (typeof value === "object")
            return value && Object.keys(value).length > 0;
          return Boolean(value);
        })(),
    );

  function shakeNow() {
    setShake(true);
    setTimeout(() => setShake(false), 1000);
  }

  function getSlideDirection(dir: "left" | "right") {
    if (!isRTL) return dir; // LTR (English)
    return dir === "left" ? "right" : "left"; // RTL (Arabic)
  }

  function validateCurrentStep() {
    return signupForm.trigger(stepFields[step]);
  }

  function handleNext() {
    if (shake) return;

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
      //     shakeNow();
      //   }
      // )();
      return;
    }

    validateCurrentStep().then((isValid) => {
      if (!isValid) {
        shakeNow();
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

  return (
    <>
      <AuthWrapper sx={{ overflow: "hidden", justifyContent: "space-between" }}>
        {isCreateFlow ? (
          <NewAccountSetup
            onBack={() => {
              setSearchParams({});
            }}
          />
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
                    ...(shake && {
                      animation: "shake 0.3s",
                    }),
                    ...shakeAnimation,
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
          </>
        )}
      </AuthWrapper>

      <VerifyOTP
        isOpen={isOtpDialogOpen && !signupForm.getValues("isOtpVerified")}
        onClose={() => setIsOtpDialogOpen(false)}
        signupForm={signupForm}
        onSuccess={() => {
          signupForm.setValue("isOtpVerified", true);
          setIsOtpDialogOpen(false);
          setDirection("left");
          setStep(2);
        }}
      />
    </>
  );
}
