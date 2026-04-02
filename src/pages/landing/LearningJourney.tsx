import { useGSAP } from "@gsap/react";
import { Box, Container, Grid } from "@mui/material";
import gsap from "gsap";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { learningJourneySteps } from "./config";
import TiltCard from "./TiltCard";
import Typography from "./Typography";

export default function LearningJourney() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          once: true,
        },
      });

      // Title animation
      tl.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        },
      );

      // Subtitle animation
      tl.fromTo(
        subtitleRef.current,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.4",
      );

      // Cards container animation
      tl.fromTo(
        cardsContainerRef.current,
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.3",
      );

      const cards =
        cardsContainerRef.current?.querySelectorAll(".journey-card");

      if (cards) {
        cards.forEach((card) => {
          const iconImage = card.querySelector(".icon-image");
          const iconBg = card.querySelector(".icon-bg");
          const iconDot = card.querySelector(".icon-dot");

          const hoverTl = gsap.timeline({ paused: true });

          hoverTl
            // background circle
            .to(iconBg, {
              scale: 1.12,
              duration: 0.35,
              ease: "power2.out",
            })
            // image
            .to(
              iconImage,
              {
                scale: 1.08,
                duration: 0.35,
                ease: "power2.out",
              },
              0,
            )
            // small dot
            .to(
              iconDot,
              {
                scale: 1.3,
                duration: 0.35,
                ease: "power2.out",
              },
              0,
            );

          card.addEventListener("mouseenter", () => hoverTl.play());
          card.addEventListener("mouseleave", () => hoverTl.reverse());
        });
      }
    },
    { scope: sectionRef },
  );

  return (
    <Box ref={sectionRef} sx={{ bgcolor: "#F5F5F5", py: "60px" }}>
      <Container maxWidth="xl">
        <Box ref={titleRef}>
          <Typography textAlign="center" fontSize={{ xs: 24, md: 44 }}>
            {t("landing:learning-journey.title")}
          </Typography>
        </Box>
        <Box ref={subtitleRef}>
          <Typography
            textAlign="center"
            light
            fontSize={{ xs: 18, md: 24 }}
            maxWidth={800}
            mx="auto"
          >
            {t("landing:learning-journey.subtitle")}
          </Typography>
        </Box>

        <Box
          ref={cardsContainerRef}
          sx={{
            bgcolor: "#fff",
            border: "1px solid #E7E7E7",
            p: "30px",
            borderRadius: "60px",
            mt: "30px",
            perspective: "1000px",
          }}
        >
          <Grid container spacing="30px">
            {learningJourneySteps.map((item) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
                <TiltCard
                  className="journey-card"
                  sx={{
                    bgcolor: item.bgColor,
                    borderRadius: "40px",
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: "fit-content",
                      ml: "5px",
                      mb: "20px",
                    }}
                  >
                    <Box
                      className="icon-image"
                      component="img"
                      src={item.icon}
                      width={71}
                      height={71}
                      alt={t(`landing:learning-journey.${item.title}`)}
                      title={t(`landing:learning-journey.${item.title}`)}
                    />
                    <Box
                      className="icon-bg"
                      sx={{
                        position: "absolute",
                        top: "-3px",
                        left: "3px",
                        width: 71,
                        height: 71,
                        bgcolor: item.textColor,
                        borderRadius: "50%",
                        zIndex: -1,
                      }}
                    />
                    <Box
                      className="icon-dot"
                      sx={{
                        width: 16,
                        height: 16,
                        bgcolor: item.textColor,
                        borderRadius: "50%",
                        ml: "-6px",
                      }}
                    />
                  </Box>
                  <Typography
                    fontSize={{ xs: 24, md: 28 }}
                    fontWeight="bold"
                    sx={{ color: item.textColor, textTransform: "capitalize" }}
                  >
                    {t(`landing:learning-journey.${item.title}`)}
                  </Typography>
                  <Typography
                    color={item.textColor}
                    fontSize={{ xs: 18, md: 22 }}
                    light
                  >
                    {t(`landing:learning-journey.${item.description}`)}
                  </Typography>
                </TiltCard>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
