import { Grid } from "@mui/material";
import type { UseFormReturn } from "react-hook-form";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import type { SignupFormType } from "./schema";

export default function AccountSetup({
  signupForm,
}: {
  signupForm: UseFormReturn<SignupFormType>;
}) {
  const { control } = signupForm;
  return (
    <Grid container spacing={2} mt={4}>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          control={control}
          name="email"
          label="Email"
          TextFieldProps={{ fullWidth: true, name: "email" }}
        />
        {/* Other form fields can go here */}
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          control={control}
          name="username"
          label="Name"
          TextFieldProps={{ fullWidth: true, name: "username" }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          control={control}
          name="password"
          label="Password"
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
          label="Confirm Password"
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
