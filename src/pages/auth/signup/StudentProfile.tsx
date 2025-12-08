import { Grid } from "@mui/material";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import ControlledAutocomplete from "@/components/new/Form/ControlledAutocomplete";
import ControlledDatePicker from "@/components/new/Form/ControlledDatePicker";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import AccessibilityNeeds from "./AccessibilityNeeds";
import LearningPreferences from "./LearningPreferences";
import type { SignupFormType } from "./schema";
import { keyStageOptions } from "./utils";

export default function StudentProfile({
  signupForm,
}: {
  signupForm: UseFormReturn<SignupFormType>;
}) {
  const { control } = signupForm;
  const { t } = useTranslation();

  return (
    <Grid container mt={4} spacing={2}>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label={t("auth:register.form.full_name")}
          control={control}
          name="name"
          placeholder={t("auth:register.form.full_name.placeholder")}
          isRequired
          TextFieldProps={{ fullWidth: true, name: "name" }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledDatePicker
          control={control}
          name="dob"
          label={t("auth:register.form.dob")}
          DatePickerProps={{
            name: "dob",
            disableFuture: true,
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledAutocomplete
          control={control}
          name="stage"
          label={t("auth:register.form.stage")}
          options={keyStageOptions}
          placeholder={t("auth:register.form.stage.placeholder")}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label={t("auth:register.form.school_name")}
          control={control}
          name="schoolName"
          placeholder={t("auth:register.form.school_name.placeholder")}
          TextFieldProps={{ fullWidth: true, name: "schoolName" }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <AccessibilityNeeds form={signupForm} />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <LearningPreferences form={signupForm} />
      </Grid>
    </Grid>
  );
}
