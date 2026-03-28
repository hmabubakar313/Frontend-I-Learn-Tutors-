import { useGSAP } from "@gsap/react";
import { Box, Container, Divider, Grid, IconButton } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  legal_and_policies,
  platform,
  quickLinks,
  resourcesLinks,
  support,
} from "./config";
import GdprPrivacyPolicyModal from "./GdprPrivacyPolicyModal";
import ListComponent from "./ListComponent";
import CustomModal from "./Modal";
import TermAndConditionModal from "./TermAndConditionModal";
import Typography from "./Typography";
import TutorTermsAndConditionModal from "./tutorTermsAndCondition/TutorTermsAndConditionModal";
import type { SectionProps } from "./type";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const { t } = useTranslation(["landing"]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [openModal, setOpenModal] = useState({
    about: false,
    contact: false,
    faqs: false,
    help_center: false,
    work_with_us: false,
    ai_assistant: false,
    find_expert_tutors: false,
    study_materials: false,
    practice_tests: false,
    safety: false,
    community: false,
    quality_standards: false,
    partnerships: false,
    safeguarding_policy: false,
    gdpr_privacy_policy: false,
    refund_policy: false,
    terms_and_conditions: false,
    hardship_funds: false,
  });

  const aboutILearn = t("landing:footer.about-i-learn-tutor.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const contactInfo = t("landing:footer.contact-information.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const helpCenter = t("landing:footer.help-center.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const findTutors = t("landing:footer.find-expert-tutors.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const aiAssistant = t("landing:footer.ai-assistant.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const practiceTests = t("landing:footer.practice-tests.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const studyMaterials = t("landing:footer.study-materials.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const safety = t("landing:footer.safety.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const community = t("landing:footer.community.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const qualityStandards = t("landing:footer.quality-standards.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const partnership = t("landing:footer.partnerships.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const safeguardingPolicy = t("landing:footer.safeguarding-policy.sections", {
    returnObjects: true,
  }) as SectionProps[];
  const refundPolicy = t("landing:footer.refund-policy.sections", {
    returnObjects: true,
  }) as SectionProps[];

  const handleOpenoModal = (label: string) => {
    setOpenModal((prev) => ({ ...prev, [label]: true }));
  };

  const handleCloseModal = (label: string) => {
    setOpenModal((prev) => ({ ...prev, [label]: false }));
  };

  useGSAP(
    () => {
      // Logo animation
      gsap.from(".footer-logo", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer-logo",
          start: "top 90%",
        },
      });

      // Description animation
      gsap.from(".footer-description", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer-description",
          start: "top 90%",
        },
      });

      // Social icons animation
      gsap.from(".footer-social-icon", {
        opacity: 0,
        scale: 0,
        duration: 0.5,
        stagger: 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".footer-social-icon",
          start: "top 90%",
        },
      });

      // Column titles animation
      gsap.from(".footer-col-title", {
        opacity: 0,
        x: -30,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer-col-title",
          start: "top 90%",
        },
      });

      // Links animation
      gsap.from(".footer-link-item", {
        opacity: 0,
        x: -20,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".footer-link-item",
          start: "top 90%",
        },
      });

      // Contact info animation
      gsap.from(".footer-contact-item", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".footer-contact-item",
          start: "top 90%",
        },
      });

      // Divider animation
      gsap.from(".footer-divider", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer-divider",
          start: "top 95%",
        },
      });

      // Copyright animation
      gsap.from(".footer-copyright", {
        opacity: 0,
        y: 15,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".footer-copyright",
          start: "top 95%",
        },
      });
    },
    { scope: containerRef },
  );

  // function supportEmailClick() {
  //   const email = "support@ilearn-tutor.com";
  //   const subject = encodeURIComponent("Hello, I Learn Tutors!");
  //   const body = encodeURIComponent(
  //     "Dear I Learn Tutors Team,\n\nI hope this message finds you well! \n\nI am reaching out to learn more about your tutoring services.\n\nLooking forward to hearing from you!\n\nWarm regards,",
  //   );
  //   const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  //   if (isMobile) {
  //     window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  //   } else {
  //     window.open(
  //       `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`,
  //       "_blank",
  //     );
  //   }
  // }

  return (
    <>
      <Box ref={containerRef} sx={{ bgcolor: "#1A2734", py: "60px" }}>
        <Container maxWidth="xl">
          <Grid container spacing="40px">
            <Grid size={{ xs: 12, md: 4 }}>
              <Box className="footer-logo">
                <IlearnWhiteLogo />
              </Box>
              <Typography
                className="footer-description"
                fontWeight={400}
                sx={{ color: "#fff" }}
                fontSize={18}
                maxWidth={400}
                mt="20px"
              >
                {t("landing:footer.description")}
              </Typography>
              <Box sx={{ display: "flex", gap: "15px", mt: "20px" }}>
                <IconButton className="footer-social-icon" sx={{ p: 0 }}>
                  <LinkedinIcon />
                </IconButton>
                <IconButton
                  className="footer-social-icon"
                  sx={{ p: 0 }}
                  onClick={() => {
                    window.open(
                      "https://www.instagram.com/ilearn.tutors?igsh=Zjl4dWJta29tODF6",
                      "_blank",
                    );
                  }}
                >
                  <InstagramIcon />
                </IconButton>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                }}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography
                    className="footer-col-title"
                    sx={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 18,
                      mb: "40px",
                    }}
                  >
                    {t("landing:footer.platform.title")}
                  </Typography>
                  {platform.map((link) => (
                    <Typography
                      component="button"
                      onClick={() => handleOpenoModal(link.label)}
                      key={link.label}
                      className="footer-link-item"
                      mb={0.5}
                      sx={{
                        color: "#fff",
                        fontSize: 18,
                        fontWeight: 300,
                        display: "block",
                      }}
                    >
                      {t(`landing:footer.platform.${link.label}`)}
                    </Typography>
                  ))}
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    className="footer-col-title"
                    sx={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 18,
                      mb: "40px",
                    }}
                  >
                    {t("landing:footer.support.title")}
                  </Typography>
                  {support.map((link) => (
                    <Typography
                      component="button"
                      onClick={() => handleOpenoModal(link.label)}
                      key={link.label}
                      className="footer-link-item"
                      mb={0.5}
                      sx={{
                        color: "#fff",
                        fontSize: 18,
                        fontWeight: 300,
                        display: "block",
                      }}
                    >
                      {t(`landing:footer.support.${link.label}`)}
                    </Typography>
                  ))}
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    className="footer-col-title"
                    sx={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 18,
                      mb: "40px",
                    }}
                  >
                    {t("landing:footer.quick-links.title")}
                  </Typography>
                  {quickLinks.map((link) => (
                    <Typography
                      component="button"
                      onClick={() => handleOpenoModal(link.label)}
                      key={link.label}
                      className="footer-link-item"
                      mb={0.5}
                      sx={{
                        color: "#fff",
                        fontSize: 18,
                        fontWeight: 300,
                        display: "block",
                      }}
                    >
                      {t(`landing:footer.quick-links.${link.label}`)}
                    </Typography>
                  ))}
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      className="footer-col-title"
                      sx={{
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: 18,
                        mb: "40px",
                      }}
                    >
                      {t("landing:footer.resources.title")}
                    </Typography>
                    {resourcesLinks.map((link) => (
                      <Typography
                        key={link.label}
                        component="button"
                        onClick={() => handleOpenoModal(link.label)}
                        className="footer-link-item"
                        mb={0.5}
                        sx={{
                          color: "#fff",
                          fontSize: 18,
                          fontWeight: 300,
                          display: "block",
                        }}
                      >
                        {t(`landing:footer.resources.${link.label}`)}
                      </Typography>
                    ))}
                  </Box>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    className="footer-col-title"
                    sx={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 18,
                      mb: "40px",
                    }}
                  >
                    {t("landing:footer.legal-and-policies.title")}
                  </Typography>
                  {legal_and_policies.map((link) => (
                    <Typography
                      component="button"
                      onClick={() => handleOpenoModal(link.label)}
                      key={link.label}
                      className="footer-link-item"
                      mb={0.5}
                      sx={{
                        color: "#fff",
                        textAlign: "left",
                        fontSize: 18,
                        fontWeight: 300,
                        display: "block",
                      }}
                    >
                      {t(`landing:footer.legal-and-policies.${link.label}`)}
                    </Typography>
                  ))}
                </Box>
                {/* <Box sx={{ flex: 1 }}>
                  <Typography
                    className="footer-col-title"
                    sx={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 18,
                      mb: "40px",
                    }}
                  >
                    {t("landing:footer.contact-info.title")}
                  </Typography>
                  <Typography
                    component="button"
                    onClick={supportEmailClick}
                    className="footer-contact-item"
                    sx={{
                      color: "#fff",
                      fontSize: 18,
                      fontWeight: 300,
                      textAlign: 'left',
                      display: "block",
                      textDecoration: "none",
                      cursor: "pointer",
                    }}
                  >
                    support@ilearn-tutor.com
                  </Typography>
                  <Typography
                    component="a"
                    {...{ href: "tel:+442012345678" }}
                    className="footer-contact-item"
                    sx={{
                      color: "#fff",
                      fontSize: 18,
                      fontWeight: 300,
                      display: "block",
                      textDecoration: "none",
                      cursor: "pointer",
                    }}
                  >
                    +44 20 1234 5678
                  </Typography>
                  <Typography
                    className="footer-contact-item"
                    sx={{ color: "#fff", fontSize: 18, fontWeight: 300, textAlign: 'left' }}
                  >
                    London, United Kingdom
                  </Typography>
                </Box> */}
              </Box>
            </Grid>
          </Grid>
          <Divider
            className="footer-divider"
            sx={{ bgcolor: "#fff", my: "20px" }}
          />
          <Typography
            className="footer-copyright"
            fontWeight={400}
            sx={{ color: "#fff" }}
            fontSize={22}
            textAlign={{ xs: "center", md: "left" }}
          >
            {t("landing:footer.copyright.label")}
          </Typography>
        </Container>
      </Box>
      {/* about i learn tutors modal  */}
      <CustomModal
        openModal={openModal.about}
        onClose={() => handleCloseModal("about")}
        title={t("landing:footer.about-i-learn-tutor.title")}
      >
        {aboutILearn.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      {/* contact information modal */}
      <CustomModal
        openModal={openModal.contact}
        onClose={() => handleCloseModal("contact")}
        title={t("landing:footer.contact-information.title")}
      >
        {contactInfo.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      {/* help center modal */}
      <CustomModal
        openModal={openModal.help_center}
        onClose={() => handleCloseModal("help_center")}
        title={t("landing:footer.help-center.title")}
      >
        {helpCenter.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      <CustomModal
        openModal={openModal.find_expert_tutors}
        onClose={() => handleCloseModal("find_expert_tutors")}
        title={t("landing:footer.find-expert-tutors.title")}
      >
        {findTutors.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      <CustomModal
        openModal={openModal.ai_assistant}
        onClose={() => handleCloseModal("ai_assistant")}
        title={t("landing:footer.ai-assistant.title")}
      >
        {aiAssistant.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      <CustomModal
        openModal={openModal.practice_tests}
        onClose={() => handleCloseModal("practice_tests")}
        title={t("landing:footer.practice-tests.title")}
      >
        {practiceTests.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      <CustomModal
        openModal={openModal.study_materials}
        onClose={() => handleCloseModal("study_materials")}
        title={t("landing:footer.study-materials.title")}
      >
        {studyMaterials.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      <CustomModal
        openModal={openModal.safety}
        onClose={() => handleCloseModal("safety")}
        title={t("landing:footer.safety.title")}
      >
        {safety.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      <CustomModal
        openModal={openModal.community}
        onClose={() => handleCloseModal("community")}
        title={t("landing:footer.community.title")}
      >
        {community.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      <CustomModal
        openModal={openModal.quality_standards}
        onClose={() => handleCloseModal("quality_standards")}
        title={t("landing:footer.quality-standards.title")}
      >
        {qualityStandards.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      <CustomModal
        openModal={openModal.partnerships}
        onClose={() => handleCloseModal("partnerships")}
        title={t("landing:footer.partnerships.title")}
      >
        {partnership.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      <CustomModal
        openModal={openModal.safeguarding_policy}
        onClose={() => handleCloseModal("safeguarding_policy")}
        title={t("landing:footer.safeguarding-policy.title")}
      >
        {safeguardingPolicy.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      {/* gdpr modal */}
      <GdprPrivacyPolicyModal
        open={openModal.gdpr_privacy_policy}
        onClose={() => handleCloseModal("gdpr_privacy_policy")}
        title={t("landing:footer.gdpr-privacy-policy.title")}
      />
      <CustomModal
        openModal={openModal.refund_policy}
        onClose={() => handleCloseModal("refund_policy")}
        title={t("landing:footer.refund-policy.title")}
      >
        {refundPolicy.map((section: SectionProps, index: number) => (
          <ListComponent
            key={index}
            title={section.title}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            listItems={section.listItems}
            description={section.description}
          />
        ))}
      </CustomModal>
      <TermAndConditionModal
        open={openModal.terms_and_conditions}
        onClose={() => handleCloseModal("terms_and_conditions")}
        title={t("landing:footer.terms-and-conditions.title")}
      />
      <TutorTermsAndConditionModal
        open={openModal.work_with_us}
        onClose={() => handleCloseModal("work_with_us")}
        title={t("landing:footer.work-with-us.title")}
      />
    </>
  );
}

function IlearnWhiteLogo() {
  return (
    <svg
      width="91"
      height="92"
      viewBox="0 0 91 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M40.5655 0.83417C38.3103 1.51064 35.044 2.20182 33.3079 2.37012C29.6233 2.72633 26.1831 4.74023 25.6246 6.86687C25.3548 7.89547 24.5052 8.33992 22.8979 8.29498C19.9628 8.21165 16.7449 10.277 14.7701 13.5123C13.932 14.8857 12.3813 16.4372 11.3242 16.96C7.38128 18.9102 3.11526 30.1603 5.71243 31.7591C6.16347 32.0369 6.53251 33.1366 6.53251 34.2036C6.53251 35.425 7.13936 36.3343 8.17265 36.6611C9.97271 37.2305 10.4238 38.7142 8.78771 38.6856C8.22431 38.6758 6.87939 37.9912 5.80018 37.1644C4.33389 36.041 3.94271 35.1162 4.25106 33.5059C4.81609 30.5614 3.5663 30.7975 1.60305 34.0059C-0.561126 37.5418 -0.529961 42.7502 1.67193 45.5378C3.61141 47.9945 5.50085 48.291 6.91712 46.3613C7.71095 45.2796 8.22267 45.2093 9.67256 45.9822C11.6719 47.0476 12.0828 49.3246 10.2761 49.3246C9.6291 49.3246 8.14149 49.6873 6.97042 50.1309C4.91614 50.9095 4.88744 51.0092 6.17003 52.9585C6.90154 54.0705 8.15871 55.1881 8.96402 55.443C9.76933 55.6979 11.7473 57.1824 13.3604 58.7429C15.8346 61.1367 16.8744 61.5795 20.0227 61.5795C24.2305 61.5795 24.5938 61.0002 21.7006 58.903C20.0317 57.693 19.4257 57.6228 18.0496 58.479C16.6784 59.3319 16.1733 59.2796 15.0596 58.1693C13.4047 56.5206 14.1649 55.0484 16.3742 55.6244C17.2755 55.8589 18.0135 55.8099 18.0135 55.5149C18.0135 54.3809 14.4692 48.0133 12.8692 46.2731C10.5861 43.7894 5.76492 42.8981 4.71604 44.7649C3.40475 47.0999 1.61207 44.7216 1.61207 40.6464C1.61207 38.0116 1.936 37.0696 2.84218 37.0696C4.29699 37.0696 4.35685 37.4634 3.22351 39.5745C2.31323 41.269 3.18251 41.7142 4.61435 40.2878C5.22777 39.6766 6.39637 39.9315 8.57613 41.1513C13.4334 43.8686 13.7262 43.3613 13.6081 32.4356C13.5064 23.0728 13.4457 22.764 11.658 22.5107C9.59794 22.2199 9.34371 21.5238 10.7772 20.0957C11.4439 19.4315 12.0549 19.3931 12.756 19.9731C13.4506 20.5475 15.9592 20.5058 20.7378 19.84C26.4668 19.0418 27.8544 18.5622 28.5441 17.1439C29.3322 15.5246 29.3871 15.5589 29.4388 17.7076C29.4839 19.5393 30.0825 20.2411 32.4419 21.2231C34.0632 21.898 36.9236 22.3383 38.7975 22.2027C41.9424 21.974 42.2606 21.7329 42.92 19.0769C43.6096 16.2975 43.7638 16.1994 47.4304 16.2174C51.4372 16.237 52.9068 17.1627 51.5389 18.8048C51.0329 19.4119 49.6265 19.6177 47.8953 19.3375C45.2809 18.9151 45.0759 19.0385 45.0759 21.0311C45.0759 22.947 45.3908 23.1807 47.9716 23.1807C49.7897 23.1807 51.0436 22.724 51.3396 21.9552C51.5996 21.2811 52.5222 20.7297 53.3898 20.7297C54.2583 20.7297 55.1809 21.2811 55.44 21.9552C56.1067 23.6847 58.4948 23.4764 60.2588 21.5336L61.7546 19.8873L63.5136 21.5336C64.6076 22.5573 66.3945 23.1807 68.2364 23.1807C72.2236 23.1807 74.5985 26.1284 74.5985 31.0777C74.5985 33.5173 74.993 34.8212 75.8287 35.1399C76.6569 35.4568 77.0588 36.7526 77.0588 39.1064C77.0588 41.0288 77.5607 43.5655 78.1741 44.7436C80.3555 48.9332 77.427 54.2265 72.9264 54.2265C71.5905 54.2265 70.4982 54.5811 70.4982 55.0149C70.4982 57.6122 79.2467 57.8025 82.6623 55.2796C83.8654 54.3916 85.2472 52.4733 85.7335 51.0174C86.2198 49.5607 86.9661 48.1244 87.3925 47.8254C88.9301 46.7469 91 42.8066 91 40.9569C91 39.9177 90.4998 38.3417 89.8888 37.456C89.277 36.5696 88.7579 34.1676 88.735 32.1194C88.6784 27.108 86.6298 22.5107 83.0232 19.2999C78.4111 15.1937 76.7078 16.072 81.1189 20.2828C82.9945 22.0728 83.5939 23.4405 83.7842 26.3588C83.9261 28.5442 84.4312 30.1251 84.9864 30.1251C86.6667 30.1251 86.9669 31.0516 86.4101 34.5214C85.9689 37.2689 85.6539 37.7346 84.7428 36.9814C84.1245 36.4707 83.6193 35.3588 83.6193 34.5108C83.6193 33.6627 82.9026 32.3572 82.0259 31.6096C80.7934 30.5581 80.6203 29.9029 81.2608 28.7101C82.5401 26.3294 81.3387 22.7664 78.2471 19.7738C75.0102 16.6406 74.765 15.8277 77.0588 15.8277C79.3197 15.8277 79.2016 12.9559 76.8537 10.8334C73.8055 8.07766 66.9604 3.87912 64.5354 3.27862C62.2368 2.70918 59.0172 3.82519 59.0172 5.19039C59.0172 5.59971 60.741 6.04661 62.8485 6.18305C66.7857 6.43877 69.0524 8.47472 65.3998 8.47472C64.3255 8.47472 63.0093 8.90936 62.4754 9.44123C61.9415 9.97309 61.3913 10.2492 61.2519 10.054C61.1133 9.85953 60.0013 8.14792 58.7818 6.25086C57.5615 4.35379 55.5474 2.28025 54.305 1.643C50.7156 -0.19688 45.1038 -0.527763 40.5655 0.83417ZM51.4487 5.05396C51.6275 5.58746 51.0493 6.02373 50.1653 6.02373C48.2168 6.02373 47.0359 7.33093 46.2831 10.3179C45.855 12.0164 46.0166 12.5597 46.9498 12.5597C47.6264 12.5597 48.3882 12.0213 48.6416 11.3636C49.0221 10.3742 49.4395 10.3416 51.0502 11.1741C56.4995 13.9903 59.7011 18.3947 58.0798 20.8432C57.3098 22.0066 56.7119 21.4625 52.9781 16.2011C51.6603 14.3448 51.0559 14.1202 48.6104 14.5777C46.9547 14.8865 45.3211 14.7354 44.6905 14.2141C43.2439 13.018 40.9756 15.2517 40.9756 17.8734C40.9756 19.969 39.3805 20.7624 36.0551 20.3212C34.9275 20.1717 33.5129 20.0181 32.9118 19.9805C30.8501 19.8522 32.4919 17.8955 34.8103 17.7174C38.4686 17.4372 39.3354 16.8432 39.3354 14.6144C39.3354 13.0401 40.0349 12.201 42.2057 11.17C44.6159 10.0246 45.0759 9.38077 45.0759 7.152C45.0759 4.88239 45.4023 4.4502 47.3311 4.16425C50.3023 3.7247 51.0584 3.8881 51.4487 5.05396ZM39.0763 9.71492C37.2139 11.5172 36.0551 13.4069 36.0551 14.6414C36.0551 17.1136 36.0002 17.1128 32.2869 14.6022C30.6254 13.4788 28.7237 12.5597 28.0611 12.5597C27.1573 12.5597 26.9974 11.9984 27.4198 10.313C28.0348 7.85544 30.094 5.20673 31.3889 5.20673C31.84 5.20673 31.598 5.87912 30.8518 6.70102C29.4257 8.27047 28.9845 11.7427 30.2113 11.7427C31.9736 11.7427 38.7786 7.23942 39.1493 5.82847C39.5199 4.41588 39.6839 4.38647 40.8288 5.52781C41.9744 6.66834 41.803 7.07684 39.0763 9.71492ZM55.7369 7.16181C55.7369 7.78763 55.153 8.52292 54.4395 8.7958C51.9932 9.73126 51.3839 9.29008 52.8666 7.65772C54.5994 5.75004 55.7369 5.55314 55.7369 7.16181ZM59.8372 12.9968C59.8372 13.6553 59.5256 14.1937 59.1443 14.1937C58.0765 14.1937 55.6663 11.268 56.2527 10.6839C57.0654 9.87424 59.8372 11.6635 59.8372 12.9968ZM73.6784 10.8473C75.2398 11.8326 74.0827 13.3767 71.7824 13.3767C68.758 13.3767 64.7577 12.4159 64.7577 11.6896C64.7577 11.3236 66.142 10.88 67.8329 10.7035C69.5248 10.5278 71.2773 10.3269 71.7283 10.2582C72.1793 10.1896 73.0568 10.4543 73.6784 10.8473ZM20.0834 15.889C20.3803 16.822 20.4811 17.7264 20.3081 17.8996C19.6381 18.5663 16.3734 17.2199 16.3734 16.277C16.3734 13.746 19.3027 13.4396 20.0834 15.889ZM24.6594 16.0695C23.6064 17.1185 22.5395 16.3081 23.3186 15.0515C23.6204 14.5654 24.2428 14.3988 24.702 14.6814C25.2621 15.0262 25.2482 15.4829 24.6594 16.0695ZM63.4669 15.5556C63.8663 16.594 64.2189 16.6913 64.9488 15.9641C66.4093 14.5091 67.3868 14.8269 66.83 16.5761C66.5553 17.4372 66.7152 18.3775 67.1843 18.6668C67.6542 18.956 68.038 19.5377 68.038 19.9609C68.038 21.1619 65.8894 20.8628 64.7577 19.5042C64.1959 18.8302 63.0437 18.2787 62.1974 18.2787C61.101 18.2787 60.6573 17.6896 60.6573 16.2362C60.6573 13.9167 62.6493 13.4339 63.4669 15.5556ZM72.9354 18.7689C77.1244 21.5311 78.7924 24.1676 78.8474 28.1129C78.8719 29.871 79.4017 31.7322 80.0258 32.2477C81.1329 33.1635 81.6348 36.2526 80.6753 36.2526C80.4096 36.2526 79.5321 35.4413 78.726 34.4495C77.6722 33.1529 77.3778 31.7755 77.6771 29.55C78.1823 25.8008 75.5826 21.4723 71.8128 19.7836C70.467 19.1806 69.2205 18.228 69.0434 17.6659C68.5743 16.1774 69.3296 16.3914 72.9354 18.7689ZM17.1935 30.1251C17.1935 33.9446 17.5371 37.0696 17.9561 37.0696C18.9886 37.0696 19.2978 34.3931 18.9689 28.2869C18.5597 20.6937 17.1935 22.1079 17.1935 30.1251ZM22.934 30.1251V37.0696H26.5833C29.0402 37.0696 30.4672 36.6521 30.9502 35.7926C31.6013 34.6341 31.767 34.6341 32.7322 35.7926C34.0845 37.416 38.0003 37.4462 39.3354 35.8441C40.4392 34.5189 40.1161 34.367 36.6702 34.5933C35.0702 34.6987 34.415 34.3539 34.415 33.4078C34.415 32.3449 35.1178 32.1251 37.8675 32.3253C40.7804 32.5369 41.3946 32.8956 41.7965 34.6186C42.227 36.4642 42.7248 36.6848 46.9547 36.9062L51.6365 37.1513V32.617V28.0826H47.806C45.3999 28.0826 43.4202 28.5826 42.4829 29.4282C41.0846 30.688 40.8829 30.6366 39.2838 28.6112C38.3448 27.4217 36.9474 26.4486 36.1781 26.4486C33.8393 26.4486 31.2569 28.7885 30.983 31.1554C30.7804 32.9103 30.2383 33.4487 28.4695 33.6513L26.2143 33.9103V28.5451C26.2143 23.7256 26.0478 23.1807 24.5741 23.1807C23.0627 23.1807 22.934 23.7256 22.934 30.1251ZM9.8128 25.9887C9.8128 26.581 9.25925 27.523 8.58269 28.0826C7.57974 28.9119 7.35258 28.867 7.35258 27.8408C7.35258 25.8024 8.28664 23.9715 9.07883 24.4593C9.48231 24.7076 9.8128 25.3955 9.8128 25.9887ZM54.3017 27.8482C53.6539 28.0826 53.2767 29.8457 53.2767 32.6439C53.2767 36.5247 53.4784 37.0696 54.9168 37.0696C56.2666 37.0696 56.5569 36.5247 56.5569 33.9952C56.5569 31.6521 56.9735 30.7297 58.3094 30.1145C59.273 29.6709 60.1029 28.9405 60.1546 28.4911C60.2506 27.6472 56.1149 27.1929 54.3017 27.8482ZM62.1958 27.4699C62.14 27.5826 62.017 29.7877 61.9227 32.3719C61.7767 36.3907 61.962 37.0696 63.2077 37.0696C64.3337 37.0696 64.7208 36.2845 64.9159 33.6047C65.0996 31.0769 65.5556 30.0655 66.6028 29.8678C67.8001 29.6415 68.038 30.2158 68.038 33.3335C68.038 36.5247 68.2774 37.0696 69.6781 37.0696C71.0903 37.0696 71.3183 36.5247 71.3183 33.148C71.3183 30.9911 70.8754 28.7853 70.3342 28.246C69.5264 27.4413 62.541 26.7746 62.1958 27.4699ZM11.1298 34.2787C10.8846 34.9152 10.304 35.4356 9.83822 35.4356C8.67535 35.4356 8.7754 32.4405 10.0121 30.2755C11.015 28.5197 11.0355 28.5279 11.3037 30.8065C11.4529 32.0802 11.375 33.6431 11.1298 34.2787ZM37.6953 29.6684C37.6953 30.0916 37.3082 30.675 36.8358 30.9666C35.632 31.7077 33.3825 30.7199 34.0017 29.7224C34.6462 28.6823 37.6953 28.6382 37.6953 29.6684ZM48.1561 31.7673C48.2709 32.6619 48.0077 33.9446 47.5706 34.6186C46.3503 36.4993 43.8909 33.7836 44.652 31.3956C45.3474 29.2117 47.8609 29.4781 48.1561 31.7673ZM85.2644 38.8433C89.4673 39.0075 90.0504 40.1799 88.0863 44.5182C86.8037 47.3523 86.3346 47.7265 84.6026 47.2935C82.6959 46.8164 82.6271 46.9299 83.1478 49.693C83.6759 52.4986 83.6128 52.5925 81.196 52.5925C79.8224 52.5925 78.7235 52.3164 78.753 51.9798C78.7834 51.6432 79.838 49.5288 81.0976 47.2821C82.8821 44.0974 83.7743 43.2534 85.143 43.4528C86.1091 43.5933 86.8996 43.3572 86.8996 42.9275C86.8996 41.5778 84.505 41.1603 82.3573 42.135C79.6133 43.3801 78.1454 42.0778 79.4845 39.5851C79.9995 38.626 80.7384 38.0361 81.1272 38.2755C81.515 38.514 83.3766 38.7698 85.2644 38.8433ZM39.3215 39.9454C38.4866 40.9479 38.508 42.0124 39.4305 45.4602C40.3572 48.9218 40.9419 49.7853 42.5099 50.0067C45.249 50.3932 46.7366 48.7143 44.8709 47.3409C43.3308 46.2077 42.9019 43.6056 44.2559 43.6056C45.6073 43.6056 45.1825 41.0067 43.6408 39.8408C41.7464 38.4078 40.5787 38.4364 39.3215 39.9454ZM16.3734 41.599C16.3734 42.3376 17.1114 43.1342 18.0135 43.3686C19.3716 43.7224 19.6537 44.483 19.6537 47.7861C19.6537 51.2306 19.8776 51.7755 21.2938 51.7755C22.7101 51.7755 22.934 51.2306 22.934 47.7861C22.934 44.4168 23.2021 43.7265 24.6602 43.3466C28.0069 42.474 25.8075 40.7534 21.024 40.501C17.1565 40.2976 16.3734 40.4822 16.3734 41.599ZM27.0343 44.2592C27.0343 46.416 27.4772 48.6219 28.0184 49.1612C28.5597 49.7004 30.7739 50.1415 32.9389 50.1415H36.8752V45.2396C36.8752 40.8825 36.6931 40.3376 35.2351 40.3376C33.6761 40.3376 33.2382 41.1235 33.5318 43.3923C33.6039 43.9487 33.239 45.193 32.7207 46.1579C31.5152 48.4005 30.3458 46.854 30.3269 42.9928C30.3171 40.8866 29.9759 40.3376 28.6745 40.3376C27.2623 40.3376 27.0343 40.8825 27.0343 44.2592ZM48.0733 41.8319C46.2322 43.858 46.3634 47.3392 48.3562 49.3246C52.8264 53.778 59.6978 47.6652 56.2002 42.3466C54.565 39.8596 50.1202 39.5778 48.0733 41.8319ZM62.3048 41.001C58.7728 41.3547 58.2258 42.166 58.2094 47.0778C58.1987 50.3646 58.4382 50.9585 59.7724 50.9585C60.891 50.9585 61.5036 50.1906 61.8874 48.3033C62.1843 46.8433 63.4054 44.8319 64.601 43.8335C67.2023 41.6628 66.338 40.5966 62.3048 41.001ZM68.931 41.2878C66.5594 42.1619 66.9087 45.251 69.5248 46.5459C71.9817 47.7608 71.8095 48.9904 69.2304 48.653C68.1233 48.5092 67.2179 48.711 67.2179 49.1023C67.2179 50.4781 69.2074 51.7755 71.3183 51.7755C75.7696 51.7755 77.0522 46.9912 73.1634 44.8899C71.0378 43.7412 71.014 43.6693 72.7534 43.6383C73.7678 43.6203 74.5985 43.0966 74.5985 42.4757C74.5985 41.0672 71.3675 40.3899 68.931 41.2878ZM53.2767 45.1914C53.2767 46.0639 52.9823 46.9585 52.6222 47.1799C51.4536 47.8997 49.7438 46.2575 50.2612 44.9136C50.9723 43.0672 53.2767 43.2796 53.2767 45.1914ZM15.3335 52.3417C15.7608 53.6219 9.98665 54.7265 8.83855 53.5827C8.37029 53.1162 8.22513 52.3515 8.51626 51.8826C9.22972 50.733 14.9251 51.1162 15.3335 52.3417ZM45.2129 53.0705C43.863 54.5925 42.6157 58.7739 42.6157 61.778C42.6157 63.0174 42.318 64.0305 41.9539 64.0305C41.5898 64.0305 39.5306 61.6408 37.3779 58.72C35.2252 55.7992 33.3185 53.4095 33.1398 53.4095C32.9618 53.4095 33.0373 54.5125 33.3079 55.8605C33.7688 58.1563 33.6417 58.3115 31.2905 58.3115C29.9103 58.3115 27.8134 57.9447 26.6309 57.497C22.7109 56.0125 25.3302 58.372 29.8045 60.3573C32.1147 61.3818 34.8176 63.0918 35.8107 64.1579C40.2621 68.9333 41.4947 77.8197 38.5129 83.6433C36.8891 86.8141 31.9195 90.9154 29.5093 91.0731C28.8245 91.118 29.1075 91.3933 30.1391 91.6858C31.17 91.9775 38.5506 92.0861 46.5406 91.926C59.0565 91.6752 60.7393 91.493 58.6941 90.6115C54.8594 88.9579 51.1026 84.716 50.0013 80.7961C48.6621 76.0305 49.2993 67.7176 51.3167 63.622C53.0142 60.1775 53.3086 60.0991 58.6293 61.6645C62.7009 62.863 68.9097 62.0525 71.4683 59.9888L73.3291 58.488L70.0685 57.0876C62.5246 53.8483 54.3198 54.876 49.5166 59.6612C46.229 62.9365 45.5278 62.189 46.2782 56.2069C46.8826 51.3866 46.8342 51.2429 45.2129 53.0705ZM80.3391 54.635C80.3391 55.3932 79.5674 55.8605 78.3143 55.8605C76.8521 55.8605 76.4216 55.5206 76.7619 54.635C77.0219 53.961 77.933 53.4095 78.7867 53.4095C79.6404 53.4095 80.3391 53.961 80.3391 54.635ZM66.6537 56.7347C70.4424 57.7821 70.2431 59.4431 66.2879 59.7813C62.6936 60.0885 59.0172 58.7363 59.0172 57.1064C59.0172 55.6195 62.0834 55.47 66.6537 56.7347Z"
        fill="white"
      />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_1619_46476)">
        <path
          d="M41.5078 21.0723C41.5078 32.398 32.3257 41.5801 21 41.5801C9.67419 41.5801 0.492188 32.398 0.492188 21.0723C0.492188 9.74646 9.67419 0.564453 21 0.564453C32.3257 0.564453 41.5078 9.74646 41.5078 21.0723Z"
          fill="#F37224"
        />
        <path
          d="M33.2507 22.7218V31.1772H28.3491V23.2894C28.3491 21.3081 27.6422 19.955 25.8661 19.955C24.5132 19.955 23.708 20.8671 23.3528 21.749C23.2226 22.0632 23.1904 22.5005 23.1904 22.9432V31.1773H18.2871C18.2871 31.1773 18.3531 17.8166 18.2871 16.4335H23.1904V18.5235C23.1815 18.5396 23.1673 18.5554 23.1583 18.5715H23.1904V18.5235C23.842 17.5205 25.004 16.087 27.6083 16.087C30.8338 16.087 33.2507 18.1951 33.2507 22.7218ZM13.1606 9.32715C11.4827 9.32715 10.3867 10.4285 10.3867 11.8744C10.3867 13.2898 11.4506 14.4214 13.0964 14.4214H13.1267C14.8368 14.4214 15.9006 13.2899 15.9006 11.8744C15.8685 10.4286 14.8368 9.32715 13.1606 9.32715ZM10.6777 31.1773H15.5775V16.4335H10.6777V31.1773Z"
          fill="white"
        />
      </g>
      <defs>
        <clipPath id="clip0_1619_46476">
          <rect width="42" height="42" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_1619_46484)">
        <path
          d="M42 21C42 9.40202 32.598 0 21 0C9.40202 0 0 9.40202 0 21C0 32.598 9.40202 42 21 42C32.598 42 42 32.598 42 21Z"
          fill="#A168BE"
        />
        <path
          d="M21.001 7.6748C24.566 7.6748 25.0172 7.69106 26.4209 7.75488C27.8362 7.81832 28.813 8.04472 29.6709 8.37793C30.5565 8.72226 31.3132 9.18512 32.0635 9.93652C32.8136 10.6879 33.2768 11.4433 33.6221 12.3301C33.9554 13.1866 34.1806 14.1638 34.2451 15.5801C34.3089 16.9839 34.3242 17.435 34.3242 21C34.3242 24.565 34.3089 25.0151 34.2451 26.4199C34.1816 27.8363 33.9553 28.813 33.6221 29.6699C33.2769 30.5564 32.815 31.3131 32.0635 32.0635C31.3121 32.8136 30.5567 33.2768 29.6699 33.6221C28.8129 33.9554 27.8362 34.1806 26.4199 34.2451C25.0162 34.31 24.5648 34.3252 21 34.3252C17.4349 34.3252 16.9845 34.3089 15.5801 34.2451C14.1641 34.1806 13.189 33.9552 12.3311 33.6221H12.3301C11.4427 33.2767 10.6876 32.8132 9.93652 32.0635C9.18523 31.3135 8.72225 30.5566 8.37793 29.6699L8.25781 29.3418C7.99056 28.5615 7.81131 27.6591 7.75488 26.4199C7.69001 25.0162 7.6748 24.5648 7.6748 21C7.6748 17.4352 7.69001 16.9838 7.75488 15.5801C7.81937 14.164 8.04464 13.1871 8.37793 12.3301C8.72227 11.4429 9.18519 10.6867 9.93652 9.93652C10.6877 9.1866 11.4426 8.72238 12.3301 8.37793L12.6582 8.25781C13.4383 7.99057 14.3411 7.81131 15.5801 7.75488C16.9845 7.69001 17.4362 7.6748 21.001 7.6748ZM21 10.4395C17.4976 10.4395 17.0855 10.4522 15.707 10.5156C14.4497 10.5728 13.7748 10.7809 13.333 10.9531L13.332 10.9541C12.7442 11.1816 12.3307 11.4509 11.8916 11.8906C11.5073 12.2755 11.2536 12.6404 11.043 13.1191L10.9551 13.3311C10.8054 13.7196 10.6258 14.2836 10.5449 15.2607L10.5166 15.7051C10.4542 17.0852 10.4404 17.4961 10.4404 21C10.4404 24.5042 10.4532 24.9162 10.5166 26.2949C10.5595 27.2381 10.6883 27.8531 10.8223 28.2881L10.9551 28.6689C11.1825 29.2559 11.4519 29.6693 11.8916 30.1084C12.3314 30.5477 12.7456 30.8173 13.333 31.0459C13.7751 31.2181 14.4497 31.4261 15.707 31.4834C17.0851 31.5469 17.496 31.5596 21 31.5596C24.5042 31.5596 24.9162 31.5469 26.2949 31.4834L26.7402 31.4551C27.7177 31.3745 28.2824 31.1967 28.6689 31.0459C29.2563 30.8173 29.6703 30.5472 30.1094 30.1084C30.5485 29.6698 30.8173 29.2562 31.0459 28.6689C31.2173 28.2264 31.4271 27.5523 31.4844 26.2949C31.5478 24.9151 31.5605 24.5042 31.5605 21C31.5605 17.4959 31.5478 17.085 31.4844 15.7051C31.4272 14.4474 31.2192 13.7728 31.0469 13.3311C30.8182 12.7434 30.549 12.3295 30.1094 11.8906C29.6695 11.4514 29.2558 11.1815 28.6689 10.9541C28.2249 10.7831 27.5518 10.5729 26.2949 10.5156C24.915 10.4533 24.5024 10.4395 21 10.4395ZM21 14.0605C24.8327 14.0605 27.9395 17.1673 27.9395 21C27.9395 24.8327 24.8327 27.9395 21 27.9395C17.1673 27.9395 14.0605 24.8327 14.0605 21C14.0605 17.1673 17.1673 14.0605 21 14.0605ZM21 16.8242C18.6944 16.8242 16.8262 18.6943 16.8262 21C16.8262 23.3057 18.6944 25.1758 21 25.1758C23.3057 25.1758 25.1758 23.3057 25.1758 21C25.1758 18.6943 23.3057 16.8242 21 16.8242ZM28.0068 12.2188C28.358 12.2188 28.7013 12.3234 28.9932 12.5186C29.2849 12.7137 29.5123 12.9911 29.6465 13.3154C29.7806 13.6398 29.8157 13.9965 29.7471 14.3408C29.6784 14.685 29.5092 15.0019 29.2607 15.25C29.0125 15.4979 28.6957 15.667 28.3516 15.7354C28.0073 15.8036 27.6504 15.7682 27.3262 15.6338C27.002 15.4993 26.7252 15.2714 26.5303 14.9795C26.3353 14.6875 26.2313 14.3442 26.2314 13.9932L26.2402 13.8174C26.2809 13.4114 26.4609 13.0293 26.752 12.7383C27.0848 12.4058 27.5366 12.219 28.0068 12.2188Z"
          fill="white"
          stroke="#A168BE"
          stroke-width="0.4"
        />
      </g>
      <defs>
        <clipPath id="clip0_1619_46484">
          <rect width="42" height="42" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
