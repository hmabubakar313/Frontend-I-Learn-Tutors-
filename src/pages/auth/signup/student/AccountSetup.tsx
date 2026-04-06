import { Grid } from "@mui/material";
import { useEffect } from "react";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import PasswordStrength from "../../PasswordStrength";
import type { StudentSignupFormType } from "./schema";

export default function AccountSetup({
  signupForm,
}: {
  signupForm: UseFormReturn<StudentSignupFormType>;
}) {
  const { control, watch, trigger } = signupForm;
  const { t } = useTranslation();

  const password = watch("password");

  useEffect(() => {
    trigger("confirm_password");
  }, [password]);

  return (
    <Grid container columnSpacing={1} rowSpacing={0.5} mt={4}>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          control={control}
          name="email"
          label={t("auth:form.email")}
          isRequired
          placeholder={t("auth:form.email.placeholder")}
          TextFieldProps={{
            fullWidth: true,
            name: "email",
            inputMode: "email",
            autoComplete: "new-email",
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          control={control}
          name="username"
          label={t("auth:form.name")}
          placeholder={t("auth:form.name.placeholder")}
          TextFieldProps={{ fullWidth: true, name: "username", disabled: true }}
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
            autoComplete: "off",
          }}
        />
        <PasswordStrength password={signupForm.watch("password")} />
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
            autoComplete: "off",
          }}
        />
      </Grid>
    </Grid>
  );
}
