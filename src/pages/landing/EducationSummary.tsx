import { Box, Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import OverlayImg from "@/assets/icons/landing/about-overlay.png";
import StudentImg from "@/assets/images/landing/students.png";
import Button from "@/components/new/Button";
import { educationSummaryItems } from "./config";
import Typography from "./Typography";

export default function EducationSummary() {
  const { t } = useTranslation();
  return (
    <Box sx={{ py: "60px", bgcolor: "#F5F5F5" }}>
      <Container maxWidth="xl">
        <Box sx={{ display: "flex", gap: "20px" }}>
          <Box
            sx={{
              position: "relative",
              width: { xs: "100%", md: "50%", lg: "45%" },
              maxWidth: 791,
            }}
          >
            <Box
              component="img"
              src={OverlayImg}
              alt="About I Learn Tutor Overlay"
              title="I Learn Tutor Overlay"
              sx={{
                width: "100%",
                height: "auto",
                objectFit: "contain",
                position: "absolute",
                left: 0,
                bottom: "20px",
                zIndex: 0,
              }}
            />
            <Box
              component="img"
              src={StudentImg}
              alt="About I Learn Tutor"
              title="I Learn Tutor"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                alignSelf: "center",
                position: "relative",
                zIndex: 1,
              }}
            />
          </Box>

          <Box flex={1}>
            <Typography
              fontSize={{ xs: 24, md: 44 }}
              textAlign={{ xs: "center", md: "left" }}
            >
              {t("landing:education-summary.title")}
            </Typography>
            <Typography
              light
              fontSize={{ xs: 18, md: 24 }}
              textAlign={{ xs: "center", md: "left" }}
              mt="10px"
            >
              {t("landing:education-summary.description")}
            </Typography>
            <Box mt="20px">
              {educationSummaryItems.map((item) => (
                <Box
                  key={item.id}
                  sx={{ display: "flex", gap: "21px", mb: "10px" }}
                >
                  <item.Icon />
                  <Box>
                    <Typography
                      fontSize={{ xs: 22, md: 26 }}
                      textAlign={{ xs: "center", md: "left" }}
                    >
                      {t(`landing:education-summary.${item.title}`)}
                    </Typography>
                    <Typography
                      light
                      fontSize={{ xs: 20, md: 24 }}
                      textAlign={{ xs: "center", md: "left" }}
                    >
                      {t(`landing:education-summary.${item.description}`)}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                mt: "20px",
                gap: "15px",
              }}
            >
              <Button
                label={t("landing:education-summary.button.donate")}
                variant="contained"
                sx={{ height: 54, maxWidth: 305 }}
                fullWidth
              />
              <Button
                label={t("landing:education-summary.button.subscribe")}
                variant="contained"
                sx={{ height: 54, maxWidth: 305, bgcolor: "#FF9F01" }}
                fullWidth
              />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
