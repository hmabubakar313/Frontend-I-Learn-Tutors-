import { Grid } from "@mui/material";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import ControlledAutocomplete from "@/components/new/Form/ControlledAutocomplete";
import ControlledDropzone from "@/components/new/Form/ControlledDropzone";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import ControlledAgeGroup from "./ControlledAgeGroup";
import ControlledOtherCertification from "./ControlledOtherCertification";
import ControlledTeachingSubject from "./ControlledTeachingSubject";
import { qualificationOptions } from "./config";
import type { TutorSignupFormType } from "./schema";

export default function TeachingAndProfile({
  signupForm,
}: {
  signupForm: UseFormReturn<TutorSignupFormType>;
}) {
  const { control, setValue, trigger } = signupForm;

  const { t } = useTranslation();

  return (
    <Grid container spacing="13px" sx={{ width: "100%" }}>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          control={control}
          name="experience_years"
          label={t("tutor-signup:form.experience_years.label")}
          placeholder={t("tutor-signup:form.experience_years.placeholder")}
          isRequired
          TextFieldProps={{
            fullWidth: true,
            name: "experience_years",
            inputMode: "numeric",
            type: "number",
          }}
        />
        <ControlledTextField
          control={control}
          name="bio"
          label={t("tutor-signup:form.bio.label")}
          placeholder={t("tutor-signup:form.bio.placeholder")}
          isRequired
          TextFieldProps={{
            fullWidth: true,
            name: "bio",
            multiline: true,
            minRows: 5,
            maxRows: 5,
          }}
        />

        <ControlledDropzone
          control={control}
          name="cv"
          label={t("tutor-signup:form.upload.cv.label")}
          isRequired
          DropzoneProps={{
            accept: {
              "application/pdf": [".pdf"],
              "application/msword": [".doc", ".docx"],
            },
          }}
          onDropAccepted={(accepted) => {
            setValue("cv", accepted[0]);
            trigger("cv");
          }}
        />
        <ControlledDropzone
          control={control}
          name="certificate"
          label={t("tutor-signup:form.teaching_certificate.label")}
          DropzoneProps={{
            accept: { "application/pdf": [".pdf"] },
          }}
          onDropAccepted={(accepted) => {
            setValue("certificate", accepted[0]);
            trigger("certificate");
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledAutocomplete
          control={control}
          name="qualification"
          label={t("tutor-signup:form.qualification.label")}
          placeholder={t("tutor-signup:form.qualification.placeholder")}
          isRequired
          options={qualificationOptions}
        />

        <ControlledOtherCertification
          control={control}
          name="other_certifications"
        />
        <ControlledTeachingSubject control={control} name="teaching_subjects" />

        <ControlledAgeGroup control={control} name="age_group" />
      </Grid>
    </Grid>
  );
}
