import {
  Box,
  InputLabel,
  TextField as MUITextField,
  type TextFieldProps as MUITextFieldProps,
  styled,
} from "@mui/material";
import type { ReactNode } from "react";
import type { InputFieldError } from "./types";

export interface TextFieldProps extends Omit<MUITextFieldProps, "error"> {
  name: string;
  label?: ReactNode;
  error?: InputFieldError;
  isRequired?: boolean;
}

const StyledOutlinedTextField = styled(MUITextField)<{ error?: boolean }>(
  ({ theme, error }) => ({
    "& .MuiOutlinedInput-root": {
      borderRadius: "60px",
      fontSize: 14,
      height: "50px !important",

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
  ...props
}: TextFieldProps) {
  const invalid = Boolean(error);

  return (
    <Box sx={{ mb: 1 }}>
      {label && (
        <InputLabel
          htmlFor={name}
          error={invalid}
          sx={{
            mb: 1,
            color: "#000",
            fontWeight: 500,
            textWrap: "wrap",
            fontSize: 16,
          }}
        >
          {label}
          {isRequired && (
            <span style={{ color: "red", fontSize: "1rem" }}> * </span>
          )}
        </InputLabel>
      )}

      <StyledOutlinedTextField
        id={name}
        name={name}
        error={invalid}
        {...props}
      />
    </Box>
  );
}
