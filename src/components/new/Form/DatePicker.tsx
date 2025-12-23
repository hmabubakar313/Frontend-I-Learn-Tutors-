import { Box, InputLabel, styled } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  DatePicker as MUIDatePicker,
  type DatePickerProps as MUIDatePickerProps,
} from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";
import CalenderIcon from "@/assets/icons/calendar.svg?react";
import type { InputFieldError } from "./types";
import "dayjs/locale/en";
import "dayjs/locale/ar";
import "dayjs/locale/de";
import { useEffect } from "react";
export interface DatePickerProps extends MUIDatePickerProps {
  name: string;
  label?: React.ReactNode;
  error?: InputFieldError;
  isOptionalLabel?: boolean;
  isRequired?: boolean;
}

const StyledOutlinedDatePicker = styled(MUIDatePicker)<{ error?: boolean }>(
  ({ theme, error }) => ({
    "&.MuiFormControl-root": {
      borderRadius: "60px",

      "& .MuiPickersInputBase-root": {
        height: "50px !important",
        padding: "auto 20px !important",
      },

      "& .MuiPickersSectionList-root": {
        height: 50,
      },

      "& .MuiButtonBase-root": {
        marginRight: -8,
      },

      "& fieldset": {
        borderRadius: "60px",
        borderColor: error ? theme.palette.error.main : "#E7E7E7",
      },
      "&:hover fieldset": {
        borderColor: error
          ? theme.palette.error.main
          : theme.palette.primary.main,
      },
      "&.Mui-focused fieldset": {
        borderColor: error
          ? theme.palette.error.main
          : theme.palette.primary.main,
        borderWidth: 2,
      },
    },
  }),
);

export default function DatePicker({
  label,
  name,
  error,
  isRequired,
  ...props
}: DatePickerProps) {
  const invalid = Boolean(error);
  const { t, i18n } = useTranslation();

  // Dynamically set dayjs locale
  useEffect(() => {
    dayjs.locale(i18n.language); // "en", "ar", "de"
  }, [i18n.language]);

  // Map i18n.language to a dayjs locale
  function getDayjsLocale(lang: string) {
    if (["en", "ar", "de"].includes(lang)) return lang;
    return "en"; // fallback
  }

  const direction = i18n.language === "ar" ? "rtl" : "ltr";

  return (
    <Box sx={{ mb: 1 }}>
      {label && (
        <InputLabel
          htmlFor={name}
          error={invalid}
          sx={{
            mb: "10px",
            color: "#000",
            fontWeight: 500,
            textWrap: "wrap",
            fontSize: 16,
          }}
        >
          {label}
          {isRequired && (
            <span style={{ color: "#287C74", fontSize: "1rem" }}> * </span>
          )}
        </InputLabel>
      )}
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        adapterLocale={getDayjsLocale(i18n.language)}
      >
        <StyledOutlinedDatePicker
          {...props}
          format="DD-MM-YYYY"
          slots={{
            openPickerIcon: CalenderIcon,
          }}
          error={invalid}
          slotProps={{
            textField: {
              fullWidth: true,
              error: invalid,
              helperText: t(error?.message || ""),
              inputProps: {
                dir: direction,
                style: {
                  textAlign: "right",
                  // textAlign: direction === "rtl" ? "right" : "left",
                },
              },
            },
            desktopPaper: {
              dir: direction,
            },
            mobilePaper: {
              dir: direction,
            },
          }}
        />
      </LocalizationProvider>
    </Box>
  );
}
