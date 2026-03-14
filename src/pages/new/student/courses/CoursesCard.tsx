import {
  Box,
  Button,
  Card,
  type SxProps,
  type Theme,
  useTheme,
} from "@mui/material";
import type React from "react";
import { useTranslation } from "react-i18next";
import Typography from "@/pages/landing/Typography";

type CoursesCardProps = {
  icon: React.ReactNode;
  label: React.ReactNode;
  sub_label: React.ReactNode;
  sx?: SxProps;
  btn_bg?: keyof Theme["palette"]["keystage"];
};

const CoursesCard = ({
  icon,
  label,
  sub_label,
  sx,
  btn_bg,
}: CoursesCardProps) => {
  const theme = useTheme();
  const { t } = useTranslation(["courses"]);

  return (
    <Card
      sx={{
        height: "181px",
        boxShadow: "none",
        borderRadius: "40px",
        display: "flex",
        justifyContent: "space-between",
        padding: "20px",
        ...sx,
      }}
    >
      <Box
        sx={{
          display: "flex",
          maxWidth: "220px",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <Typography> {label}</Typography>
          <Typography variant="body2">{sub_label}</Typography>
        </Box>
        <Button
          fullWidth
          variant="contained"
          sx={{
            textTransform: "none",
            height: "42px",
            borderRadius: "60px",
            boxShadow: "none",
            bgcolor: btn_bg ? theme.palette.keystage[btn_bg] : undefined,
            width: "140px",
            "&:hover": {
              bgcolor: btn_bg ? theme.palette.keystage[btn_bg] : undefined,
              boxShadow: "none",
            },
          }}
        >
          {t("courses:button.start")}
        </Button>
      </Box>
      <Box>{icon}</Box>
    </Card>
  );
};

export default CoursesCard;
