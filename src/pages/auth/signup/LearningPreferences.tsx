import {
  Box,
  Button,
  FormHelperText,
  InputLabel,
  Typography,
} from "@mui/material";
import type { FunctionComponent, SVGProps } from "react";
import type { UseFormReturn } from "react-hook-form";
import EarIcon from "@/assets/icons/ear.svg?react";
import EyeIcon from "@/assets/icons/eye.svg?react";
import HandIcon from "@/assets/icons/hand-full.svg?react";
import type { SignupFormType } from "./schema";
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
    label: "Visual",
    value: "VISUAL",
    bgColor: "#EAF5FF",
    activeColor: "#3685C7",
  },
  {
    icon: EarIcon,
    label: "Auditory",
    value: "AUDITORY",
    bgColor: "#FEEFE1",
    activeColor: "#FF9F01",
  },
  {
    icon: HandIcon,
    label: "Kinesthetic",
    value: "KINESTHETIC",
    bgColor: "#F7E5FF",
    activeColor: "#A168BE",
  },
];

export default function LearningPreferences({
  form,
}: {
  form: UseFormReturn<SignupFormType>;
}) {
  const { watch, setValue, getFieldState, formState, trigger } = form;

  const watchActive = watch("learningPreferences");

  let hasError = null;

  const fieldState = getFieldState("learningPreferences", formState);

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
        Learning Preferences
      </InputLabel>
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        {learningOptions.map((option) => (
          <Box key={option.label}>
            <Button
              sx={{
                width: 86,
                height: 86,
                borderRadius: "15px",
                bgcolor: option.bgColor,
                ...(option.value === watchActive && {
                  border: `2px solid ${option.activeColor}`,
                }),
              }}
              onClick={() => {
                setValue("learningPreferences", option.value);
                trigger("learningPreferences");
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
              {option.label}
            </Typography>
          </Box>
        ))}
      </Box>

      {hasError && (
        <FormHelperText error sx={{ mt: 1 }}>
          {hasError.message}
        </FormHelperText>
      )}
    </>
  );
}
