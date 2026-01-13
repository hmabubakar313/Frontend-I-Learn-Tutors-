import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, IconButton, Slide, Typography, useTheme } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import Button from "@/components/new/Button";
import AuthWrapper from "../../AuthWrapper";
import AccountSetup from "./AccountSetup";
import ProgressBar from "./ProgressBar";
import StudentProfile from "./StudentProfile";
import StudentVerification from "./StudentVerification";
import { studentSignupSchema } from "./schema";
import { stepFields } from "./utils";

export const shakeAnimation = {
  "@keyframes shake": {
    "0%": { transform: "translateX(0)" },
    "25%": { transform: "translateX(-8px)" },
    "50%": { transform: "translateX(8px)" },
    "75%": { transform: "translateX(-8px)" },
    "100%": { transform: "translateX(0)" },
  },
};

export default function StudentForm() {
  const signupForm = useForm({
    resolver: zodResolver(studentSignupSchema),
    defaultValues: {
      username: "",
      dob: "",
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
    },
    mode: "onChange",
  });

  const { t, i18n } = useTranslation(["common", "auth"]);
  const isRTL = i18n.language === "ar";
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [shake, setShake] = useState(false);

  const theme = useTheme();

  const steps = {
    1: <StudentProfile signupForm={signupForm} />,
    2: <StudentVerification signupForm={signupForm} />,
    3: <AccountSetup signupForm={signupForm} />,
  };

  const isCurrentStepValid = stepFields[step].every(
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

  function validateCurrentStep() {
    return signupForm.trigger(stepFields[step]);
  }

  function shakeNow() {
    setShake(true);
    setTimeout(() => setShake(false), 1000);
  }

  function handleNext() {
    if (shake) return;

    if (step == 3) {
      signupForm.handleSubmit(
        (data) => {
          console.log("data", data);
          alert("Form completed ready to be submitted!");
          // submit to API here
        },
        () => {
          // invalid submit
          shakeNow();
        },
      )();
      return;
    }

    validateCurrentStep().then((isValid) => {
      if (!isValid) {
        shakeNow();
        return;
      }

      setDirection("left");
      setStep((prev) => Math.min(prev + 1, 3) as 1 | 2 | 3);
    });
  }

  function getSlideDirection(dir: "left" | "right") {
    if (!isRTL) return dir; // LTR (English)
    return dir === "left" ? "right" : "left"; // RTL (Arabic)
  }

  return (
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
          <Box
            sx={{
              ...(shake && {
                animation: "shake 0.3s",
              }),
              ...shakeAnimation,
            }}
          >
            {steps[step]}
          </Box>
        </Slide>
      </Box>

      <Box sx={{ textAlign: "center", mt: 4 }}>
        {/* {step == 3 && (
          <Typography
            sx={{ color: "#FF9F01" }}
            fontSize={16}
            fontWeight={600}
            mb={1}
          >
            {t("auth:register.start_trial")}
          </Typography>
        )} */}

        <Button
          label={t(`auth:register.button.${step == 3 ? "submit" : "next"}`)}
          variant="contained"
          sx={{ maxWidth: 300 }}
          fullWidth
          onClick={handleNext}
          disabled={!isCurrentStepValid}
        />
      </Box>
    </AuthWrapper>
  );
}
