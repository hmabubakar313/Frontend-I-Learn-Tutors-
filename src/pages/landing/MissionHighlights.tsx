import { Box, Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import Typography from "./Typography";

export default function MissionHighlights() {
  const { t, i18n } = useTranslation();

  return (
    <Box sx={{ bgcolor: "#fff", py: 4 }}>
      <Container maxWidth="xl">
        <Typography
          fontWeight={700}
          fontSize={{ xs: 24, md: 44 }}
          textAlign={{ xs: "center", md: "left" }}
          sx={{ color: "#0D1216" }}
        >
          {t("landing:mission-highlights.title")}
        </Typography>

        <Typography
          fontWeight={600}
          fontSize={{ xs: 18, md: 24 }}
          textAlign={{ xs: "center", md: "left" }}
          sx={{
            color: "#767676",
            maxWidth: "1000px",
            mt: i18n.dir() === "rtl" ? 4 : 0,
          }}
        >
          {t("landing:mission-highlights.description")}
        </Typography>
      </Container>
    </Box>
  );
}
