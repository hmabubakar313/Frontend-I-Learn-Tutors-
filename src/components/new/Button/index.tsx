import type { ButtonProps as MUIButtonProps } from "@mui/material";
import { Button as MUIButton } from "@mui/material";
import type { ReactNode } from "react";
import StyledContainedButton from "./StyledContainedButton";
import StyledOutlinedButton from "./StyledOutlinedButton";

interface ButtonProps extends MUIButtonProps {
  label: ReactNode;
}

export default function Button({ variant, label, ...props }: ButtonProps) {
  return variant == "contained" ? (
    <StyledContainedButton {...props}>{label}</StyledContainedButton>
  ) : variant == "outlined" ? (
    <StyledOutlinedButton {...props}>{label}</StyledOutlinedButton>
  ) : (
    <MUIButton {...props}>{label}</MUIButton>
  );
}
