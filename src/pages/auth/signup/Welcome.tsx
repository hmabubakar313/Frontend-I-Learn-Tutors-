import { Box, Button, styled, Typography, useTheme } from "@mui/material";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import StudentIcon from "@/assets/icons/avatar/ai-bot.svg?react";
import TutorIcon from "@/assets/icons/avatar/maddle-ai.svg?react";
import ParentIcon from "@/assets/icons/avatar/parent.svg?react";
import type { UserRole } from "@/types/user";
import type { SignupFormType } from "./schema";

const StyledSelectRoleButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "selected",
})<{ selected: UserRole | null }>(({ selected }) => ({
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
  width: "100%",
  flexDirection: "column",
  gap: 10,
  bgcolor: "#fff",
  color: "#131313",
  "&:hover": {
    borderColor:
      selected === "parent"
        ? "#F1393A"
        : selected === "tutor"
          ? "#FF9F01"
          : selected === "student"
            ? "#A168BE"
            : "transparent",
    bgcolor: "#f9f9f9",
  },
}));

export default function Welcome({
  signupForm,
}: {
  signupForm: UseFormReturn<SignupFormType>;
}) {
  const theme = useTheme();
  const { t } = useTranslation();
  const userType = signupForm.watch("user_type");

  function handleSelectRole(role: "student" | "tutor" | "parent") {
    signupForm.setValue("user_type", role);
  }

  return (
    <Box mt={2}>
      <Typography variant="h6" fontWeight={600} fontSize={16} mb={2}>
        {t("auth:register.role.label")}
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box sx={{ flex: 1 }}>
          <StyledSelectRoleButton
            sx={{ bgcolor: "#FEE1E1" }}
            onClick={() => handleSelectRole("parent")}
            selected={userType === "parent" ? "parent" : null}
            disableRipple
          >
            <ParentIcon />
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
            <TutorIcon width={167} height={167} />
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
        <Box sx={{ flex: 1 }}>
          <StyledSelectRoleButton
            sx={{ bgcolor: theme.palette.semantic.accent3 }}
            onClick={() => handleSelectRole("student")}
            selected={userType === "student" ? "student" : null}
            disableRipple
          >
            <StudentIcon width={167} height={167} />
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
    </Box>
  );
}
