import MUIBreadcrumbs, {
  type BreadcrumbsProps,
} from "@mui/material/Breadcrumbs";
import type { SxProps, Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

export type BreadcrumbItem = {
  label?: string;
  labelKey?: string;
  sx?: SxProps<Theme>;
};

export type AppBreadcrumbsProps = Omit<BreadcrumbsProps, "children"> & {
  items: BreadcrumbItem[];
  sx?: SxProps<Theme>;
  itemSx?: SxProps<Theme>;
  currentSx?: SxProps<Theme>;
};

export default function Breadcrumbs({
  items,
  sx,
  itemSx,
  currentSx,
  ...muiProps
}: AppBreadcrumbsProps) {
  const { t } = useTranslation();

  return (
    <MUIBreadcrumbs
      separator={
        <Typography color="#111111" fontSize={28} fontWeight={600}>
          {">"}
        </Typography>
      }
      sx={{
        whiteSpace: "nowrap",
        overflow: "hidden",
        ...sx,
      }}
      {...muiProps}
    >
      {items.map((item, idx) => {
        const label = item.labelKey ? t(item.labelKey) : (item.label ?? "");

        return (
          <Typography
            key={`${item.labelKey ?? item.label ?? "crumb"}-${idx}`}
            color="#111111"
            fontSize={28}
            fontWeight={600}
          >
            {label}
          </Typography>
        );
      })}
    </MUIBreadcrumbs>
  );
}
