import {
  Typography as MUITypography,
  type TypographyProps as MUITypographyProps,
} from "@mui/material";
import type { PropsWithChildren } from "react";
import { useTranslation } from "react-i18next";

interface TypographyProps extends MUITypographyProps {
  light?: boolean;
}

export default function Typography(props: PropsWithChildren<TypographyProps>) {
  const { i18n } = useTranslation();

  return (
    <MUITypography
      fontWeight={props.light ? 600 : 700}
      {...props}
      sx={{
        color: props.light ? "#767676" : "#0D1216",
        fontFamily:
          i18n.language == "ar"
            ? "Noto Sans Arabic, sans-serif"
            : "Nunito, sans-serif",
        ...props.sx,
      }}
    >
      {props.children}
    </MUITypography>
  );
}
