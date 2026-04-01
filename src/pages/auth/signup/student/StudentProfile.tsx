import { Grid } from "@mui/material";
import dayjs from "dayjs";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import ControlledAutocomplete from "@/components/new/Form/ControlledAutocomplete";
import ControlledDatePicker from "@/components/new/Form/ControlledDatePicker";
import ControlledPhoneTextField from "@/components/new/Form/ControlledPhoneTextField";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import { countriesOptions, genderOptions } from "../config";
import AccessibilityNeeds from "./AccessibilityNeeds";
import { keyStageOptions } from "./config";
import LearningPreferences from "./LearningPreferences";
import type { StudentSignupFormType } from "./schema";

export default function StudentProfile({
  signupForm,
}: {
  signupForm: UseFormReturn<StudentSignupFormType>;
}) {
  const { control } = signupForm;
  const { t } = useTranslation();

  return (
    <Grid container mt={4} columnSpacing={1} rowSpacing={0.5}>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label={t("auth:form.full_name")}
          control={control}
          name="username"
          placeholder={t("auth:form.full_name.placeholder")}
          isRequired
          TextFieldProps={{
            fullWidth: true,
            name: "name",
            autoComplete: "off",
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledDatePicker
          control={control}
          name="dob"
          label={t("auth:form.dob")}
          isRequired
          DatePickerProps={{
            name: "dob",
            disableFuture: true,
            maxDate: dayjs().subtract(16, "year"),
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledAutocomplete
          control={control}
          name="stage"
          label={t("auth:form.stage")}
          options={keyStageOptions}
          isRequired
          placeholder={t("auth:form.stage.placeholder")}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledAutocomplete
          control={control}
          name="gender"
          label={t("auth:form.gender")}
          options={genderOptions}
          isRequired
          placeholder={t("auth:form.gender.placeholder")}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledAutocomplete
          control={control}
          name="country"
          label={t("auth:form.country")}
          options={countriesOptions}
          isRequired
          placeholder={t("auth:form.country.placeholder")}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledPhoneTextField
          control={control}
          name="phoneData.dirtyPhoneNumber"
          label={t("auth:form.phone")}
          isRequired
          onPhoneNumberChange={(rawPhone, country) => {
            signupForm.setValue("phoneData.rawPhoneNumber", rawPhone);
            signupForm.setValue("phoneData.countryData", country);
          }}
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
