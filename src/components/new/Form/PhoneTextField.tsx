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

          "& .arrow": {
            display: "none",
          },

          "&::after": {
            content: '""',
            position: "absolute",
            top: "50%",
            transform: "translateY(-50%)",
            width: 12,
            height: 7,
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23287C74' stroke-width='1.7' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",

            backgroundRepeat: "no-repeat",
            backgroundSize: "contain",
            ...(isRTL ? { left: 32 } : { right: -4 }),
          },

          ...(isRTL && {
            "& .flag": {
              left: 10,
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
        // prefix="+"
        enableSearch
        // countryCodeEditable={false}
        // inputProps={{ id: name, placeholder: "+44 7123 456789" }}
        {...props}
      />
      {error?.message ? (
        <FormHelperText error>{t(error.message)}</FormHelperText>
      ) : null}
    </Box>
  );
}
