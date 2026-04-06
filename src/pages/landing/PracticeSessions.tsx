import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Box, Container, Grid, Link } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Button from "@/components/new/Button";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";
import { FileSVG, PDFSVG, PerformanceSVG, VideoPlaySVG } from "./SVGIcons";
import Typography from "./Typography";

gsap.registerPlugin(ScrollTrigger);

export default function PracticeSessions() {
  const { t, i18n } = useTranslation();
  const isMobileScreen = useIsMobileScreen();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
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

      // Card 1 animation
      tl.fromTo(
        card1Ref.current,
        {
          opacity: 0,
          y: 40,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.3",
      );

      // Card 2 animation
      tl.fromTo(
        card2Ref.current,
        {
          opacity: 0,
          y: 40,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.4",
      );

      // Card 3 animation
      tl.fromTo(
        card3Ref.current,
        {
          opacity: 0,
          y: 40,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.3",
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Box ref={sectionRef} sx={{ py: "60px", bgcolor: "#FFF8F6" }}>
      <Container maxWidth="xl">
        <div ref={titleRef} style={{ opacity: 0 }}>
          <Typography textAlign="center" fontSize={{ xs: 24, md: 44 }}>
            {t("landing:practice-sessions.title")}
          </Typography>
        </div>
        <div ref={subtitleRef} style={{ opacity: 0 }}>
          <Typography textAlign="center" light fontSize={{ xs: 18, md: 24 }}>
            {t("landing:practice-sessions.description")}
          </Typography>
        </div>

        <Box
          sx={{ bgcolor: "#fff", borderRadius: "60px", p: "20px", mt: "30px" }}
        >
          <Grid container spacing="30px">
            <Grid
              ref={card1Ref}
              size={{ xs: 12, md: 6 }}
              sx={{
                borderRadius: "50px",
                bgcolor: (theme) => theme.palette.semantic.accent4,
                p: { xs: "20px", md: "30px" },
                opacity: 0,
              }}
            >
              <Box
                sx={{
                  bgcolor: "#fff",
                  width: "80px",
                  height: "80px",
                  borderRadius: "40px",
                  mb: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <PDFSVG />
              </Box>

              <Typography fontSize={{ xs: 24, md: 28 }}>
                {t("landing:practice-sessions.key-stage-pratice.title")}
              </Typography>
              <Typography light fontSize={{ xs: 18, md: 22 }} mt="0.2em">
                {t("landing:practice-sessions.key-stage-pratice.description")}
              </Typography>

              <Link
                component="button"
                sx={{
                  color: (theme) => theme.palette.button.secondary,
                  mt: "20px",
                  fontSize: 26,
                  fontWeight: 700,
                  border: "none",
                  textDecorationColor: (theme) =>
                    theme.palette.button.secondary,
                  fontFamily: "Nunito, sans-serif",
                }}
              >
                {t("landing:practice-sessions.button.learn-more")}
                {i18n.dir() === "rtl" ? (
                  <ArrowBackRoundedIcon fontSize="medium" sx={{ ml: "4px" }} />
                ) : (
                  <ArrowForwardRoundedIcon
                    fontSize="medium"
                    sx={{ ml: "4px" }}
                  />
                )}
              </Link>
            </Grid>
            <Grid
              ref={card2Ref}
              size={{ xs: 12, md: 6 }}
              sx={{
                borderRadius: "50px",
                bgcolor: (theme) => theme.palette.semantic.accent5,
                p: { xs: "20px", md: "30px" },
                opacity: 0,
              }}
            >
              <Box
                sx={{
                  bgcolor: "#fff",
                  width: "80px",
                  height: "80px",
                  borderRadius: "40px",
                  mb: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FileSVG />
              </Box>

              <Typography fontSize={{ xs: 24, md: 28 }}>
                {t("landing:practice-sessions.worksheets-library.title")}
              </Typography>
              <Typography light fontSize={{ xs: 18, md: 22 }} mt="0.2em">
                {t("landing:practice-sessions.worksheets-library.description")}
              </Typography>
              <Link
                component="button"
                sx={{
                  color: (theme) => theme.palette.button.secondary,
                  mt: "20px",
                  fontSize: 26,
                  fontWeight: 700,
                  border: "none",
                  textDecorationColor: (theme) =>
                    theme.palette.button.secondary,
                  fontFamily: "Nunito, sans-serif",
                }}
              >
                {t("landing:practice-sessions.button.learn-more")}
                {i18n.dir() === "rtl" ? (
                  <ArrowBackRoundedIcon fontSize="medium" sx={{ ml: "4px" }} />
                ) : (
                  <ArrowForwardRoundedIcon
                    fontSize="medium"
                    sx={{ ml: "4px" }}
                  />
                )}
              </Link>
            </Grid>
            <Grid
              ref={card3Ref}
              size={{ xs: 12 }}
              sx={{
                borderRadius: "50px",
                bgcolor: (theme) => theme.palette.semantic.accent1,
                border: "1px solid #E7E7E7",
                p: { xs: "15px", md: "30px" },
                opacity: 0,
              }}
            >
              <Typography fontSize={{ xs: 24, md: 28 }}>
                {t("landing:practice-sessions.all-sessions.title")}:
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  gap: "12px",
                  mt: "20px",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    gap: { xs: "20px", md: "50px" },
                    flexWrap: "wrap",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: { xs: "10px", md: "15px" },
                    }}
                  >
                    <Box
                      sx={{
                        width: "54px",
                        height: "54px",
                        borderRadius: "27px",
                        bgcolor: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <VideoPlaySVG />
                    </Box>
                    <Typography light fontSize={{ xs: 18, md: 22 }}>
                      {t("landing:practice-sessions.real-tutors.title")}
                    </Typography>
                  </Box>
                  <Box
                    sx={{ display: "flex", alignItems: "center", gap: "15px" }}
                  >
                    <Box
                      sx={{
                        width: "54px",
                        height: "54px",
                        borderRadius: "27px",
                        bgcolor: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <PerformanceSVG />
                    </Box>
                    <Typography light fontSize={{ xs: 18, md: 22 }}>
                      {t(
                        "landing:practice-sessions.performance-feedback.title",
                      )}
                    </Typography>
                  </Box>
                </Box>
                <Button
                  label={t("landing:practice-sessions.button.explore-learning")}
                  variant="contained"
                  {...(isMobileScreen && {
                    fullWidth: true,
                  })}
                />
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
