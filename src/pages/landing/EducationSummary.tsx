import { useGSAP } from "@gsap/react";
import { Box, Container } from "@mui/material";
import gsap from "gsap";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import OverlayImg from "@/assets/icons/landing/about-overlay.png";
import StudentImg from "@/assets/images/landing/students.png";
import Button from "@/components/new/Button";
import { educationSummaryItems } from "./config";
import Typography from "./Typography";

export default function EducationSummary() {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      });

      tl.fromTo(
        ".education-overlay-img",
        { opacity: 0, x: -60 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" },
      )
        .fromTo(
          ".education-student-img",
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" },
          "-=0.5",
        )
        .fromTo(
          ".education-title",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.4",
        )
        .fromTo(
          ".education-description",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.3",
        )
        .fromTo(
          ".education-summary-item",
          { opacity: 0, x: 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            ease: "power3.out",
            stagger: 0.15,
          },
          "-=0.2",
        )
        .fromTo(
          ".education-buttons",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
          "-=0.1",
        );
    },
    { scope: containerRef },
  );

  return (
    <Box sx={{ py: "60px", bgcolor: "#F5F5F5" }}>
      <Container maxWidth="xl">
        <Box
          ref={containerRef}
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: "20px",
          }}
        >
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
              className="education-overlay-img"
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
              className="education-student-img"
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
              className="education-title"
              fontSize={{ xs: 24, md: 44 }}
              textAlign={{ xs: "center", md: "left" }}
            >
              {t("landing:education-summary.title")}
            </Typography>
            <Typography
              light
              className="education-description"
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
                  className="education-summary-item"
                  sx={{
                    display: "flex",
                    gap: { xs: "10px", md: "21px" },
                    mb: "10px",
                  }}
                >
                  <item.Icon />
                  <Box>
                    <Typography fontSize={{ xs: 22, md: 26 }}>
                      {t(`landing:education-summary.${item.title}`)}
                    </Typography>
                    <Typography light fontSize={{ xs: 20, md: 24 }}>
                      {t(`landing:education-summary.${item.description}`)}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>

            <Box
              className="education-buttons"
              sx={{
                display: "flex",
                alignItems: "center",
                mt: "20px",
                gap: { xs: "10px", md: "15px" },
              }}
            >
              <Button
                label={t("landing:education-summary.button.donate")}
                variant="contained"
                sx={{
                  height: 54,
                  maxWidth: 305,
                  fontSize: 20,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
                fullWidth
              />
              <Button
                label={t("landing:education-summary.button.subscribe")}
                variant="contained"
                sx={{
                  height: 54,
                  maxWidth: 305,
                  bgcolor: "#FF9F01",
                  fontSize: 20,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
                fullWidth
              />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
