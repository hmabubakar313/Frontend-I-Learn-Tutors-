import { Box, Grid, Typography } from "@mui/material";
import { useEffect } from "react";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import ControlledAutocomplete from "@/components/new/Form/ControlledAutocomplete";
import ControlledPhoneTextField from "@/components/new/Form/ControlledPhoneTextField";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import { countriesOptions } from "../config";
import type { ParentSignupFormType } from "./schema";

export default function Profile({
  signupForm,
}: {
  signupForm: UseFormReturn<ParentSignupFormType>;
}) {
  const { control, watch, trigger } = signupForm;
  const { t } = useTranslation();

  const password = watch("password");

  useEffect(() => {
    if (password) {
      trigger("confirm_password");
    }
  }, [password]);

  return (
    <Box>
      <Typography
        variant="h6"
        fontWeight={600}
        fontSize={16}
        mb={2}
        color="#FF9F01"
        textAlign="center"
      >
        {t("parent-signup:parent_info")}
      </Typography>
      <Grid container columnSpacing={1}>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledTextField
            label={t("parent-signup:form.full_name.label")}
            control={control}
            name="username"
            placeholder={t("parent-signup:form.full_name.placeholder")}
            isRequired
            TextFieldProps={{ fullWidth: true, name: "name" }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledTextField
            label={t("parent-signup:form.email.label")}
            control={control}
            name="email"
            placeholder={t("parent-signup:form.email.placeholder")}
            isRequired
            TextFieldProps={{
              fullWidth: true,
              name: "email",
              inputMode: "email",
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledTextField
            label={t("parent-signup:form.password.label")}
            control={control}
            name="password"
            placeholder="********"
            isRequired
            TextFieldProps={{
              fullWidth: true,
              name: "password",
              type: "password",
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledTextField
            label={t("parent-signup:form.confirm_password.label")}
            control={control}
            name="confirm_password"
            placeholder="********"
            isRequired
            TextFieldProps={{
              fullWidth: true,
              name: "confirm_password",
              type: "password",
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledAutocomplete
            label={t("parent-signup:form.country.label")}
            control={control}
            name="country"
            placeholder={t("parent-signup:form.country.placeholder")}
            isRequired
            options={countriesOptions}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledPhoneTextField
            control={control}
            name="phoneData.dirtyPhoneNumber"
            label={t("parent-signup:form.phone_number.label")}
            isRequired
            onPhoneNumberChange={(rawPhone, country) => {
              signupForm.setValue("phoneData.rawPhoneNumber", rawPhone);
              signupForm.setValue("phoneData.countryData", country);
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
