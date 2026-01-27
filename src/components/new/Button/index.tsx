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
  return variant == "contained" ? (
    <StyledContainedButton disabled={props.isLoading} {...props}>
      {props.isLoading ? <CircularProgress size="small" /> : label}
    </StyledContainedButton>
  ) : variant == "outlined" ? (
    <StyledOutlinedButton disabled={props.isLoading} {...props}>
      {props.isLoading ? <CircularProgress size="small" /> : label}
    </StyledOutlinedButton>
  ) : (
    <MUIButton disabled={props.isLoading} {...props}>
      {props.isLoading ? <CircularProgress size="small" /> : label}
    </MUIButton>
  );
}
