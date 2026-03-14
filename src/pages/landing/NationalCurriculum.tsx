import { useGSAP } from "@gsap/react";
import { Box, Chip, Container, Grid, useTheme } from "@mui/material";
import gsap from "gsap";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import Stage3AvatarIcon from "@/assets/icons/avatar/stage-3.svg?react";
import { nationalCurriculumItems } from "./config";
import OrbitAnimation from "./OrbitAnimation";
import TiltCard from "./TiltCard";
import Typography from "./Typography";

export default function NationalCurriculum() {
  const { t } = useTranslation();
  const theme = useTheme();

  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const orbitRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 20%",
          toggleActions: "play none none none",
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

      // Cards animation - staggered entrance with rotation and scale
      const validCards = cardsRef.current.filter(Boolean);
      tl.fromTo(
        validCards,
        {
          opacity: 0,
          y: 80,
          scale: 0.8,
          rotateY: 15,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateY: 0,
          duration: 0.7,
          ease: "back.out(1.4)",
          stagger: {
            amount: 0.6,
            from: "start",
          },
        },
        "-=0.2",
      );

      // Orbit animation - scale from 0 at the end
      tl.fromTo(
        orbitRef.current,
        {
          opacity: 0,
          scale: 0,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "elastic.out(1, 0.5)",
        },
        "-=0.3",
      );
    },
    { scope: sectionRef },
  );

  return (
    <Box ref={sectionRef} sx={{ py: "60px", bgcolor: "#fff" }}>
      <Container maxWidth="xl">
        <Box ref={titleRef} sx={{ opacity: 0 }}>
          <Typography
            fontSize={{ xs: 24, md: 44 }}
            textAlign={{ xs: "center", md: "left" }}
          >
            {t("landing:national-curriculum.title")}
          </Typography>
        </Box>
        <Box ref={subtitleRef} sx={{ opacity: 0 }}>
          <Typography
            light
            fontSize={{ xs: 18, md: 24 }}
            textAlign={{ xs: "center", md: "left" }}
            maxWidth="1056px"
            mt="20px"
          >
            {t("landing:national-curriculum.description")}
          </Typography>
        </Box>

        <Box sx={{ mt: "30px", position: "relative" }}>
          <Container maxWidth="md" disableGutters sx={{ position: "relative" }}>
            <Box
              sx={{ position: "absolute", right: 0, top: "-130px", zIndex: 1 }}
            >
              <Stage3AvatarIcon width={169} height={169} />
            </Box>

            <Grid container spacing="30px" sx={{ mt: { xs: "120px", lg: 0 } }}>
              {nationalCurriculumItems.map((item, index) => (
                <Grid size={{ xs: 12, md: 6 }} key={item.id}>
                  <Box
                    ref={(el: HTMLDivElement | null) => {
                      cardsRef.current[index] = el;
                    }}
                    sx={{ opacity: 0 }}
                  >
                    <TiltCard
                      sx={{
                        bgcolor: theme.palette.keystage[item.bgColor],
                        textAlign: "center",
                      }}
                    >
                      <Box
                        sx={{
                          width: "80px",
                          height: "80px",
                          p: "6px",
                          bgcolor: "#fff",
                          borderRadius: "40px",
                          mx: "auto",
                        }}
                      >
                        <item.Icon width="100%" height="100%" />
                      </Box>
                      <Typography fontSize={28} mt="16px" mb="8px">
                        {t(`landing:national-curriculum.${item.title}`)}
                      </Typography>
                      <Typography light fontSize={22}>
                        {t(`landing:national-curriculum.${item.description}`)}
                      </Typography>

                      <Chip
                        label={t(`landing:national-curriculum.${item.tag}`)}
                        sx={{
                          height: 42,
                          borderRadius: "21px",
                          mt: "20px",
                          border: "1px solid #FF9F0133",
                          background: "#FF9F011A",
                          px: "10px",
                          fontWeight: 600,
                          fontSize: 20,
                          color: theme.palette.keystage.stage4_text,
                        }}
                      />
                    </TiltCard>
                  </Box>
                </Grid>
              ))}
            </Grid>
            <Box
              ref={orbitRef}
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
                opacity: 0,
                display: { xs: "none", md: "block" },
              }}
            >
              <OrbitAnimation />
            </Box>
          </Container>
        </Box>
      </Container>
    </Box>
  );
}
