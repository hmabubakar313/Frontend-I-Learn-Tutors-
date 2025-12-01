import type { AlertProps, SnackbarProps } from "@mui/material";

export interface SnackbarOptions extends SnackbarProps {
  AlertProps?: AlertProps;
}
