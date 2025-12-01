import { Grid } from "@mui/material";
import type { UseFormReturn } from "react-hook-form";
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

  return (
    <Grid container mt={4} spacing={2}>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label="Full Name"
          control={control}
          name="name"
          placeholder="John Doe"
          TextFieldProps={{ fullWidth: true, name: "name" }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledDatePicker
          control={control}
          name="dob"
          label="Date of Birth"
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledAutocomplete
          control={control}
          name="stage"
          label="Keystage"
          options={keyStageOptions}
          placeholder="Stage 1"
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label="School Name"
          control={control}
          name="schoolName"
          placeholder="St. Mary high school"
          TextFieldProps={{ fullWidth: true, name: "schoolName" }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <AccessibilityNeeds
          form={signupForm}
          // error={signupForm.formState.errors?.accessibilityNeed}
          // active={signupForm.watch("accessibilityNeed") ?? undefined}
          // onSelect={(value) => signupForm.setValue("accessibilityNeed", value)}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <LearningPreferences form={signupForm} />
      </Grid>
    </Grid>
  );
}
