import {
  Box,
  Button,
  Card,
  type SxProps,
  Typography,
  useTheme,
} from "@mui/material";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

export default function LanguageWorksheetCard({
  flagImage,
  language,
  dueDate,
  sx,
}: {
  flagImage: string;
  language: ReactNode;
  dueDate?: ReactNode;
  sx?: SxProps;
}) {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Card
      sx={{
        height: "272px",
        boxShadow: "none",
        borderRadius: "40px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px",
        ...sx,
      }}
    >
      <Box sx={{ textAlign: "center" }}>
        <Box
          sx={{
            flex: 1,
            width: "100%",
            overflow: "hidden",
            borderRadius: "10px",
          }}
        >
          <img
            src={flagImage}
            alt={language?.toString() || "visual learning"}
          />
        </Box>

        <Box sx={{ justifySelf: "center" }} mt={1}>
          {language}
        </Box>
        <Typography variant="body2">Due: {dueDate}</Typography>
      </Box>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Button
          fullWidth
          variant="contained"
          sx={{
            textTransform: "none",
            height: "42px",
            borderRadius: "60px",
            boxShadow: "none",
            bgcolor: theme.palette.button.secondary,
            borderBottom: `1px solid #B87C1A`,
            "&:hover": {
              bgcolor: theme.palette.button.secondary,
              boxShadow: "none",
            },
          }}
        >
          {t("language-worksheet:language_workseet_button.download")}
        </Button>
        <Button
          fullWidth
          variant="contained"
          sx={{
            textTransform: "none",
            height: "42px",
            boxShadow: "none",
            borderRadius: "60px",
            bgcolor: theme.palette.button.primary,
            borderBottom: `1px solid #144541`,
            "&:hover": {
              bgcolor: theme.palette.button.primary,
              boxShadow: "none",
            },
          }}
        >
          {t("language-worksheet:language_workseet_button.practice")}
        </Button>
      </Box>
    </Card>
  );
}
