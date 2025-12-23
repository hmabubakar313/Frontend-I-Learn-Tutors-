import {
  Box,
  Button,
  FormHelperText,
  InputLabel,
  Typography,
} from "@mui/material";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import InPersonIcon from "@/assets/icons/in_person.png";
import BothIcon from "@/assets/icons/internet.png";
import LaptopIcon from "@/assets/icons/laptop.png";
import type { TutorSignupFormType } from "./schema";

type TeachingModeTypes = "ONLINE" | "IN_PERSON" | "BOTH";

type TeachingModeOptionTypes = {
  icon: string;
  label: string;
  value: TeachingModeTypes;
  bgColor?: string;
  activeColor: string;
};

const teachingModeOption: TeachingModeOptionTypes[] = [
  {
    icon: LaptopIcon,
    label: "form.teaching_mode.online.label",
    value: "ONLINE",
    bgColor: "#EAF5FF",
    activeColor: "#3685C7",
  },
  {
    icon: InPersonIcon,
    label: "form.teaching_mode.in_person.label",
    value: "IN_PERSON",
    bgColor: "#FEEFE1",
    activeColor: "#FF9F01",
  },
  {
    icon: BothIcon,
    label: "form.teaching_mode.both.label",
    value: "BOTH",
    bgColor: "#F7E5FF",
    activeColor: "#A168BE",
  },
];

export default function TeachingMode({
  form,
}: {
  form: UseFormReturn<TutorSignupFormType>;
}) {
  const { watch, setValue, getFieldState, formState, trigger } = form;
  const { t } = useTranslation();

  const watchActive = watch("teaching_mode");

  let hasError = null;

  const fieldState = getFieldState("teaching_mode", formState);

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
        {t("tutor-signup:form.teaching_mode.label")}
        <span style={{ color: "#287C74", fontSize: "1rem" }}> * </span>
      </InputLabel>
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        {teachingModeOption.map((option) => (
          <Box key={option.label}>
            <Button
              sx={{
                width: 86,
                height: 86,
                borderRadius: "15px",
                bgcolor: option.bgColor,
                ...(watchActive == option.value && {
                  border: `2px solid ${option.activeColor}`,
                }),
              }}
              onClick={() => {
                setValue("teaching_mode", option.value);
                trigger("teaching_mode");
              }}
            >
              <img
                src={option.icon}
                alt={t(`tutor-signup:${option.label}`)}
                width={36}
                height={53}
              />
            </Button>
            <Typography
              textAlign="center"
              fontSize={10}
              fontWeight={500}
              mt={0.4}
            >
              {t(`tutor-signup:${option.label}`)}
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
