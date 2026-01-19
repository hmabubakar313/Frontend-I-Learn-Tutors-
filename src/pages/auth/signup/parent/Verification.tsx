import { Box, FormControlLabel, Typography } from "@mui/material";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Checkbox from "@/components/new/Form/Checkbox";
import ControlledDropzone from "@/components/new/Form/ControlledDropzone";
import type { ParentSignupFormType } from "./schema";

export default function Verification({
  signupForm,
}: {
  signupForm: UseFormReturn<ParentSignupFormType>;
}) {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    trigger,
    watch,
    formState: { errors },
  } = signupForm;

  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        sx={{
          fontSize: 16,
          fontWeight: 600,
          color: "#FF9F01",
          textAlign: "center",
        }}
      >
        {t("parent-signup:verify_parent_guardian.title")}
      </Typography>

      <Box mt={2}>
        <ControlledDropzone
          control={control}
          name="government_id"
          label={t("parent-signup:form.upload.government_id.label")}
          isRequired
          onDropAccepted={(acceptedFiles) => {
            setValue("government_id", acceptedFiles[0]);
            trigger("government_id");
          }}
        />
        <ControlledDropzone
          control={control}
          name="supporting_document"
          label={t("parent-signup:form.upload.supporting_document.label")}
          isRequired
          onDropAccepted={(acceptedFiles) => {
            setValue("supporting_document", acceptedFiles[0]);
            trigger("supporting_document");
          }}
        />

        <FormControlLabel
          control={
            <Checkbox
              checked={watch("confirm_legal_parent_or_guardian")}
              onChange={(e) => {
                setValue("confirm_legal_parent_or_guardian", e.target.checked);
                trigger("confirm_legal_parent_or_guardian");
              }}
            />
          }
          label={
            <Typography
              sx={{ color: "#6C717A", fontWeight: 500 }}
              fontSize={12}
            >
              {t(
                "parent-signup:verify_parent_guardian.confirm_legal_parent_or_guardian.label",
              )}
            </Typography>
          }
        />

        {errors.confirm_legal_parent_or_guardian && (
          <Typography variant="body2" color="error" mt={1}>
            {t("parent-signup:form.required.confirm_legal_parent_or_guardian")}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
