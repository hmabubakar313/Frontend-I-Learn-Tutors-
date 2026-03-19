import { useClerk } from "@clerk/clerk-react";
import { useGSAP } from "@gsap/react";
import { AppBar, Box, Container, Toolbar, useTheme } from "@mui/material";
import gsap from "gsap";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import LogoIcon from "@/assets/icons/logo_iLearn.svg";
import Button from "@/components/new/Button";
import { navItems } from "./config";
import MobileMenuIconButton from "./MobileMenuIconButton";

export default function Header() {
  const { t, i18n } = useTranslation();
  const headerRef = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const { redirectToSignIn } = useClerk();
  const navigate = useNavigate();

  //   Menu Appear Animation
  useGSAP(
    () => {
      const headerTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      headerTl
        .from(headerRef.current, {
          y: -120,
          opacity: 0,
        })
        .from(
          ".ilearn-logo",
          {
            x: -50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.5",
        )
        .from(
          ".nav-item",
          {
            scale: 0,
            opacity: 0,
            duration: 0.1,
            stagger: 0.2,
          },
          "==",
        )
        .from(
          ".button-free-trial",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.2",
        )
        .from(
          ".button-sign-in",
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.3",
        );
    },
    { scope: headerRef },
  );

  return (
    <Box
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 1100,
      }}
    >
      <Container maxWidth="2xl">
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "#fff",
            borderRadius: "60px",
            py: "8px",
            overflow: "hidden",
            display: { xs: "none", lg: "flex" },
          }}
          ref={headerRef}
        >
          <Toolbar sx={{ justifyContent: "space-between", gap: "20px" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <Box
                component="img"
                src={LogoIcon}
                alt="I Learn Tutors Logo"
                width={62}
                height={62}
                className="ilearn-logo"
              />
              <LanguageSwitcher />
            </Box>
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: "50px",
              }}
            >
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  // to={item.href}
                  to="/"
                  className="nav-item"
                  style={{
                    color: theme.palette.primary.main,
                    fontSize: 20,
                    fontWeight: 700,
                    fontFamily:
                      i18n.language == "ar"
                        ? "'Noto Sans Arabic', sans-serif"
                        : "Nunito, sans-serif",
                    whiteSpace: "nowrap",
                  }}
                >
                  {t(`landing:${item.label}`)}
                </Link>
              ))}
            </Box>
            <Box sx={{ display: "flex", gap: "20px" }}>
              <Button
                label={t("landing:button.free_trial")}
                variant="contained"
                sx={{ height: 48, bgcolor: "#A168BE", whiteSpace: "nowrap" }}
                className="button-free-trial"
                onClick={() => navigate("/register")}
              />
              <Button
                label={t("landing:button.sign_in")}
                variant="contained"
                sx={{ height: 48, whiteSpace: "nowrap" }}
                className="button-sign-in"
                // onClick={() => navigate("/login")}
                onClick={() => redirectToSignIn()}
              />
            </Box>
          </Toolbar>
        </AppBar>
        <MobileMenuIconButton />
      </Container>
    </Box>
  );
}
