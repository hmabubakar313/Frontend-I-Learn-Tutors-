import { useGSAP } from "@gsap/react";
import { Box, Container, Divider, Grid, IconButton } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import IlearnIcon from "@/assets/icons/logo_iLearn.svg?react";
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

  return (
    <>
      <Box ref={containerRef} sx={{ bgcolor: "#1A2734", py: "60px" }}>
        <Container maxWidth="xl">
          <Grid container spacing="40px">
            <Grid size={{ xs: 12, md: 4 }}>
              <Box
                className="footer-logo"
                sx={{
                  bgcolor: "#fff",
                  p: 2,
                  borderRadius: "50%",
                  width: "fit-content",
                }}
              >
                <IlearnIcon width={63} height={63} />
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
                <IconButton
                  className="footer-social-icon"
                  sx={{ p: 0 }}
                  onClick={() => {
                    window.open("youtube.com/@ILEARNTUTORS-b1o/", "_blank");
                  }}
                >
                  <YoutubeIcon />
                </IconButton>
                <IconButton
                  className="footer-social-icon"
                  sx={{ p: 0 }}
                  onClick={() => {
                    window.open(
                      "https://www.facebook.com/profile.php?id=61578583836086&rdid=AmlUv2AOkeEOBKhI&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F16nmk9FSWY%2F#",
                      "_blank",
                    );
                  }}
                >
                  <FacebookIcon />
                </IconButton>
                <IconButton
                  className="footer-social-icon"
                  sx={{ p: 0 }}
                  onClick={() => {
                    window.open("https://x.com/Ilearntutors", "_blank");
                  }}
                >
                  <XIcon />
                </IconButton>
                <IconButton
                  className="footer-social-icon"
                  sx={{ p: 0 }}
                  onClick={() => {
                    window.open("https://x.com/Ilearntutors", "_blank");
                  }}
                >
                  <TikTokIcon />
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

function FacebookIcon() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_facebook)">
        <path
          d="M42 21C42 9.40202 32.598 0 21 0C9.40202 0 0 9.40202 0 21C0 31.4813 7.67667 40.1701 17.7188 41.75V26.7188H12.2578V21H17.7188V16.6406C17.7188 11.25 20.9297 8.27344 25.8438 8.27344C28.1953 8.27344 30.6562 8.69531 30.6562 8.69531V13.9922H27.9453C25.2734 13.9922 24.4375 15.6504 24.4375 17.3516V21H30.4023L29.4492 26.7188H24.4375V41.75C34.3233 40.1701 42 31.4813 42 21Z"
          fill="#1877F2"
        />
        <path
          d="M29.4492 26.7188L30.4023 21H24.4375V17.3516C24.4375 15.7871 25.2031 14.2656 27.6562 14.2656H30.6562V8.69531C30.6562 8.69531 27.9375 8.27344 25.3438 8.27344C19.9297 8.27344 17.7188 11.5547 17.7188 16.6406V21H12.2578V26.7188H17.7188V41.75C18.8125 41.9219 19.9219 42 21 42C22.0781 42 23.1875 41.9219 24.2812 41.75V26.7188H29.4492Z"
          fill="white"
        />
      </g>
      <defs>
        <clipPath id="clip0_facebook">
          <rect width="42" height="42" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_twitterx)">
        <path
          d="M42 21C42 9.40202 32.598 0 21 0C9.40202 0 0 9.40202 0 21C0 32.598 9.40202 42 21 42C32.598 42 42 32.598 42 21Z"
          fill="#000000"
        />
        <path
          d="M24.9475 18.7695L34.0273 8.25H31.8757L23.9919 17.3848L17.6947 8.25H10.4316L19.9532 22.0664L10.4316 33.1016H12.5832L20.9078 23.4512L27.5564 33.1016H34.8195L24.9475 18.7695ZM21.9982 22.1885L21.0336 20.8086L13.3598 9.83008H16.6645L22.8579 18.6914L23.8225 20.0713L31.8767 31.5947H28.572L21.9982 22.1885Z"
          fill="white"
        />
      </g>
      <defs>
        <clipPath id="clip0_twitterx">
          <rect width="42" height="42" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_youtube)">
        <path
          d="M42 21C42 9.40202 32.598 0 21 0C9.40202 0 0 9.40202 0 21C0 32.598 9.40202 42 21 42C32.598 42 42 32.598 42 21Z"
          fill="#FF0000"
        />
        <path
          d="M31.9836 15.0144C31.7367 14.0846 31.0076 13.3555 30.0778 13.1086C28.3961 12.6562 21.0004 12.6562 21.0004 12.6562C21.0004 12.6562 13.6046 12.6562 11.9229 13.1086C10.9932 13.3555 10.264 14.0846 10.0172 15.0144C9.5647 16.6961 9.5647 20.9998 9.5647 20.9998C9.5647 20.9998 9.5647 25.3035 10.0172 26.9852C10.264 27.915 10.9932 28.6441 11.9229 28.891C13.6046 29.3434 21.0004 29.3434 21.0004 29.3434C21.0004 29.3434 28.3961 29.3434 30.0778 28.891C31.0076 28.6441 31.7367 27.915 31.9836 26.9852C32.436 25.3035 32.436 20.9998 32.436 20.9998C32.436 20.9998 32.436 16.6961 31.9836 15.0144Z"
          fill="white"
        />
        <path
          d="M18.6328 25.0098L24.7793 21L18.6328 16.9902V25.0098Z"
          fill="#FF0000"
        />
      </g>
      <defs>
        <clipPath id="clip0_youtube">
          <rect width="42" height="42" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_tiktok)">
        <path
          d="M42 21C42 9.40202 32.598 0 21 0C9.40202 0 0 9.40202 0 21C0 32.598 9.40202 42 21 42C32.598 42 42 32.598 42 21Z"
          fill="#000000"
        />
        <path
          d="M26.5 14.2C25.4 13.4 24.6 12.2 24.3 10.8H20.6V27.1C20.6 28.7 19.3 30 17.7 30C16.1 30 14.8 28.7 14.8 27.1C14.8 25.5 16.1 24.2 17.7 24.2C18.1 24.2 18.4 24.3 18.8 24.4V20.6C18.4 20.5 18.1 20.5 17.7 20.5C14 20.5 11 23.5 11 27.2C11 30.9 14 33.9 17.7 33.9C21.4 33.9 24.4 30.9 24.4 27.2V18.9C25.8 20 27.5 20.7 29.4 20.7V17C28.3 17 27.3 16.7 26.5 16.2V14.2Z"
          fill="white"
        />
        <path
          d="M26.5 14.2V16.2C27.3 16.7 28.3 17 29.4 17V13.3C28.4 13.3 27.4 12.9 26.5 12.3V14.2Z"
          fill="#25F4EE"
        />
        <path
          d="M18.8 20.6V24.4C18.4 24.3 18.1 24.2 17.7 24.2C16.1 24.2 14.8 25.5 14.8 27.1C14.8 27.3 14.8 27.5 14.9 27.7C15.2 26.3 16.4 25.3 17.8 25.3C18.2 25.3 18.5 25.4 18.9 25.5V21.7C18.9 21.3 18.9 20.9 18.8 20.6Z"
          fill="#FE2C55"
        />
      </g>
      <defs>
        <clipPath id="clip0_tiktok">
          <rect width="42" height="42" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
