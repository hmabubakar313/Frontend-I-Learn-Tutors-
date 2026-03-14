import {
  Box,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  InputLabel,
  Typography,
} from "@mui/material";
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { useTranslation } from "react-i18next";
import { teachingSubjectOptions } from "./config";
import SelectionCheckbox from "./SelectionCheckbox";

interface ControlledTeachingSubjectProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
}

export default function ControlledTeachingSubject<T extends FieldValues>({
  control,
  name,
}: ControlledTeachingSubjectProps<T>) {
  const { t } = useTranslation();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState }) => {
        let hasError = null;

        if (fieldState.invalid && fieldState.error?.message) {
          hasError = {
            message: fieldState.error.message,
          };
        }

        const handleToggle =
          (optionValue: string) => (_event: unknown, checked: boolean) => {
            if (checked) {
              onChange([...(value || []), optionValue]);
            } else {
              onChange((value || []).filter((v) => v !== optionValue));
            }
          };

        return (
          <>
            <InputLabel
              htmlFor={name}
              error={Boolean(hasError)}
              sx={{
                mb: 1,
                color: "#000",
                fontWeight: 500,
                textWrap: "wrap",
                fontSize: 16,
              }}
            >
              {t("tutor-signup:form.teaching_subjects.label")}
              <span style={{ color: "#287C74", fontSize: "1rem" }}> * </span>
            </InputLabel>
            <Box sx={{ maxHeight: 130, overflowY: "auto", mb: 1 }}>
              <FormGroup sx={{ ml: 0.3 }}>
                {teachingSubjectOptions.map((option) => (
                  <FormControlLabel
                    key={option.value}
                    control={
                      <SelectionCheckbox
                        checked={value?.includes(option.value)}
                        onChange={handleToggle(option.value)}
                        accent={option.accent}
                      />
                    }
                    label={
                      <Typography
                        variant="body1"
                        fontSize={14}
                        fontWeight={500}
                      >
                        {t(
                          `tutor-signup:form.teaching_subjects.${option.value}`,
                        )}
                      </Typography>
                    }
                  />
                ))}
              </FormGroup>
            </Box>

            {hasError?.message && (
              <FormHelperText error>{t(hasError.message)}</FormHelperText>
            )}
          </>
        );
      }}
    />
  );
}
