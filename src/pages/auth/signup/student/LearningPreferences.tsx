import {
  Box,
  Button,
  FormHelperText,
  InputLabel,
  Typography,
} from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import EarIcon from "@/assets/icons/ear.svg?react";
import EyeIcon from "@/assets/icons/eye.svg?react";
import HandIcon from "@/assets/icons/hand-full.svg?react";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";
import type { StudentSignupFormType } from "./schema";
import type { LearningPreferenceType } from "./types";

type LearningOptionTypes = {
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  label: string;
  value: LearningPreferenceType;
  bgColor?: string;
  activeColor: string;
};

const learningOptions: LearningOptionTypes[] = [
  {
    icon: EyeIcon,
    label: "register.form.learning_preferences.visual",
    value: "VISUAL",
    bgColor: "#EAF5FF",
    activeColor: "#3685C7",
  },
  {
    icon: EarIcon,
    label: "register.form.learning_preferences.auditory",
    value: "AUDITORY",
    bgColor: "#FEEFE1",
    activeColor: "#FF9F01",
  },
  {
    icon: HandIcon,
    label: "register.form.learning_preferences.kinesthetic",
    value: "KINESTHETIC",
    bgColor: "#F7E5FF",
    activeColor: "#A168BE",
  },
];

export default function LearningPreferences({
  form,
}: {
  form: UseFormReturn<StudentSignupFormType>;
}) {
  const { watch, setValue, getFieldState, formState, trigger } = form;
  const { t } = useTranslation();
  const isMobileScreen = useIsMobileScreen();

  const watchActive = watch("learning_preferences");

  let hasError = null;

  const fieldState = getFieldState("learning_preferences", formState);

  if (fieldState.invalid && fieldState.error?.message) {
    hasError = {
      message: fieldState.error.message,
    };
  }

  return (
    <>
      <InputLabel
        htmlFor="Learning Preferences"
        error={Boolean(hasError)}
        sx={{
          mb: 1,
          color: "#000",
          fontWeight: 500,
          whiteSpace: "normal",
          fontSize: 16,
        }}
      >
        {t("auth:register.form.learning_preferences")}{" "}
        <span style={{ color: "#287C74", fontSize: "1rem" }}> * </span>
      </InputLabel>
      <Box sx={{ display: "flex", gap: "11px", flexWrap: "wrap" }}>
        {learningOptions.map((option) => (
          <Box
            key={option.label}
            {...(isMobileScreen && { sx: { flex: "1" } })}
          >
            <Button
              sx={{
                width: isMobileScreen ? "100%" : 86,
                height: isMobileScreen ? 111 : 86,
                borderRadius: "15px",
                bgcolor: option.bgColor,
                ...(watchActive.includes(option.value) && {
                  border: `2px solid ${option.activeColor}`,
                }),
              }}
              onClick={() => {
                const currentValues = watchActive;
                if (currentValues.includes(option.value)) {
                  setValue(
                    "learning_preferences",
                    currentValues.filter((val) => val !== option.value),
                  );
                } else {
                  setValue("learning_preferences", [
                    ...currentValues,
                    option.value,
                  ]);
                }
                trigger("learning_preferences");
              }}
            >
              <option.icon />
            </Button>
            <Typography
              textAlign="center"
              fontSize={10}
              fontWeight={500}
              mt={0.4}
            >
              {t(`auth:${option.label}`)}
            </Typography>
          </Box>
        ))}
      </Box>

      {hasError && (
        <FormHelperText error sx={{ mt: 1 }}>
          {t(hasError.message)}
        </FormHelperText>
      )}
    </>
  );
}
