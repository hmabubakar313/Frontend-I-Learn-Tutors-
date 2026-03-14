import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Box, Container, IconButton } from "@mui/material";
import Slider, { type Settings } from "react-slick";
import CommentIcon from "@/assets/icons/comment.svg?react";
import ParentFeedbackImg from "@/assets/images/landing/feedback.png";
import Typography from "./Typography";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";

export default function ParentFeedback() {
  const { t, i18n } = useTranslation();
  const sliderRef = useRef<Slider | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobileScreen();

  const settings: Settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 1,
    centerMode: true,
    centerPadding: isMobile ? "15px" : "200px",
    autoplay: true,
    autoplaySpeed: 3000,
  };

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 20%",
        },
      });

      tl.fromTo(
        ".heading",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      ).fromTo(
        ".description",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "-=0.4",
      );
    },
    { scope: containerRef },
  );

  return (
    <Box sx={{ bgcolor: "#fff", py: "60px" }} ref={containerRef}>
      <Container maxWidth="xl">
        <Typography
          textAlign={{ xs: "center", md: "left" }}
          fontSize={{ xs: 24, md: 44 }}
          className="heading"
        >
          {t("landing:feedback.title")}
        </Typography>

        <Typography
          light
          textAlign={{ xs: "center", md: "left" }}
          fontSize={{ xs: 18, md: 24 }}
          className="description"
        >
          {t("landing:feedback.description")}
        </Typography>
      </Container>

      <Box sx={{ mt: "20px" }}>
        <Slider ref={sliderRef} {...settings}>
          {Array.from({ length: 10 }).map((_, index) => (
            <Box key={index} sx={{ px: { xs: 0.5, md: 1 } }}>
              <Box
                sx={{
                  height: "40px",
                  ml: { xs: 0, md: "180px" },
                  ...(isMobile && {
                    display: "flex",
                    justifyContent: "end",
                  }),
                  "& svg": {
                    "& path": {
                      fill: (theme) =>
                        theme.palette.semantic[
                          `accent${(index % 5) + 1}` as keyof typeof theme.palette.semantic
                        ],
                    },
                  },
                }}
              >
                <CommentIcon />
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  gap: { xs: "10px", md: "15px" },
                }}
              >
                <Box
                  component="img"
                  src={ParentFeedbackImg}
                  alt="parent feedback"
                  title="Parent Feedback"
                  sx={{
                    width: { xs: "100%", md: 281 },
                    height: { xs: 200, md: 332 },
                    objectFit: "cover",
                    borderRadius: { xs: "20px", md: 0 },
                  }}
                />
                <Box
                  sx={{
                    flex: 1,
                    borderRadius: "40px",
                    height: { xs: "auto", md: 332 },
                    py: { xs: "16px", md: "20px" },
                    px: { xs: "16px", md: "30px" },
                    backgroundColor: (theme) =>
                      theme.palette.semantic[
                        `accent${(index % 5) + 1}` as keyof typeof theme.palette.semantic
                      ],
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: { xs: "12px", md: 0 },
                  }}
                >
                  <Typography fontSize={{ xs: 14, md: 24 }} fontWeight={400}>
                    I absolutely love using this app to celebrate my loved ones
                    and make them feel special. It creates a space where I can
                    share meaningful moments, send thoughtful gestures, and stay
                    connected in a fun way. The experience feels personal and
                    easy to use.
                  </Typography>
                  <Box>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 1,
                        mt: "10px",
                        flexWrap: "wrap",
                      }}
                    >
                      <Typography fontSize={{ xs: 16, md: 24 }}>
                        Emily Thomson
                      </Typography>
                      <Box sx={{ display: "flex", gap: "3px" }}>
                        {Array.from({ length: 5 }).map((_, starIndex) => (
                          <Box
                            key={starIndex}
                            sx={{
                              width: { xs: 20, md: 30 },
                              height: { xs: 19, md: 29 },
                            }}
                          >
                            <svg
                              width="100%"
                              height="100%"
                              viewBox="0 0 30 29"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M24.0955 28.4644C23.0292 29.2239 16.1874 24.4095 14.8771 24.3989C13.5667 24.3884 6.64789 29.0921 5.59404 28.3155C4.54019 27.539 7.01774 19.5628 6.62292 18.3169C6.22809 17.071 -0.396253 11.963 0.0187003 10.7236C0.433745 9.48415 8.80673 9.36904 9.87302 8.60954C10.9393 7.85013 13.7641 -0.0104798 15.0746 1.04902e-05C16.3848 0.010592 19.082 7.91563 20.1359 8.69218C21.1897 9.46865 29.5599 9.71859 29.9548 10.9645C30.3496 12.2104 23.6436 17.2111 23.2285 18.4505C22.8136 19.6899 25.1618 27.7049 24.0955 28.4644Z"
                                fill="url(#paint0_linear_2590_1745)"
                              />
                              <defs>
                                <linearGradient
                                  id="paint0_linear_2590_1745"
                                  x1="3.83635e-05"
                                  y1="14.2728"
                                  x2="29.9715"
                                  y2="14.2728"
                                  gradientUnits="userSpaceOnUse"
                                >
                                  <stop stopColor="#FCD635" />
                                  <stop offset="1" stopColor="#F7A928" />
                                </linearGradient>
                              </defs>
                            </svg>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                    <Typography fontSize={{ xs: 14, md: 22 }} fontWeight={400}>
                      CTO, Innovative Crop.
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </Slider>

        {/* Custom Navigation Buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 2,
            mt: 4,
          }}
        >
          <IconButton
            onClick={() => sliderRef.current?.slickPrev()}
            sx={{
              bgcolor: (theme) => theme.palette.button.secondary,
              color: "#fff",
              width: 48,
              height: 48,
              "&:hover": { bgcolor: (theme) => theme.palette.button.secondary },
            }}
          >
            {i18n.dir() == "rtl" ? <ArrowForwardIcon /> : <ArrowBackIcon />}
          </IconButton>

          <IconButton
            onClick={() => sliderRef.current?.slickNext()}
            sx={{
              bgcolor: (theme) => theme.palette.button.primary,
              color: "#fff",
              width: 48,
              height: 48,
              "&:hover": { bgcolor: (theme) => theme.palette.button.primary },
            }}
          >
            {i18n.dir() == "rtl" ? <ArrowBackIcon /> : <ArrowForwardIcon />}
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
