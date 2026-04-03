import { Alert, Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
export default function ConfirmationAndAccess() {
  const { t } = useTranslation();

  return (
    <Box>
      <Typography
        sx={{
          fontSize: 16,
          fontWeight: 600,
          color: "#FF9F01",
          textAlign: "center",
        }}
      >
        {t("parent-signup:verification_submitted.label")}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          fontWeight: 500,
          color: "#6C717A",
          textAlign: "center",
        }}
      >
        {t("parent-signup:verification_submitted.description")}
      </Typography>
      <Alert
        icon={false}
        severity="success"
        sx={{ mt: 2, borderRadius: "20px", p: "20px", bgcolor: "#FEEFE1" }}
      >
        <Typography
          fontWeight={600}
          fontSize={16}
          sx={(theme) => ({ color: theme.palette.button.secondary })}
        >
          ⏳ {t("parent-signup:verification.pending.label")}
        </Typography>
        <Typography fontWeight={400} fontSize={14} color="#000000" mt={1}>
          {t("parent-signup:verification.pending.description")}
        </Typography>
      </Alert>

      <Typography
        mt={1}
        mb={1}
        fontSize={16}
        sx={{
          fontWeight: 500,
          color: "#000000",
        }}
      >
        Linked Students Visibility
      </Typography>
      <Typography fontSize={14} fontWeight={500} color="#6C717A">
        Linked student account details are available on your Parent Dashboard
        after you log in.
      </Typography>
    </Box>
  );
}
