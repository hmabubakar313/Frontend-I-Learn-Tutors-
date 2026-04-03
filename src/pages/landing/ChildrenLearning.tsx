import { useGSAP } from "@gsap/react";
import { Box, Container } from "@mui/material";
import gsap from "gsap";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import Stage3Icon from "@/assets/icons/avatar/stage-3.svg?react";
import Button from "@/components/new/Button";
import ContactForm from "./ContactForm";
import Typography from "./Typography";

export default function ChildrenLearning() {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const [openTalkAdvisorForm, setOpenTalkAdvisorForm] = useState(false);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".children-learning-card",
        { opacity: 0, y: 60, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8 },
      )
        .fromTo(
          ".children-learning-title",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.4",
        )
        .fromTo(
          ".children-learning-description",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.3",
        )
        .fromTo(
          ".children-learning-btn",
          { opacity: 0, y: 20, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.15 },
          "-=0.2",
        )
        .fromTo(
          ".children-learning-subscription",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.2",
        )
        .fromTo(
          ".children-learning-icon",
          { opacity: 0, x: 40, rotate: -8 },
          { opacity: 1, x: 0, rotate: 0, duration: 0.7, ease: "back.out(1.4)" },
          "-=0.4",
        );
    },
    { scope: containerRef },
  );

  return (
    <>
      <Box sx={{ pt: "60px", bgcolor: "#FFF8F6" }} ref={containerRef}>
        <Container maxWidth="xl">
          <Box
            className="children-learning-card"
            sx={{
              bgcolor: "#FF9F01",
              borderRadius: "60px",
              py: "40px",
              px: "10px",
              border: "1px solid #E7E7E7",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: { xs: "20px", md: 0 },
            }}
          >
            <Box sx={{ maxWidth: "990px", width: "100%" }}>
              <Typography
                className="children-learning-title"
                sx={{ color: "#fff" }}
                fontSize={{ xs: 24, md: 44 }}
                textAlign="center"
              >
                {t("landing:children-learning.title")}
              </Typography>
              <Typography
                className="children-learning-description"
                sx={{ color: "#fff" }}
                fontSize={{ xs: 18, md: 24 }}
                fontWeight={600}
                textAlign="center"
              >
                {t("landing:children-learning.description")}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "17px",
                  mt: "40px",
                  flexDirection: { xs: "column", md: "row" },
                }}
              >
                <Button
                  className="children-learning-btn"
                  label={t("landing:children-learning.button.start-trial")}
                  variant="contained"
                  sx={{
                    maxWidth: { xs: "100%", md: 305 },
                    fontSize: 20,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                  fullWidth
                />
                <Button
                  className="children-learning-btn"
                  label={t("landing:children-learning.button.talk-advisor")}
                  variant="contained"
                  onClick={() => setOpenTalkAdvisorForm(true)}
                  sx={{
                    maxWidth: { xs: "100%", md: 305 },
                    fontSize: 20,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    bgcolor: "#A168BE",
                    "&:hover": { bgcolor: "#8b52a1" },
                  }}
                  fullWidth
                />
              </Box>

              <Typography
                className="children-learning-subscription"
                sx={{ color: "#fff" }}
                fontSize={18}
                fontWeight={600}
                textAlign="center"
                mt="20px"
              >
                {t("landing:children-learning.subscription.label")}
              </Typography>
              <Box
                className="children-learning-icon"
                sx={{
                  display: { xs: "flex", md: "none" },
                  justifyContent: "center",
                }}
              >
                <Stage3Icon width={200} height={200} />
              </Box>
            </Box>
          </Box>

          <Box
            className="children-learning-icon"
            sx={{
              display: { xs: "none", md: "flex" },
              justifyContent: "flex-end",
              mt: "-130px",
              width: "fit-content",
              ml: "auto",
            }}
          >
            <Stage3Icon width={200} height={200} />
          </Box>
        </Container>
      </Box>
      <ContactForm
        isOpen={openTalkAdvisorForm}
        onClose={() => setOpenTalkAdvisorForm(false)}
      />
    </>
  );
}
