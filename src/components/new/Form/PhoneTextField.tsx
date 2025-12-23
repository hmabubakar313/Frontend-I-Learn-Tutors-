import { Box, FormHelperText, InputLabel, styled } from "@mui/material";
import type { ComponentProps, ReactNode } from "react";
import { useTranslation } from "react-i18next";
import PhoneInput from "react-phone-input-2";
import type { InputFieldError } from "./types";

interface PhoneInputProps
  extends Omit<ComponentProps<typeof StyledPhoneInput>, "error"> {
  name: string;
  label: ReactNode;
  error?: InputFieldError;
  isRequired?: boolean;
}

const StyledPhoneInput = styled(PhoneInput)<{ error?: boolean }>(
  ({ theme, error }) => {
    const { i18n } = useTranslation();

    const isRTL = i18n.language == "ar";

    return {
      "&.react-tel-input": {
        border: "1px solid",
        borderColor: error ? theme.palette.error.main : "#E7E7E7",
        borderRadius: "60px",
      },

      "&.react-tel-input:hover": {
        borderColor: error
          ? theme.palette.error.main
          : theme.palette.primary.main,
      },

      "& .form-control": {
        width: "100%",
        paddingTop: 1.5,
        paddingBottom: 1.5,
        borderRadius: "60px",
        height: "50px",
        border: "none",
        backgroundColor: "transparent",
        textAlign: isRTL ? "left" : "left",
        ...(isRTL
          ? {
              paddingLeft: "50px",
            }
          : {
              paddingRight: "50px",
            }),
      },

      "& .flag-dropdown": {
        border: "none",

        borderRadius: "60px 0px 0px 60px",
        backgroundColor: "transparent",

        "& .selected-flag": {
          border: "none",
          borderRadius: "60px 0px 0px 60px",
          backgroundColor: "transparent",

          ...(isRTL && {
            "& .flag": {
              left: 10,
              "& .arrow": {
                left: 22,
              },
            },
          }),
        },

        "&.open": {
          borderRadius: isRTL ? "0px 0px 60px 0px" : "60px 0px 0px 0px",
          backgroundColor: "transparent",
          "& .selected-flag": {
            border: "none",
            borderRadius: isRTL ? "0px 0px 60px 0px" : "60px 0px 0px 0px",
            backgroundColor: "transparent",
          },
        },

        "&:hover": {
          borderRadius: isRTL ? "0px 60px 60px 0px" : "60px 0px 0px 60px",
          backgroundColor: "transparent",
        },
      },
    };
  },
);

export default function PhoneTextField({
  name,
  label,
  error,
  isRequired,
  ...props
}: PhoneInputProps) {
  const { t } = useTranslation();
  const invalid = Boolean(error);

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
      <StyledPhoneInput
        error={invalid}
        country="gb"
        prefix="+"
        enableSearch
        inputProps={{ id: name }}
        {...props}
      />
      {error?.message ? (
        <FormHelperText error>{t(error.message)}</FormHelperText>
      ) : null}
    </Box>
  );
}
