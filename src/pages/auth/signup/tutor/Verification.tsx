import { Box, Grid } from "@mui/material";
import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Button from "@/components/new/Button";
import ControlledDatePicker from "@/components/new/Form/ControlledDatePicker";
import ControlledDropzone from "@/components/new/Form/ControlledDropzone";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import type { InputFieldError } from "@/components/new/Form/types";
// import SignaturePad from "@/components/new/SignaturePad";
import FilePreview from "../FilePreview";
import ProfileUpload from "../ProfileUpload";
import ConditionAndPoliciesCheckboxes from "./ConditionAndPoliciesCheckboxes";
import SignaturePadModal from "./SignaturePadModal";
import type { TutorSignupFormType } from "./schema";

export default function Verification({
  signupForm,
}: {
  signupForm: UseFormReturn<TutorSignupFormType>;
}) {
  const { setValue, trigger, watch, control } = signupForm;
  const { t } = useTranslation();
  const [isSignaturePadOpen, setIsSignaturePadOpen] = useState(false);

  return (
    <Box>
      <ProfileUpload
        onDropAccepted={(acceptedFile) => {
          setValue("profile_picture", acceptedFile);
          trigger("profile_picture");
        }}
        error={signupForm.formState.errors.profile_picture as InputFieldError}
      />

      {watch("profile_picture") && (
        <FilePreview
          imageFile={watch("profile_picture") as File}
          onClear={() => {
            setValue("profile_picture", null);
            trigger("profile_picture");
          }}
        />
      )}

      <Grid container columnSpacing="13px" mt={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledDropzone
            control={control}
            name="government_id"
            label={t("tutor-signup:form.upload.government_id.label")}
            isRequired
            onDropAccepted={(acceptedFiles) => {
              setValue("government_id", acceptedFiles[0]);
              trigger("government_id");
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledDropzone
            control={control}
            name="dbs_check"
            label={t("tutor-signup:form.upload.dbs_check.label")}
            isRequired
            onDropAccepted={(acceptedFiles) => {
              setValue("dbs_check", acceptedFiles[0]);
              trigger("dbs_check");
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledDatePicker
            control={control}
            name="dbs_issue_date"
            label={t("tutor-signup:form.dbs_issue_date.label")}
            isRequired
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ControlledTextField
            control={control}
            name="certificate_number"
            label={t("tutor-signup:form.certificate_number.label")}
            placeholder={t("tutor-signup:form.certificate_number.placeholder")}
            isRequired
            TextFieldProps={{ fullWidth: true, name: "certificate_number" }}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <ControlledTextField
            control={control}
            name="dbs_reason"
            label={t("tutor-signup:form.why_dbs_required.label")}
            placeholder={t("tutor-signup:form.why_dbs_required.placeholder")}
            isRequired
            TextFieldProps={{
              fullWidth: true,
              name: "dbs_reason",
              multiline: true,
              minRows: 3,
              maxRows: 3,
            }}
          />
        </Grid>
      </Grid>
      <Button
        label="Add Signature"
        onClick={() => setIsSignaturePadOpen(true)}
        variant="contained"
      />
      {signupForm.formState.errors.signature && (
        <Box color="error.main" mt={1}>
          {signupForm.formState.errors.signature.message &&
            t(signupForm.formState.errors.signature.message)}
        </Box>
      )}
      <br />
      {/* Preview */}
      {signupForm.watch("signature") && (
        <Box
          component="img"
          src={signupForm.watch("signature")}
          alt="Signature preview"
          sx={{
            width: "100%",
            maxWidth: 360,
            height: 240,
            border: "1px solid #eee",
            borderRadius: 2,
            bgcolor: "#fff",
            mt: "20px",
          }}
        />
      )}
      <ConditionAndPoliciesCheckboxes signupForm={signupForm} />
      <SignaturePadModal
        isOpen={isSignaturePadOpen}
        onClose={() => setIsSignaturePadOpen(false)}
        onSave={(imgUrl) => {
          signupForm.setValue("signature", imgUrl);
          trigger("signature");
        }}
      />
    </Box>
  );
}
