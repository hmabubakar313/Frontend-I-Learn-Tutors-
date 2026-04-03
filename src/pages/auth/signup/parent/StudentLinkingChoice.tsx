import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";
import { Box, Button as MUIButton, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import Button from "@/components/new/Button";
import type { DraftExistingStudent } from "@/types/parent";
import LinkExistingStudentAccount from "./LinkExistingStudentAccount";
import ManageChildren from "./ManageChildren";

interface StudentLinkingChoiceProps {
  currentStep: 1 | 2 | 3;
  setCurrentStep: React.Dispatch<React.SetStateAction<1 | 2 | 3>>;
  draftId: string | null;
  linkedStudents: DraftExistingStudent[];
  onChildRemoved: (studentUserId: string) => void;
  pendingLinkEmails: string[];
  onAddPendingEmail: (email: string) => Promise<void>;
  onRemovePendingEmail: (email: string) => void;
  isLinkingEmail?: boolean;
  onNext: () => void;
}

export default function StudentLinkingChoice({
  currentStep,
  setCurrentStep,
  draftId,
  linkedStudents,
  onChildRemoved,
  pendingLinkEmails,
  onAddPendingEmail,
  onRemovePendingEmail,
  isLinkingEmail = false,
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

        <MUIButton
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            p: "20px",
            border: "1px solid #E7E7E7",
            borderRadius: "20px",
            height: "64px",
            color: "#131313",
            mb: "10px",
            mt: "20px",
            textTransform: "none",
          }}
          fullWidth
          onClick={() => {
            setCurrentStep(2);
          }}
        >
          <Typography fontSize={16} fontWeight={600} sx={{}}>
            {t("parent-signup:already_has_children_account")}
          </Typography>
          {/* <IconButton
            onClick={() => {
              setCurrentStep(2);
            }}
          > */}
          <KeyboardArrowRightRoundedIcon
            sx={{
              width: 24,
              height: 24,
              color: "#287C74",
              rotate: i18n.language === "ar" ? "180deg" : "0deg",
            }}
          />
          {/* </IconButton> */}
        </MUIButton>
        <MUIButton
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            p: "20px",
            border: "1px solid #E7E7E7",
            borderRadius: "20px",
            height: "64px",
            color: "#131313",
            textTransform: "none",
          }}
          fullWidth
          onClick={() => {
            setCurrentStep(3);
          }}
        >
          <Typography fontSize={16} fontWeight={600}>
            Register a New Child Student Account
          </Typography>
          {/* <IconButton onClick={onNo}> */}
          <KeyboardArrowRightRoundedIcon
            sx={{
              width: 24,
              height: 24,
              fontSize: 24,
              color: "#287C74",
              rotate: i18n.language === "ar" ? "180deg" : "0deg",
            }}
          />
          {/* </IconButton> */}
        </MUIButton>
      </>
    ),
    2: (
      <LinkExistingStudentAccount
        pendingEmails={pendingLinkEmails}
        onAddEmail={onAddPendingEmail}
        onRemoveEmail={onRemovePendingEmail}
        isLoading={isLinkingEmail}
      />
    ),
    3: (
      <ManageChildren
        draftId={draftId}
        linkedStudents={linkedStudents}
        onChildRemoved={onChildRemoved}
      />
    ),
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
      <Box sx={{ flex: 1 }}>{steps[currentStep as 1 | 2 | 3]}</Box>
      {currentStep !== 1 && (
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
          disabled={currentStep === 2 && pendingLinkEmails.length === 0}
        />
      )}
    </Box>
  );
}
