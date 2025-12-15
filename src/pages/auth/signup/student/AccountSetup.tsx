import { Grid } from "@mui/material";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import type { StudentSignupFormType } from "./schema";

export default function AccountSetup({
  signupForm,
}: {
  signupForm: UseFormReturn<StudentSignupFormType>;
}) {
  const { control } = signupForm;
  const { t } = useTranslation();
  return (
    <Grid container spacing={2} mt={4}>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          control={control}
          name="email"
          label={t("auth:register.form.email")}
          placeholder={t("auth:register.form.email.placeholder")}
          TextFieldProps={{ fullWidth: true, name: "email" }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          control={control}
          name="username"
          label={t("auth:register.form.name")}
          placeholder={t("auth:register.form.name.placeholder")}
          TextFieldProps={{ fullWidth: true, name: "username" }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          control={control}
          name="password"
          label={t("auth:register.form.password")}
          placeholder={t("auth:register.form.password.placeholder")}
          TextFieldProps={{
            fullWidth: true,
            name: "password",
            type: "password",
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          control={control}
          name="confirmPassword"
          label={t("auth:register.form.confirm_password")}
          placeholder={t("auth:register.form.confirm_password.placeholder")}
          TextFieldProps={{
            fullWidth: true,
            name: "confirmPassword",
            type: "password",
          }}
        />
      </Grid>
    </Grid>
  );
}
