import {
  Box,
  IconButton,
  InputAdornment,
  InputLabel,
  TextField as MUITextField,
  type TextFieldProps as MUITextFieldProps,
  type SxProps,
  styled,
} from "@mui/material";
import { type ReactNode, useState } from "react";
import { useTranslation } from "react-i18next";
import EyeIcon from "@/assets/icons/password_eye.svg?react";
import EyeOffIcon from "@/assets/icons/password_eye-off.svg?react";
import type { InputFieldError } from "./types";

export interface TextFieldProps extends Omit<MUITextFieldProps, "error"> {
  name: string;
  label?: ReactNode;
  error?: InputFieldError;
  isRequired?: boolean;
  onlyDigits?: boolean;
  maxLength?: number;
  BoxSx?: SxProps;
  showErrorMessage?: boolean;
}

const StyledOutlinedTextField = styled(MUITextField)<{ error?: boolean }>(
  ({ theme, multiline, error }) => ({
    "& .MuiOutlinedInput-root": {
      borderRadius: multiline ? "20px" : "60px",
      fontSize: 14,
      height: multiline ? "auto" : "50px !important",
      boxSizing: "border-box",

      "& .MuiOutlinedInput-input": {
        boxSizing: "border-box",
        height: "100%",

        paddingLeft: multiline ? "6px" : "20px",
        paddingRight: "20px",
      },

      "& fieldset": {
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

export default function TextField({
  label,
  name,
  error,
  isRequired,
  BoxSx,
  showErrorMessage = true,
  onlyDigits,
  maxLength,
  ...props
}: TextFieldProps) {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);

  const invalid = Boolean(error);

  const inputType = props.type;

  const multiline = props.multiline || false;

  return (
    <Box sx={{ mb: 1, ...BoxSx }}>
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

      <StyledOutlinedTextField
        {...props}
        id={name}
        name={name}
        error={invalid}
        helperText={showErrorMessage ? t(error?.message || "") : ""}
        multiline={multiline}
        {...(inputType == "password" && {
          type: showPassword ? "text" : "password",
          slotProps: {
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword((prev) => !prev)}>
                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          },
        })}
        slotProps={{
          htmlInput: {
            ...props.slotProps?.htmlInput,
            ...(onlyDigits && {
              inputMode: "numeric",
              pattern: "[0-9]*",
            }),
            ...(maxLength && { maxLength }),
          },
        }}
        onChange={(e) => {
          let value = e.target.value;

          // ✅ Allow only digits
          if (onlyDigits) {
            value = value.replace(/\D/g, "");
          }

          // ✅ Apply max length
          if (maxLength) {
            value = value.slice(0, maxLength);
          }

          // ✅ update input value (important for UI)
          e.target.value = value;

          // ✅ call original onChange (RHF)
          props.onChange?.(e);
        }}
        onKeyDown={(e) => {
          if (onlyDigits) {
            const allowedKeys = [
              "Backspace",
              "Delete",
              "ArrowLeft",
              "ArrowRight",
              "Tab",
              "Control",
              "Meta",
              "a",
            ];

            if (!/[0-9]/.test(e.key) && !allowedKeys.includes(e.key)) {
              e.preventDefault();
            }
          }

          props.onKeyDown?.(e);
        }}
      />
    </Box>
  );
}
