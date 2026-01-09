import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import { Box, IconButton, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import Button from "@/components/new/Button";
import LinkExistingStudentAccount from "./LinkExistingStudentAccount";

interface StudentLinkingChoiceProps {
  currentStep: 1 | 2;
  setCurrentStep: React.Dispatch<React.SetStateAction<1 | 2>>;
  onNo: () => void;
  onNext: () => void;
}

export default function StudentLinkingChoice({
  currentStep,
  setCurrentStep,
  onNo,
  onNext,
}: StudentLinkingChoiceProps) {
  const { t, i18n } = useTranslation();

  const steps = {
    1: (
      <>
        <Typography
          sx={{
            fontSize: 16,
            fontWeight: 600,
            color: "#FF9F01",
            textAlign: "center",
          }}
        >
          {t("parent-signup:children_register.label")}
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            p: "20px",
            border: "1px solid #E7E7E7",
            borderRadius: "20px",
            mb: "10px",
            mt: "20px",
          }}
        >
          <Typography fontSize={16} fontWeight={600}>
            {t("parent-signup:already_has_children_account")}
          </Typography>
          <IconButton
            onClick={() => {
              setCurrentStep(2);
            }}
          >
            <ArrowForwardIosRoundedIcon
              sx={{
                width: 24,
                height: 24,

                rotate: i18n.language === "ar" ? "180deg" : "0deg",
              }}
            />
          </IconButton>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            p: "20px",
            border: "1px solid #E7E7E7",
            borderRadius: "20px",
          }}
        >
          <Typography fontSize={16} fontWeight={600}>
            {t("parent-signup:no_children_account")}
          </Typography>
          <IconButton onClick={onNo}>
            <ArrowForwardIosRoundedIcon
              sx={{
                width: 24,
                height: 24,
                rotate: i18n.language === "ar" ? "180deg" : "0deg",
              }}
            />
          </IconButton>
        </Box>
      </>
    ),
    2: <LinkExistingStudentAccount />,
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 1,
      }}
    >
      <Box sx={{ flex: 1 }}>{steps[currentStep as 1 | 2]}</Box>
      {currentStep != 1 && (
        <Button
          label={t("parent-signup:button.continue_to_verification")}
          variant="contained"
          sx={{
            height: "45px",
            maxWidth: 390,
            mx: "auto",
          }}
          fullWidth
          onClick={onNext}
        />
      )}
    </Box>
  );
}
