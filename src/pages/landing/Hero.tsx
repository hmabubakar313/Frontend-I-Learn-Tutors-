import { useGSAP } from "@gsap/react";
import { Box, Container } from "@mui/material";
import gsap from "gsap";
import { useRef } from "react";
import { Trans, useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import LandingAvatars from "@/assets/images/landing-avatars.png";
import Button from "@/components/new/Button";
import Typography from "./Typography";

export default function Hero() {
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();

  const heroRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(heroRef.current, {
        y: 50,
        opacity: 0,
        ease: "back.out(1.2)",
      });
    },
    { scope: heroRef },
  );

  return (
    <Box
      sx={{
        minHeight: { xs: "auto", md: "calc(100dvh - 100px)" }, // adjust if header height changes
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        pt: "20px",
        gap: "30px",
      }}
      ref={heroRef}
    >
      <Box sx={{ flex: 1 }}>
        <Container
          sx={{ zIndex: 2, pt: "40px", textAlign: "center", maxWidth: "900px" }}
          maxWidth="lg"
        >
          <Typography
            fontSize={{ xs: 14, md: 16 }}
            sx={{ color: "#767676" }}
            fontWeight={700}
            mb={{ xs: "14px", md: 0 }}
          >
            {t("landing:hero.subtitle")}
          </Typography>
          <Typography
            fontSize={{ xs: 38, md: 64 }}
            fontWeight={800}
            sx={{
              color: "#0D1216",
              mt: i18n.language == "ar" ? "40px" : 0,
            }}
            lineHeight={
              i18n.language === "ar"
                ? { xs: "40px", md: "100px" }
                : { xs: "40px", md: "64px" }
            }
            className="title-text"
          >
            <Trans
              i18nKey="landing:hero.title"
              components={{
                span: <span style={{ color: "#A168BE" }} />,
              }}
            />
          </Typography>
          <Typography
            fontSize={22}
            fontWeight={800}
            sx={{ color: "#767676", mt: "30px" }}
          >
            {t("landing:hero.description")}
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              mt: "30px",
            }}
          >
            <Button
              label={t("landing:button.free_trial")}
              variant="contained"
              onClick={() => navigate("/register")}
            />
            <Button
              label={t("landing:button.apply_as_tutor")}
              variant="contained"
              sx={{ bgcolor: "#A168BE" }}
              onClick={() => navigate("/register/tutor")}
            />
          </Box>
        </Container>
      </Box>

      <Box
        component="img"
        src={LandingAvatars}
        alt="I learn tutors avatars"
        sx={{
          width: "100%",
          height: "auto",
          zIndex: 1,
          bgcolor: "#fff",
        }}
      />
    </Box>
  );
}
