import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import {
  Box,
  IconButton,
  Button as MUIButton,
  styled,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Outlet, useMatch, useNavigate } from "react-router-dom";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import StudentIcon from "@/assets/icons/avatar/ai-bot.svg?react";
import TutorIcon from "@/assets/icons/avatar/maddle-ai.svg?react";
import ParentIcon from "@/assets/icons/avatar/parent.svg?react";
import Button from "@/components/new/Button";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";
import type { UserRole } from "@/types/user";
import AuthWrapper from "../AuthWrapper";
import { signupPath } from "./path";

export const shakeAnimation = {
  "@keyframes shake": {
    "0%": { transform: "translateX(0)" },
    "25%": { transform: "translateX(-8px)" },
    "50%": { transform: "translateX(8px)" },
    "75%": { transform: "translateX(-8px)" },
    "100%": { transform: "translateX(0)" },
  },
};

const StyledSelectRoleButton = styled(MUIButton, {
  shouldForwardProp: (prop) => prop !== "selected",
})<{ selected: UserRole | null }>(({ theme, selected }) => ({
  borderRadius: "20px",
  border: `2px solid ${
    selected === "parent"
      ? "#F1393A"
      : selected === "tutor"
        ? "#FF9F01"
        : selected === "student"
          ? "#A168BE"
          : "transparent"
  }`,
  height: 237,
  [theme.breakpoints.down("sm")]: {
    maxWidth: 171,
    height: 170,
    mx: "auto",
    textAlign: "center",
  },
  width: "100%",
  flexDirection: "column",
  gap: 10,
  bgcolor: "#fff",
  color: "#131313",
}));

export default function Welcome() {
  const theme = useTheme();
  const { t, i18n } = useTranslation(["common", "auth"]);

  const [shake, setShake] = useState(false);
  const [userType, setUserType] = useState<UserRole | null>(null);
  const navigate = useNavigate();
  const isMobileScreen = useIsMobileScreen();

  function handleSelectRole(role: UserRole) {
    setUserType(role);
  }

  function handleNext() {
    if (!userType) {
      setShake(true);
      setTimeout(() => setShake(false), 1000);
      return;
    }

    navigate(userType);
  }

  const studentFormPathMatch = useMatch({
    path: `/${signupPath.main}/${signupPath.student}`,
    end: true,
  });
  const tutorFormPath = useMatch({
    path: `/${signupPath.main}/${signupPath.tutor}`,
    end: false,
  });

  const parentFormPath = useMatch({
    path: `/${signupPath.main}/${signupPath.parent}`,
    end: false,
  });

  if (studentFormPathMatch || tutorFormPath || parentFormPath) {
    return <Outlet />;
  }

  return (
    <AuthWrapper
      sx={{
        ...(shake && {
          animation: "shake 0.3s",
        }),
        ...shakeAnimation,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <IconButton
          sx={{
            width: isMobileScreen ? 32 : 40,
            height: isMobileScreen ? 32 : 40,
            bgcolor: theme.palette.button.secondary,
            "&:hover": {
              bgcolor: theme.palette.button.secondary,
              opacity: 0.9,
            },
          }}
          onClick={() => {
            navigate("/");
          }}
        >
          <ArrowBackIosNewRoundedIcon
            sx={{
              color: "#fff",
              width: 24,
              height: 24,
              rotate: i18n.language === "ar" ? "180deg" : "0deg",
            }}
          />
        </IconButton>

        <Typography fontWeight={600} variant="h5" fontSize={24}>
          {t("auth:register.title")}
        </Typography>
        <LanguageSwitcher />
      </Box>
      <Box mt={2}>
        <Typography variant="h6" fontWeight={600} fontSize={16} mb={2}>
          {t("auth:register.role.label")}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: isMobileScreen ? "10px" : "24px",
          }}
        >
          <Box sx={{ flex: 1 }}>
            <StyledSelectRoleButton
              sx={{ bgcolor: "#FEE1E1" }}
              onClick={() => handleSelectRole("parent")}
              selected={userType === "parent" ? "parent" : null}
              disableRipple
            >
              <ParentIcon
                width={isMobileScreen ? 140 : 225}
                height={isMobileScreen ? 100 : 83}
              />
            </StyledSelectRoleButton>
            <Typography
              fontSize={16}
              variant="h6"
              fontWeight={600}
              textAlign="center"
              mt={1}
            >
              {t("auth:register.role.parent.label")}
            </Typography>
          </Box>

          <Box sx={{ flex: 1 }}>
            <StyledSelectRoleButton
              sx={{ bgcolor: theme.palette.semantic.accent2 }}
              onClick={() => handleSelectRole("tutor")}
              selected={userType === "tutor" ? "tutor" : null}
              disableRipple
            >
              <TutorIcon
                width={isMobileScreen ? 121 : 167}
                height={isMobileScreen ? 121 : 167}
              />
            </StyledSelectRoleButton>
            <Typography
              fontSize={16}
              variant="h6"
              fontWeight={600}
              textAlign="center"
              mt={1}
            >
              {t("auth:register.role.tutor.label")}
            </Typography>
          </Box>
          <Box sx={{ flex: 1, textAlign: "center" }}>
            <StyledSelectRoleButton
              sx={{ bgcolor: theme.palette.semantic.accent3 }}
              onClick={() => handleSelectRole("student")}
              selected={userType === "student" ? "student" : null}
              disableRipple
            >
              <StudentIcon
                width={isMobileScreen ? 121 : 167}
                height={isMobileScreen ? 121 : 167}
              />
            </StyledSelectRoleButton>
            <Typography
              fontSize={16}
              variant="h6"
              fontWeight={600}
              textAlign="center"
              mt={1}
            >
              {t("auth:register.role.student.label")}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            label={t("auth:register.button.next")}
            variant="contained"
            sx={{ height: "45px", maxWidth: 390 }}
            fullWidth
            onClick={handleNext}
            disabled={!userType}
          />
        </Box>
      </Box>
    </AuthWrapper>
  );
}
