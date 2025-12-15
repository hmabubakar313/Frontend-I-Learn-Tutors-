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
import { shakeAnimation } from "../../shakeAnimation";
import AccountSetup from "./AccountSetup";
import Availability from "./Availability";
import Profile from "./Profile";
import ProgressBar from "./ProgressBar";
import { tutorSignupSchema } from "./schema";
import TeachingAndProfile from "./TeachingAndProfile";
import Verification from "./Verification";

export default function TutorForm() {
  const signupForm = useForm({
    resolver: zodResolver(tutorSignupSchema),
    defaultValues: {
      name: "",
      phoneData: {
        countryData: {},
        dirtyPhoneNumber: "",
        rawPhoneNumber: 0,
      },
      gender: undefined,
      email: "",
      dob: "",
      address_line1: "",
      address_line2: "",
      city: "",
      postal_code: "",
      country: undefined,
      experience_years: "",
      qualification: undefined,
      bio: "",
      dbs_issue_date: "",
      dbs_reason: "",
      certificate_number: "",
      hourly_rate: "",
      password: "",
      confirm_password: "",
    },
    mode: "onChange",
  });

  const { t, i18n } = useTranslation(["common", "tutor-signup"]);
  const isRTL = i18n.language === "ar";
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [shake, setShake] = useState(false);

  const theme = useTheme();

  const steps = {
    1: <Profile signupForm={signupForm} />,
    2: <TeachingAndProfile signupForm={signupForm} />,
    3: <Verification signupForm={signupForm} />,
    4: <Availability signupForm={signupForm} />,
    5: <AccountSetup signupForm={signupForm} />,
  };

  function handleNext() {
    if (shake) return;

    if (step == 1) {
      signupForm
        .trigger([
          "name",
          "email",
          "dob",
          "gender",
          "phoneData",
          "address_line1",
          "address_line2",
          "city",
          "postal_code",
          "country",
        ])
        .then((isValid) => {
          if (isValid) {
            setDirection("left");
            setStep(2);
          } else {
            setShake(true);
            setTimeout(() => setShake(false), 300);
          }
        });
    } else if (step == 2) {
      signupForm
        .trigger([
          "experience_years",
          "bio",
          "cv",
          "certificate",
          "qualification",
        ])
        .then((isValid) => {
          if (isValid) {
            setDirection("left");
            setStep(3);
          } else {
            setShake(true);
            setTimeout(() => setShake(false), 300);
          }
        });
    } else if (step == 3) {
      signupForm
        .trigger([
          "profile_picture",
          "government_id",
          "dbs_check",
          "dbs_issue_date",
          "dbs_reason",
          "certificate_number",
          "gdpr_and_safeguard",
          "payment_terms",
        ])
        .then((isValid) => {
          if (isValid) {
            setDirection("left");
            setStep(4);
          } else {
            setShake(true);
            setTimeout(() => setShake(false), 300);
          }
        });
    } else if (step == 4) {
      signupForm.trigger(["hourly_rate", "currency"]).then((isValid) => {
        if (isValid) {
          setDirection("left");
          setStep(5);
        } else {
          setShake(true);
          setTimeout(() => setShake(false), 300);
        }
      });
    } else {
      // Validate step 3 fields and submit
      signupForm.trigger().then((isValid) => {
        if (isValid) {
          // Handle form submission
          signupForm.handleSubmit((_data) => {
            alert("Form completed ready to be submitted!");
            // Submit to API
          })();
        } else {
          setShake(true);
          setTimeout(() => setShake(false), 1000);
        }
      });
    }
  }

  console.log('sin', signupForm.formState.errors)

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
          label={t("tutor-signup:button.next")}
          variant="contained"
          sx={{ maxWidth: 300 }}
          fullWidth
          onClick={handleNext}
        />
      </Box>
    </AuthWrapper>
  );
}
