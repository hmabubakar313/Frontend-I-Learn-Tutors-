import type { ButtonProps as MUIButtonProps } from "@mui/material";
import { CircularProgress, Button as MUIButton } from "@mui/material";
import type { ReactNode } from "react";
import StyledContainedButton from "./StyledContainedButton";
import StyledOutlinedButton from "./StyledOutlinedButton";

interface ButtonProps extends MUIButtonProps {
  isLoading?: boolean;
  label: ReactNode;
}

export default function Button({ variant, label, ...props }: ButtonProps) {
  const isDisabled = Boolean(props.disabled || props.isLoading);

  return variant == "contained" ? (
    <StyledContainedButton disabled={isDisabled} {...props}>
      {props.isLoading ? (
        <CircularProgress color="inherit" size="2rem" />
      ) : (
        label
      )}
    </StyledContainedButton>
  ) : variant == "outlined" ? (
    <StyledOutlinedButton disabled={isDisabled} {...props}>
      {props.isLoading ? (
        <CircularProgress color="inherit" size="2rem" />
      ) : (
        label
      )}
    </StyledOutlinedButton>
  ) : (
    <MUIButton disabled={isDisabled} {...props}>
      {props.isLoading ? (
        <CircularProgress color="inherit" size="2rem" />
      ) : (
        label
      )}
    </MUIButton>
  );
}
