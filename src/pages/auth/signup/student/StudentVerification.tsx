import { Box } from "@mui/material";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import ControlledDropzone from "@/components/new/Form/ControlledDropzone";
import type { InputFieldError } from "@/components/new/Form/types";
import FilePreview from "../FilePreview";
import ProfileUpload from "../ProfileUpload";
import ConditionAndPoliciesCheckboxes from "./ConditionAndPoliciesCheckboxes";
import type { StudentSignupFormType } from "./schema";

interface StudentVerificationProps {
  signupForm: UseFormReturn<StudentSignupFormType>;
}

export default function StudentVerification({
  signupForm,
}: StudentVerificationProps) {
  const { t } = useTranslation();

  return (
    <Box mt={4}>
      <ProfileUpload
        onDropAccepted={(acceptedFile) => {
          signupForm.setValue("profile_picture", acceptedFile);
          signupForm.trigger("profile_picture");
        }}
        error={signupForm.formState.errors.profile_picture as InputFieldError}
      />

      {signupForm.watch("profile_picture") && (
        <FilePreview
          imageFile={signupForm.watch("profile_picture") as File}
          onClear={() => {
            signupForm.setValue("profile_picture", null);
            signupForm.trigger("profile_picture");
          }}
        />
      )}
      <Box mt={1}>
        <ControlledDropzone
          control={signupForm.control}
          name="government_id"
          label={t("auth:register.form.upload.government.id")}
          isRequired
          onDropAccepted={(acceptedFiles) => {
            signupForm.setValue("government_id", acceptedFiles[0]);
            signupForm.trigger("government_id");
          }}
        />
      </Box>

      <ConditionAndPoliciesCheckboxes signupForm={signupForm} />
    </Box>
  );
}
