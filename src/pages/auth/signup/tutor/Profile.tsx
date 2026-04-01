import { Grid } from "@mui/material";
import dayjs from "dayjs";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import ControlledAutocomplete from "@/components/new/Form/ControlledAutocomplete";
import ControlledDatePicker from "@/components/new/Form/ControlledDatePicker";
import ControlledPhoneTextField from "@/components/new/Form/ControlledPhoneTextField";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import { countriesOptions, genderOptions } from "../config";
import type { TutorSignupFormType } from "./schema";

export default function Profile({
  signupForm,
}: {
  signupForm: UseFormReturn<TutorSignupFormType>;
  step: number;
  setStep?: React.Dispatch<React.SetStateAction<number>>;
}) {
  const { control, getValues } = signupForm;

  const { t } = useTranslation();

  return (
    <Grid container columnSpacing={1}>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label={t("tutor-signup:form.full_name.label")}
          control={control}
          name="username"
          placeholder={t("tutor-signup:form.full_name.placeholder")}
          isRequired
          TextFieldProps={{
            fullWidth: true,
            name: "name",
            autoComplete: "off",
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label={t("tutor-signup:form.email.label")}
          control={control}
          name="email"
          placeholder={t("tutor-signup:form.email.placeholder")}
          isRequired
          TextFieldProps={{
            fullWidth: true,
            name: "email",
            inputMode: "email",
            disabled: getValues("isOtpVerified"),
            autoComplete: "new-email",
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledDatePicker
          control={control}
          name="dob"
          label={t("tutor-signup:form.date_of_birth.label")}
          isRequired
          DatePickerProps={{
            name: "dob",
            disableFuture: true,
            maxDate: dayjs().subtract(18, "year"),
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledAutocomplete
          control={control}
          name="gender"
          label={t("tutor-signup:form.gender.label")}
          options={genderOptions}
          isRequired
          placeholder={t("tutor-signup:form.gender.placeholder")}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledPhoneTextField
          control={control}
          name="phoneData.dirtyPhoneNumber"
          label={t("tutor-signup:form.phone_number.label")}
          isRequired
          onPhoneNumberChange={(rawPhone, country) => {
            signupForm.setValue("phoneData.rawPhoneNumber", rawPhone);
            signupForm.setValue("phoneData.countryData", country);
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label={t("tutor-signup:form.address_line1.label")}
          control={control}
          name="address_line1"
          placeholder={t("tutor-signup:form.address_line1.placeholder")}
          isRequired
          TextFieldProps={{
            fullWidth: true,
            name: "address_line1",
            autoComplete: "new-address-line1",
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label={t("tutor-signup:form.address_line2.label")}
          control={control}
          name="address_line2"
          placeholder={t("tutor-signup:form.address_line2.placeholder")}
          TextFieldProps={{
            fullWidth: true,
            name: "address_line2",
            autoComplete: "new-address-line2",
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label={t("tutor-signup:form.city.label")}
          control={control}
          name="city"
          placeholder={t("tutor-signup:form.city.placeholder")}
          isRequired
          TextFieldProps={{
            fullWidth: true,
            name: "city",
            autoComplete: "new-city",
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label={t("tutor-signup:form.postal_code.label")}
          control={control}
          name="postal_code"
          placeholder={t("tutor-signup:form.postal_code.placeholder")}
          isRequired
          TextFieldProps={{
            fullWidth: true,
            name: "postal_code",
            autoComplete: "new-postal-code",
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledAutocomplete
          control={control}
          name="country"
          label={t("tutor-signup:form.country.label")}
          options={countriesOptions}
          isRequired
          placeholder={t("tutor-signup:form.country.placeholder")}
        />
      </Grid>
    </Grid>
  );
}
