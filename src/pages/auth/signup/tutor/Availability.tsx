import { Box, Card, InputLabel, Slider, Typography } from "@mui/material";
import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Button from "@/components/new/Button";
import ControlledAutocomplete from "@/components/new/Form/ControlledAutocomplete";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import Switch from "@/components/new/Switch";
import { currencyOptions } from "./config";
import type { TutorSignupFormType } from "./schema";
import TeachingMode from "./TeachingMode";
import WeeklyAvailability from "./WeeklyAvailability";

export default function Availability({
  signupForm,
  setCurrentStep,
}: {
  signupForm: UseFormReturn<TutorSignupFormType>;
  setCurrentStep: React.Dispatch<React.SetStateAction<1 | 2 | 3 | 4 | 5>>;
}) {
  const [step, setStep] = useState<1 | 2>(1);

  const { t } = useTranslation();
  const { control } = signupForm;

  const stepFields: Record<number, (keyof TutorSignupFormType)[]> = {
    1: ["availability"],
    2: ["hourly_rate", "currency", "teaching_mode"],
  };

  function handleNext() {
    if (step == 1) {
      signupForm.trigger(stepFields[step]).then((isValid) => {
        if (isValid) {
          setStep(2);
        }
      });
    } else if (step == 2) {
      signupForm.trigger(stepFields[step]).then((isValid) => {
        if (isValid) {
          setCurrentStep(5);
        }
      });
    }
  }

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

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 1,
      }}
    >
      <Box sx={{ flex: 1 }}>
        <Typography
          textAlign="center"
          fontSize={14}
          sx={{ color: "#287C74" }}
          fontWeight={600}
        >
          {t("tutor-signup:form.step.label")} {step}/2
        </Typography>

        {step == 1 ? (
          <WeeklyAvailability signupForm={signupForm} />
        ) : step == 2 ? (
          <Box mt={2}>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Box sx={{ flex: 1 }}>
                <ControlledTextField
                  control={control}
                  name="hourly_rate"
                  label={t("tutor-signup:form.hourly_rate.label")}
                  placeholder="50"
                  isRequired
                  TextFieldProps={{
                    fullWidth: true,
                    name: "hourly_rate",
                    type: "number",
                    inputMode: "numeric",
                  }}
                />
              </Box>
              <Box sx={{ width: 120 }}>
                <ControlledAutocomplete
                  control={control}
                  name="currency"
                  label={<br />}
                  options={currencyOptions}
                  AutocompleteProps={{
                    clearIcon: null,
                    name: "currency",
                    options: currencyOptions,
                  }}
                />
              </Box>
            </Box>
            <TeachingMode form={signupForm} />
            <Box mt={1}>
              <InputLabel
                sx={{
                  mb: 1,
                  color: "#000",
                  fontWeight: 500,
                  textWrap: "wrap",
                  fontSize: 16,
                }}
              >
                {t("tutor-signup:form.teaching_radius.label")}
              </InputLabel>
              <Slider
                size="medium"
                sx={{
                  height: "6px !important",
                  "&.MuiSlider-root": {
                    "& .MuiSlider-thumb": {
                      width: 24,
                      height: 24,
                    },
                  },
                }}
                defaultValue={50}
                aria-label="Default"
              />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 0.5,
                }}
              >
                <Typography
                  variant="body2"
                  fontWeight={500}
                  sx={{ color: "#111111" }}
                >
                  5 {t("tutor-signup:form.teaching_radius.km.label")}
                </Typography>
                <Typography
                  variant="body2"
                  fontWeight={500}
                  sx={{ color: "#111111" }}
                >
                  35 {t("tutor-signup:form.teaching_radius.km.label")}
                </Typography>
              </Box>
            </Box>
            <Card
              sx={{
                bgcolor: "#E6FDFB",
                boxShadow: "none",
                p: "15px",
                borderRadius: "10px",
                mt: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Typography variant="body2" fontWeight={500} fontSize={16}>
                  {t("tutor-signup:form.first_free_class.label")}
                </Typography>
                <Typography variant="body2" sx={{ color: "#6C717A", mt: 0.5 }}>
                  {t("tutor-signup:form.first_free_class.description")}
                </Typography>
              </Box>
              <Switch />
            </Card>
          </Box>
        ) : null}
      </Box>

      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button
          label={t("tutor-signup:button.next")}
          variant="contained"
          sx={{ height: "45px", maxWidth: 390 }}
          fullWidth
          onClick={handleNext}
          disabled={!isCurrentStepValid}
        />
      </Box>
    </Box>
  );
}
