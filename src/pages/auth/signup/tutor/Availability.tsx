import { Box, Card, InputLabel, Slider, Typography } from "@mui/material";
import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import ControlledAutocomplete from "@/components/new/Form/ControlledAutocomplete";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import Switch from "@/components/new/Switch";
import type { TutorSignupFormType } from "./schema";
import TeachingMode from "./TeachingMode";

export default function Availability({
  signupForm,
}: {
  signupForm: UseFormReturn<TutorSignupFormType>;
}) {
  const [step, _setStep] = useState<1 | 2>(1);

  const { t } = useTranslation();
  const { control } = signupForm;

  return (
    <Box>
      <Typography
        textAlign="center"
        mt={1}
        fontSize={14}
        sx={{ color: "#287C74" }}
        fontWeight={600}
      >
        Step {step}/2
      </Typography>

      <Box mt={2}>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Box sx={{ flex: 1 }}>
            <ControlledTextField
              control={control}
              name="hourly_rate"
              label="Hourly Rate"
              placeholder="50"
              TextFieldProps={{
                fullWidth: true,
                name: "hourly_rate",
                type: "number",
                inputMode: "numeric",
              }}
            />
          </Box>

          <ControlledAutocomplete
            control={control}
            name="currency"
            label={"."}
            options={[
              {
                label: "USD",
                value: "usd",
              },
            ]}
          />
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
            defaultValue={50}
            aria-label="Default"
            // valueLabelDisplay="auto"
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
    </Box>
  );
}
