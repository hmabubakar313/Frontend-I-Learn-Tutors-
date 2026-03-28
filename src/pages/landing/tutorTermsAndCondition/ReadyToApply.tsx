import { Box, Button, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

const ReadyToApply = () => {
  const { t } = useTranslation(["landing"]);
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
        flexDirection: "column",
        background: "linear-gradient(90deg, #3B82F6 0%, #22C55E 100%)",
        color: "white",
        p: 2,
        borderRadius: "12px",
      }}
    >
      <Typography fontSize={14} fontWeight={700}>
        {t("landing:footer.work-with-us.ready-to-apply.title")}
      </Typography>
      <Typography fontSize={14} fontWeight={400}>
        {t("landing:footer.work-with-us.ready-to-apply.description")}
      </Typography>
      <Button
        variant="contained"
        sx={{
          color: "#2563EB",
          fontSize: "14px",
          fontWeight: 700,
          bgcolor: "white",
          px: 3,
          py: 1.5,
          borderRadius: "12px",
          "&:hover": { bgcolor: "#f0f0f0" },
        }}
      >
        {t("landing:footer.work-with-us.ready-to-apply.button-text")}
      </Button>
    </Box>
  );
};

export default ReadyToApply;
