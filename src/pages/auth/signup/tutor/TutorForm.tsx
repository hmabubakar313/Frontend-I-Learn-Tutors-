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
      other_certifications: [],
      age_group: [],
      teaching_subjects: [],
      cv: null,
      bio: "",
      dbs_issue_date: "",
      dbs_reason: "",
      certificate_number: "",
      availability: {
        monday: [],
        tuesday: [],
        wednesday: [],
        thursday: [],
        friday: [],
        saturday: [],
      },
      customAvailabilityNote: "",
      hourly_rate: "",
      teaching_mode: "",
      password: "",
      confirm_password: "",
      currency: {
        label: "currency.usd",
        value: "USD",
      },
    },
    mode: "onChange",
  });

  const { t, i18n } = useTranslation(["common", "tutor-signup"]);
  const isRTL = i18n.language === "ar";
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(2);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [shake, setShake] = useState(false);

  const theme = useTheme();

  const steps = {
    1: <Profile signupForm={signupForm} />,
    2: <TeachingAndProfile signupForm={signupForm} />,
    3: <Verification signupForm={signupForm} />,
    4: (
      <Availability
        signupForm={signupForm}
        setCurrentStep={setStep}
        setShake={setShake}
      />
    ),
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
          "other_certifications",
          "age_group",
          "teaching_subjects",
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

  function getSlideDirection(dir: "left" | "right") {
    if (!isRTL) return dir; // LTR (English)
    return dir === "left" ? "right" : "left"; // RTL (Arabic)
  }

  return (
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

      {step != 4 && (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            label={t(`tutor-signup:button.${step == 5 ? "submit" : "next"}`)}
            variant="contained"
            sx={{ height: "45px", maxWidth: 390 }}
            fullWidth
            onClick={handleNext}
          />
        </Box>
      )}
    </AuthWrapper>
  );
}
