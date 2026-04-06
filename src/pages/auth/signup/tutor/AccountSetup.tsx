import { Box, Grid } from "@mui/material";
import { useEffect } from "react";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import PasswordStrength from "../../PasswordStrength";
import type { TutorSignupFormType } from "./schema";

export default function AccountSetup({
  signupForm,
}: {
  signupForm: UseFormReturn<TutorSignupFormType>;
}) {
  const { control, watch, trigger } = signupForm;
  const { t } = useTranslation();

  const password = watch("password");

  useEffect(() => {
    trigger("confirm_password");
  }, [password]);

  return (
    <Box>
      <Grid container spacing="10px">
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledTextField
            control={control}
            name="email"
            label={t("auth:form.email")}
            placeholder={t("auth:form.email.placeholder")}
            TextFieldProps={{ fullWidth: true, name: "email", disabled: true }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledTextField
            control={control}
            name="username"
            label={t("auth:form.name")}
            placeholder={t("auth:form.name.placeholder")}
            TextFieldProps={{
              fullWidth: true,
              name: "username",
              disabled: true,
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledTextField
            control={control}
            name="password"
            label={t("auth:form.password")}
            placeholder={t("auth:form.password.placeholder")}
            isRequired
            TextFieldProps={{
              fullWidth: true,
              name: "password",
              type: "password",
            }}
          />
          <PasswordStrength password={password} />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledTextField
            control={control}
            name="confirm_password"
            label={t("auth:form.confirm_password")}
            placeholder={t("auth:form.confirm_password.placeholder")}
            isRequired
            TextFieldProps={{
              fullWidth: true,
              name: "confirm_password",
              type: "password",
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
