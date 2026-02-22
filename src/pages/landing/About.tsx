import { useGSAP } from "@gsap/react";
import { Box, Container, useTheme } from "@mui/material";
import gsap from "gsap";
import { useRef } from "react";
import { Trans, useTranslation } from "react-i18next";
import GroupAvatars from "@/assets/icons/avatar/group-avatars.svg?react";
import IlearnBgOverlay from "@/assets/icons/landing/about-overlay.png";
import IlearnLogoIcon from "@/assets/icons/logo_iLearn.svg";
import LittleLearnersIcon from "@/assets/icons/subjects/little-learners-alphabets.svg?react";
import PuzzlesIcon from "@/assets/icons/subjects/little-learners-puzzles.svg?react";
import LeanersShapes from "@/assets/icons/subjects/little-learners-shapes.svg?react";
import TiltCard from "./TiltCard";
import Typography from "./Typography";

export default function About() {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 20%",
        },
      });

      // Animate logo section
      tl.fromTo(
        logoRef.current,
        { opacity: 0, x: -100 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" },
      );

      // Animate title and description
      tl.fromTo(
        textRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "-=0.4",
      );

      // Animate cards with stagger
      tl.fromTo(
        ".about-card",
        { opacity: 0, y: 80, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.2)",
          stagger: 0.15,
        },
        "-=0.3",
      );
    },
    { scope: containerRef },
  );

  return (
    <Container
      ref={containerRef}
      maxWidth="2xl"
      sx={{
        display: "flex",
        alignItems: "flex-start",
        flexDirection: { xs: "column", md: "row" },
        gap: "30px",
        padding: { xs: "20px", sm: "30px", md: "50px" },
        overflow: "hidden",
      }}
    >
      <Box
        ref={logoRef}
        sx={{
          position: "relative",
          width: { xs: "80%", md: "50%", lg: "45%" },
          maxWidth: "724px",
          pr: "20px",
        }}
      >
        <Box
          component="img"
          src={IlearnBgOverlay}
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
          src={IlearnLogoIcon}
          alt="About I Learn Tutor"
          title="I Learn Tutor"
          sx={{
            width: "100%",
            height: "auto",
            objectFit: "contain",
            alignSelf: "center",
            position: "relative",
            zIndex: 1,
          }}
        />
      </Box>
      <Box flex={1}>
        <Box ref={textRef}>
          <Typography
            fontSize={{ xs: 24, md: 44 }}
            textAlign={{ xs: "center", md: "left" }}
            fontWeight={700}
            sx={{ color: "#0D1216" }}
          >
            {t("landing:about.title")}
          </Typography>
          <Typography
            fontSize={{ xs: 18, md: 24 }}
            textAlign={{ xs: "center", md: "left" }}
            fontWeight={600}
            sx={{ color: "#767676" }}
          >
            {t("landing:about.description")}
          </Typography>
        </Box>

        <Box
          ref={cardsRef}
          sx={{
            display: "flex",
            gap: "20px",
            mt: "20px",
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Box flex={1}>
            <TiltCard
              className="about-card"
              sx={{
                height: "232px",
                bgcolor: theme.palette.semantic.accent4,
                position: "relative",
              }}
            >
              <Typography
                fontWeight={700}
                fontSize={{ xs: 24, md: 28 }}
                sx={{ color: "#3685C7" }}
              >
                <Trans
                  i18nKey="landing:about.qualified-tutors.title"
                  components={{ br: <br /> }}
                />
              </Typography>
              <Typography
                fontWeight={600}
                fontSize={{ xs: 18, md: 22 }}
                sx={{ color: "#767676" }}
              >
                {t("landing:about.qualified-tutors.subtitle")}
              </Typography>
              <GroupAvatars
                style={{
                  position: "absolute",
                  top: 0,
                  ...(i18n.dir() == "rtl"
                    ? { left: "20px" }
                    : { right: "20px" }),
                }}
                width={148}
              />
            </TiltCard>
            <TiltCard
              className="about-card"
              sx={{
                height: "232px",
                mt: "-50px",
                bgcolor: "#FFF5DB",
                position: "relative",
              }}
            >
              <Typography
                fontWeight={700}
                fontSize={{ xs: 24, md: 28 }}
                sx={{ color: (theme) => theme.palette.button.secondary }}
              >
                <Trans
                  i18nKey="landing:about.proven-outcomes.title"
                  components={{ br: <br /> }}
                />
              </Typography>
              <Typography
                fontWeight={600}
                fontSize={{ xs: 18, md: 22 }}
                sx={{ color: "#767676" }}
              >
                {t("landing:about.proven-outcomes.subtitle")}
              </Typography>
              <PuzzlesIcon
                style={{
                  position: "absolute",
                  top: 0,
                  ...(i18n.dir() == "rtl"
                    ? { left: "20px" }
                    : { right: "20px" }),
                }}
                width={148}
              />
            </TiltCard>
          </Box>
          <Box flex={1}>
            <TiltCard
              className="about-card"
              sx={{
                height: "232px",
                bgcolor: theme.palette.semantic.accent1,
                position: "relative",
              }}
            >
              <Typography
                fontWeight={700}
                fontSize={{ xs: 24, md: 28 }}
                sx={{ color: (theme) => theme.palette.primary.main }}
              >
                <Trans
                  i18nKey="landing:about.affordable-learning.title"
                  components={{ br: <br /> }}
                />
              </Typography>
              <Typography
                fontWeight={600}
                fontSize={{ xs: 18, md: 22 }}
                sx={{ color: "#767676" }}
              >
                {t("landing:about.affordable-learning.subtitle")}
              </Typography>
              <LittleLearnersIcon
                style={{
                  position: "absolute",
                  top: 0,
                  ...(i18n.dir() == "rtl"
                    ? { left: "20px" }
                    : { right: "20px" }),
                }}
                width={148}
              />
            </TiltCard>
            <TiltCard
              className="about-card"
              sx={{
                height: "232px",
                mt: "-50px",
                bgcolor: theme.palette.semantic.accent5,
                position: "relative",
              }}
            >
              <Typography
                fontWeight={700}
                fontSize={{ xs: 24, md: 28 }}
                sx={{ color: "#A168BE" }}
              >
                <Trans
                  i18nKey="landing:about.continuous-support.title"
                  components={{ br: <br /> }}
                />
              </Typography>
              <Typography
                fontWeight={600}
                fontSize={{ xs: 18, md: 22 }}
                sx={{ color: "#767676" }}
              >
                {t("landing:about.continuous-support.subtitle")}
              </Typography>
              <LeanersShapes
                style={{
                  position: "absolute",
                  top: 0,
                  ...(i18n.dir() == "rtl"
                    ? { left: "20px" }
                    : { right: "20px" }),
                }}
                width={148}
              />
            </TiltCard>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}
