import {
  Box,
  Button as MUIButton,
  styled,
  Typography,
  useTheme,
} from "@mui/material";
import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import MotherIcon from "@/assets/icons/avatar/a-level.svg?react";
import FatherIcon from "@/assets/icons/avatar/braintree-ai.svg?react";
import GuardianIcon from "@/assets/icons/avatar/stage-2.svg?react";
import Button from "@/components/new/Button";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";
import type { ParentSignupFormType } from "./schema";
import type { ParentType } from "./type";

const StyledSelectRoleButton = styled(MUIButton, {
  shouldForwardProp: (prop) => prop !== "selected",
})<{ selected: ParentType | null }>(({ selected, theme }) => ({
  borderRadius: "20px",
  border: `2px solid ${
    selected == "father"
      ? "#F8201D"
      : selected == "mother"
        ? "#F8201D"
        : selected == "guardian"
          ? "#3685C7"
          : "transparent"
  }`,
  height: 237,
  width: "100%",
  [theme.breakpoints.down("sm")]: {
    height: 110,
    maxWidth: 112,
  },
  flexDirection: "column",
  gap: 10,
  bgcolor: "#fff",
  color: "#131313",
}));

export default function ParentRoleSelection({
  signupForm,
  onNext,
}: {
  signupForm: UseFormReturn<ParentSignupFormType>;
  onNext: () => void;
}) {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobileScreen = useIsMobileScreen();

  const parentType = signupForm.watch("parent_role") as ParentType;

  function handleSelectRole(role: ParentType) {
    signupForm.setValue("parent_role", role);
  }

  function handleNext() {
    if (!parentType) return;

    onNext();
  }

  return (
    <Box mt={2} sx={{ width: "100%" }}>
      <Typography variant="h6" fontWeight={600} fontSize={16} mb={2}>
        {t("parent-signup:form.parent_role.label")}
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: isMobileScreen ? "9px" : "19px",
        }}
      >
        <Box sx={{ flex: 1, textAlign: "center" }}>
          <StyledSelectRoleButton
            sx={{ bgcolor: theme.palette.keystage.aLevels_bg }}
            onClick={() => handleSelectRole("father")}
            selected={parentType === "father" ? "father" : null}
            disableRipple
          >
            <FatherIcon width={167} height={167} />
          </StyledSelectRoleButton>
          <Typography
            fontSize={16}
            variant="h6"
            fontWeight={600}
            textAlign="center"
            mt={1}
          >
            {t("parent-signup:form.parent_role.father.label")}
          </Typography>
        </Box>

        <Box sx={{ flex: 1, textAlign: "center" }}>
          <StyledSelectRoleButton
            sx={{ bgcolor: theme.palette.keystage.aLevels_bg }}
            onClick={() => handleSelectRole("mother")}
            selected={parentType === "mother" ? "mother" : null}
            disableRipple
          >
            <MotherIcon width={167} height={167} />
          </StyledSelectRoleButton>
          <Typography
            fontSize={16}
            variant="h6"
            fontWeight={600}
            textAlign="center"
            mt={1}
          >
            {t("parent-signup:form.parent_role.mother.label")}
          </Typography>
        </Box>
        <Box sx={{ flex: 1, textAlign: "center" }}>
          <StyledSelectRoleButton
            sx={{ bgcolor: theme.palette.keystage.stage2_bg }}
            onClick={() => handleSelectRole("guardian")}
            selected={parentType === "guardian" ? "guardian" : null}
            disableRipple
          >
            <GuardianIcon width={167} height={167} />
          </StyledSelectRoleButton>
          <Typography
            fontSize={16}
            variant="h6"
            fontWeight={600}
            textAlign="center"
            mt={1}
          >
            {t("parent-signup:form.parent_role.guardian.label")}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button
          label={t("parent-signup:button.next")}
          variant="contained"
          sx={{ height: "45px", maxWidth: 390 }}
          fullWidth
          disabled={!parentType}
          onClick={handleNext}
        />
      </Box>
    </Box>
  );
}
