import { useUser } from "@clerk/clerk-react";
import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, IconButton, Slide, Typography, useTheme } from "@mui/material";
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

const shakeAnimation = {
  "@keyframes shake": {
    "0%": { transform: "translateX(0)" },
    "25%": { transform: "translateX(-8px)" },
    "50%": { transform: "translateX(8px)" },
    "75%": { transform: "translateX(-8px)" },
    "100%": { transform: "translateX(0)" },
  },
};

export default function SignupForm() {
  const { user } = useUser();

  console.log("Clerk User:", user?.fullName);

  const signupForm = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: user?.fullName ?? "",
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
  const isRTL = i18n.language === "ar";

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [shake, setShake] = useState(false);

  const theme = useTheme();

  const steps = {
    1: <Welcome signupForm={signupForm} />,
    2: <StudentProfile signupForm={signupForm} />,
    3: <StudentVerification />,
    4: <AccountSetup signupForm={signupForm} />,
  };

  function handleNext() {
    if (shake) return;
    if (step == 1) {
      // Validate only user_type field for step 1
      signupForm.trigger("user_type").then((isValid) => {
        if (isValid) {
          setDirection("left");
          setStep(2);
        } else {
          setShake(true);
          setTimeout(() => setShake(false), 1000);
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
            setDirection("left");

            setStep(3);
          } else {
            setShake(true);
            setTimeout(() => setShake(false), 1000);
          }
        });
    } else if (step == 3) {
      setStep(4);
      setDirection("left");
    } else {
      // Validate step 3 fields and submit
      signupForm.trigger().then((isValid) => {
        if (isValid) {
          // Handle form submission
          signupForm.handleSubmit((data) => {
            console.log(data);
            setDirection("left");

            // Submit to API
          })();
        } else {
          setShake(true);
          setTimeout(() => setShake(false), 1000);
        }
      });
    }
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
              onClick={() => {
                setDirection("right");
                setStep((prev) => Math.max(prev - 1, 1) as 1 | 2 | 3 | 4);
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
          ) : (
            <Box sx={{ width: 40, height: 40 }} />
          )}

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
        {step == 4 && (
          <Typography
            sx={{ color: "#FF9F01" }}
            fontSize={16}
            fontWeight={600}
            mb={1}
          >
            {t("auth:register.start_trial")}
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
