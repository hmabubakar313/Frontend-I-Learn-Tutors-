import { useGSAP } from "@gsap/react";
import { Box, Container, useTheme } from "@mui/material";
import gsap from "gsap";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { missionHighlightsItems } from "./config";
import TiltCard from "./TiltCard";
import Typography from "./Typography";

export default function MissionHighlights() {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const cardsRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!cardsRef.current) return;

      const cards = cardsRef.current.querySelectorAll("[data-card]");

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: -50,
            scale: 0.9,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.6,
            delay: index * 0.2,
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              end: "top 50%",
              scrub: false,
            },
          },
        );
      });
    },
    { scope: containerRef },
  );

  return (
    <Box sx={{ bgcolor: "#fff", py: 4 }} ref={containerRef}>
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

        <Box
          ref={cardsRef}
          sx={{
            border: "1px solid #E7E7E7",
            borderRadius: "60px",
            p: "30px",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            gap: "20px",
            mt: "20px",
          }}
        >
          {missionHighlightsItems.map((item) => (
            <TiltCard
              key={item.id}
              data-card
              sx={{
                height: 314,
                bgcolor: theme.palette.semantic[item.bgColor],
              }}
            >
              <item.Icon />
              <Typography
                fontSize={{ xs: 24, md: 28 }}
                fontWeight={700}
                sx={{ color: "#202020" }}
              >
                {t(`landing:mission-highlights.${item.title}`)}
              </Typography>
              <Typography
                fontSize={{ xs: 18, md: 22 }}
                fontWeight={600}
                sx={{ color: "#767676" }}
              >
                {t(`landing:mission-highlights.${item.description}`)}
              </Typography>
            </TiltCard>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
