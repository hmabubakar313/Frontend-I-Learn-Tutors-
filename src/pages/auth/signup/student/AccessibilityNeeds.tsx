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
import AbcdIcon from "@/assets/icons/abcd.svg?react";
import BookIcon from "@/assets/icons/book.svg?react";
import HandIcon from "@/assets/icons/hand.svg?react";
import PuzzleIcon from "@/assets/icons/puzzle.svg?react";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";
import type { StudentSignupFormType } from "./schema";
import type { AccessibilityNeedType } from "./types";

type AccessibilityOptionTypes = {
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  label: string;
  value: AccessibilityNeedType;
  bgColor?: string;
  activeColor: string;
};

const accessibilityOptions: AccessibilityOptionTypes[] = [
  {
    icon: HandIcon,
    label: "register.form.accessibility_needs.bsl",
    value: "BSL",
    bgColor: "#FEE1E1",
    activeColor: "#F8201D",
  },
  {
    icon: BookIcon,
    label: "register.form.accessibility_needs.braille",
    value: "BRAILLE",
    bgColor: "#FEEFE1",
    activeColor: "#FF9F01",
  },
  {
    icon: AbcdIcon,
    label: "register.form.accessibility_needs.dyslexia_font",
    value: "DYSLEXIA_FONT",
    bgColor: "#F7E5FF",
    activeColor: "#A168BE",
  },
  {
    icon: PuzzleIcon,
    label: "register.form.accessibility_needs.autism_friendly",
    value: "AUTISM_FRIENDLY",
    bgColor: "#D3F9D8",
    activeColor: "#287C74",
  },
];

export default function AccessibilityNeeds({
  form,
}: {
  form: UseFormReturn<StudentSignupFormType>;
}) {
  const { watch, setValue, getFieldState, formState, trigger } = form;
  const { t } = useTranslation();
  const isMobileScreen = useIsMobileScreen();

  const watchActive = watch("accessibility_needs");

  let hasError = null;

  const fieldState = getFieldState("accessibility_needs", formState);
  if (fieldState.invalid && fieldState.error?.message) {
    hasError = {
      message: fieldState.error.message,
    };
  }

  return (
    <>
      <InputLabel
        htmlFor={hasError ? "accessibility-needs-error" : undefined}
        error={!!hasError}
        sx={{
          mb: 1,
          color: "#000",
          fontWeight: 500,
          textWrap: "wrap",
          fontSize: 16,
        }}
      >
        {t("auth:register.form.accessibility_needs")}{" "}
        <span style={{ color: "#287C74", fontSize: "1rem" }}> * </span>
      </InputLabel>
      <Box sx={{ display: "flex", gap: "11px", flexWrap: "wrap" }}>
        {accessibilityOptions.map((option) => (
          <Box
            key={option.label}
            {...(isMobileScreen && { sx: { flex: "1" } })}
          >
            <Button
              sx={{
                width: isMobileScreen ? "100%" : 86,
                height: isMobileScreen ? 80 : 86,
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
                    "accessibility_needs",
                    currentValues.filter((val) => val !== option.value),
                  );
                } else {
                  setValue("accessibility_needs", [
                    ...currentValues,
                    option.value,
                  ]);
                }
                trigger("accessibility_needs");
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
