import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, IconButton, Slide, Typography, useTheme } from "@mui/material";
import { useCallback, useEffect, useMemo, useState } from "react";
import { type FieldPath, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Outlet, useLocation, useMatch, useNavigate } from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import Button from "@/components/new/Button";
import { useToast } from "@/hooks/use-toast";
import {
  fileToBase64Upload,
  parseApiError,
  useCheckUserExists,
  useCompleteParentDraft,
  useLinkStudent,
  useStartOrResumeDraft,
} from "@/hooks/useParentRegistration";
import useSnackbar from "@/hooks/useSnackbar";
import type { DraftExistingStudent, SelectOption } from "@/types/parent";
import type { OTPDTO } from "@/types/user";
import { isRTL } from "@/utils/new";
import AuthWrapper from "../../AuthWrapper";
import VerifyOTP from "../../VerifyOTP";
import { signupPath } from "../path";
import ConfirmationAndAccess from "./ConfirmationAndAccess";
import { stepFields } from "./config";
import ParentRoleSelection from "./ParentRoleSelection";
import Profile from "./Profile";
import ProgressBar from "./ProgressBar";
import StudentLinkingChoice from "./StudentLinkingChoice";
import { type ParentSignupFormType, parentSignupSchema } from "./schema";
import Verification from "./Verification";

export default function ParentForm() {
  const signupForm = useForm({
    resolver: zodResolver(parentSignupSchema),
    defaultValues: {
      parent_role: "",
      username: "",
      email: "",
      password: "",
      confirm_password: "",
      country: {
        value: "GB",
        label: "United Kingdom",
      },
      phoneData: undefined,
      government_id: null,
      supporting_document: null,
      isOtpVerified: false,
      confirm_legal_parent_or_guardian: false,
    },
    mode: "onChange",
  });

  const { t, i18n } = useTranslation(["common", "parent-signup"]);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const { toast } = useToast();
  const { showSnackbar } = useSnackbar();

  const [step, setStep] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [linkingStep, setLinkingStep] = useState<1 | 2 | 3>(1);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false);
  const [draftId, setDraftId] = useState<string | null>(null);
  const [linkedStudents, setLinkedStudents] = useState<DraftExistingStudent[]>(
    [],
  );
  const [pendingLinkEmails, setPendingLinkEmails] = useState<string[]>([]);
  const [isOTPLoading, setIsOTPLoading] = useState(false);

  const {
    mutate: startOrResumeDraft,
    loading: draftLoading,
    error: draftError,
  } = useStartOrResumeDraft();
  const {
    mutate: completeDraft,
    loading: completingDraft,
    error: completeError,
  } = useCompleteParentDraft();
  const {
    mutate: linkStudent,
    loading: linkingStudent,
    error: linkStudentError,
  } = useLinkStudent();
  const {
    mutate: checkUserExists,
    loading: checkingUser,
    error: checkUserError,
  } = useCheckUserExists();

  useEffect(() => {
    const message =
      draftError || completeError || linkStudentError || checkUserError;
    if (!message) return;

    toast({
      title: "Request Error",
      description: message,
      variant: "destructive",
    });
  }, [draftError, completeError, linkStudentError, checkUserError, toast]);

  useEffect(() => {
    const state = location.state as
      | {
          parentChildCreated?: boolean;
          childStudent?: DraftExistingStudent;
        }
      | undefined;

    if (!state?.parentChildCreated || !state.childStudent) return;

    setLinkedStudents((prev) => {
      if (
        prev.some((student) => student.user_id === state.childStudent?.user_id)
      ) {
        return prev;
      }
      return [state.childStudent!, ...prev];
    });

    setStep(2);
    setLinkingStep(3);

    toast({
      title: "Child Account Linked",
      description: `${state.childStudent.username} has been added to this parent registration.`,
      variant: "default",
    });

    navigate(location.pathname, { replace: true, state: null });
  }, [location.pathname, location.state, navigate, toast]);

  // ========== STEP WATCH & VALIDATION ==========
  const watchStepValues = useWatch({
    control: signupForm.control,
    name: stepFields[step],
  });

  const isCurrentStepValid = useMemo(() => {
    if (step == 0) return;

    const fields = stepFields[step];

    const baseValid = fields.every((field, index) => {
      const hasError = Boolean(
        signupForm.getFieldState(field as FieldPath<ParentSignupFormType>)
          .error,
      );

      const value = watchStepValues?.[index];

      const hasValue = Array.isArray(value)
        ? value.length > 0
        : value && typeof value === "object"
          ? Object.keys(value).length > 0
          : Boolean(value);

      return !hasError && hasValue;
    });

    if (step == 1) {
      const password = watchStepValues?.[2];
      const confirm = watchStepValues?.[3];

      // Require both values + equality
      const passwordsMatch =
        Boolean(password) && Boolean(confirm) && password === confirm;

      return baseValid && passwordsMatch;
    }

    return baseValid;
  }, [step, watchStepValues, signupForm, signupForm.formState.errors]);

  // ========== HANDLERS ==========

  /**
   * Start fresh draft or resume existing when moving to step 2
   */
  const handleStartOrResumeDraftOnStep2 = useCallback(async () => {
    try {
      const formData = signupForm.getValues();

      const result = await startOrResumeDraft({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        confirm_password: formData.confirm_password,
        country: formData.country as SelectOption,
        phoneData: formData.phoneData as any,
        isOtpVerified: true,
      });

      setDraftId(result.draft_id);
      setLinkedStudents(result.existing_students || []);

      setDirection("left");
      setStep(2);
    } catch (err) {
      const errorMsg = parseApiError(err);
      toast({
        title: "Error",
        description: errorMsg,
        variant: "destructive",
      });
    }
  }, [signupForm, startOrResumeDraft, toast]);

  /**
   * Complete parent registration
   */
  const handleCompleteRegistration = useCallback(async () => {
    try {
      if (!draftId) {
        toast({
          title: "Error",
          description: "No draft found. Please start from the beginning.",
          variant: "destructive",
        });
        return;
      }

      const formData = signupForm.getValues();

      // Convert files to base64
      let govIdUpload = null;
      let supportDocUpload = null;

      if (formData.government_id) {
        govIdUpload = await fileToBase64Upload(formData.government_id);
      }

      if (formData.supporting_document) {
        supportDocUpload = await fileToBase64Upload(
          formData.supporting_document,
        );
      }

      const completionResult = await completeDraft(draftId, {
        parent_role: (formData.parent_role as any) || "other",
        government_id: govIdUpload as any,
        supporting_document: supportDocUpload as any,
        confirm_legal_parent_or_guardian:
          formData.confirm_legal_parent_or_guardian === true,
      });

      // Send link requests for existing student emails collected during step 2.
      if (completionResult.parent_id && pendingLinkEmails.length) {
        await Promise.all(
          pendingLinkEmails.map((studentEmail) =>
            linkStudent({
              parent_id: completionResult.parent_id,
              student_email: studentEmail,
            }),
          ),
        );
      }

      toast({
        title: "Success!",
        description: "Your parent account has been created successfully!",
        variant: "default",
      });

      // Clear draft from storage
      localStorage.removeItem("parent_draft_id");
      sessionStorage.removeItem("parent_draft_id");

      // Parent dashboard data should be accessed only after login.
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      const errorMsg = parseApiError(err);
      toast({
        title: "Registration Error",
        description: errorMsg,
        variant: "destructive",
      });
    }
  }, [
    draftId,
    signupForm,
    completeDraft,
    pendingLinkEmails,
    linkStudent,
    toast,
    navigate,
  ]);

  const handleAddPendingEmail = useCallback(
    async (email: string) => {
      if (!email) return;

      const normalizedEmail = email.trim().toLowerCase();
      const parentEmail = signupForm.getValues("email")?.trim().toLowerCase();

      if (normalizedEmail === parentEmail) {
        toast({
          title: "Invalid Student Email",
          description: "You cannot link your own parent email as a student.",
          variant: "destructive",
        });
        return;
      }

      if (pendingLinkEmails.includes(normalizedEmail)) {
        toast({
          title: "Already Added",
          description: "This student email is already queued.",
          variant: "destructive",
        });
        return;
      }

      if (
        linkedStudents.some(
          (student) => student.email?.toLowerCase() === normalizedEmail,
        )
      ) {
        toast({
          title: "Already Linked",
          description: "This student is already linked in the current draft.",
          variant: "destructive",
        });
        return;
      }

      try {
        const existsResult = await checkUserExists(normalizedEmail);

        if (!existsResult.exists) {
          toast({
            title: "Student Not Found",
            description: "Only registered student emails can be added.",
            variant: "destructive",
          });
          return;
        }

        if ((existsResult.user_type || "").toLowerCase() !== "student") {
          toast({
            title: "Invalid User Type",
            description: "Only registered student emails can be added.",
            variant: "destructive",
          });
          return;
        }

        setPendingLinkEmails((prev) => [...prev, normalizedEmail]);

        toast({
          title: "Student Added",
          description:
            "Student will get a verification link after parent registration is successfully submitted.",
          variant: "default",
        });
      } catch (error) {
        toast({
          title: "Validation Failed",
          description: parseApiError(error),
          variant: "destructive",
        });
      }
    },
    [signupForm, pendingLinkEmails, linkedStudents, checkUserExists, toast],
  );

  const handleRemovePendingEmail = useCallback(
    (email: string) => {
      setPendingLinkEmails((prev) => prev.filter((item) => item !== email));
      toast({
        title: "Removed",
        description: "Student email removed from pending requests.",
        variant: "default",
      });
    },
    [toast],
  );

  const handleChildRemoved = useCallback((studentUserId: string) => {
    setLinkedStudents((prev) =>
      prev.filter((student) => student.user_id !== studentUserId),
    );
  }, []);

  function getSlideDirection(dir: "left" | "right") {
    if (!isRTL(i18n.language)) return dir;
    return dir === "left" ? "right" : "left";
  }

  function validateCurrentStep() {
    return signupForm.trigger(stepFields[step]);
  }

  async function handleNext() {
    if (step == 1 && !signupForm.getValues("isOtpVerified")) {
      try {
        setIsOTPLoading(true);

        const checkUserExist: {
          success: boolean;
          exists: boolean;
          email: string;
          user_type: string;
          message: string;
        } = await ILearnApi.get(
          `auth/check-user-exists?email=${signupForm.getValues("email")}`,
        );

        if (checkUserExist.exists) {
          throw new Error(t("auth:form_errors.email_exists"));
        }

        const response: OTPDTO = await ILearnApi.post("auth/send-otp", {
          user_email: signupForm.getValues("email"),
        });

        if (
          !response.success &&
          response?.message.includes("Maximum OTP sends reached for today")
        ) {
          throw new Error(response.message);
        }
        setIsOtpDialogOpen(true);
      } catch (error: unknown) {
        const message =
          error instanceof Error
            ? error.message
            : typeof error === "string"
              ? error
              : "Failed to send OTP.";

        showSnackbar({
          message,
          AlertProps: { severity: "error" },
        });
      } finally {
        setIsOTPLoading(false);
      }
      return;
    }

    if (step == 1) {
      // Moving to step 2, start/resume draft
      handleStartOrResumeDraftOnStep2();
      return;
    }

    if (step == 4) {
      // Complete registration
      handleCompleteRegistration();
      return;
    }

    validateCurrentStep().then((isValid) => {
      if (!isValid) {
        return;
      }

      setDirection("left");
      setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4 | 5);
    });
  }

  function handleClose() {
    if (step == 0) {
      return navigate("..");
    }

    if (step == 2 && linkingStep > 1) {
      setDirection("right");
      setLinkingStep((prev) => (prev - 1) as 1 | 2 | 3);
      return;
    }

    setDirection("right");
    setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4 | 5);
  }

  const createStudentPathMatch = useMatch({
    path: `/${signupPath.main}/${signupPath.parent}/${signupPath.student}/create`,
    end: true,
  });

  if (createStudentPathMatch) {
    return <Outlet />;
  }

  // ========== RENDER STEPS ==========
  const steps = {
    0: (
      <ParentRoleSelection
        signupForm={signupForm}
        onNext={() => {
          setDirection("left");
          setStep(1);
        }}
      />
    ),
    1: <Profile signupForm={signupForm} />,
    2: (
      <StudentLinkingChoice
        currentStep={linkingStep}
        setCurrentStep={setLinkingStep}
        draftId={draftId}
        linkedStudents={linkedStudents}
        onChildRemoved={handleChildRemoved}
        pendingLinkEmails={pendingLinkEmails}
        onAddPendingEmail={handleAddPendingEmail}
        onRemovePendingEmail={handleRemovePendingEmail}
        isLinkingEmail={checkingUser || linkingStudent}
        onNext={() => {
          handleNext();
        }}
      />
    ),
    3: <Verification signupForm={signupForm} />,
    4: <ConfirmationAndAccess />,
    5: <div>Parent Step 5</div>,
  };

  return (
    <>
      <AuthWrapper sx={{ overflow: "hidden", justifyContent: "space-between" }}>
        <Box
          flex={1}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "30px",
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <IconButton
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: theme.palette.button.secondary,
                  "&:hover": {
                    bgcolor: theme.palette.button.secondary,
                    opacity: 0.9,
                  },
                }}
                onClick={handleClose}
                disabled={draftLoading || completingDraft}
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
                {t("parent-signup:signup.title")}
              </Typography>
              <LanguageSwitcher />
            </Box>
            {step != 0 && <ProgressBar step={step} />}
          </Box>

          <Slide
            key={step}
            direction={getSlideDirection(direction)}
            timeout={350}
            in={true}
            mountOnEnter
            unmountOnExit
            style={{ display: "flex" }}
          >
            <Box
              sx={{
                flex: 1,
              }}
            >
              {steps[step]}
            </Box>
          </Slide>
        </Box>
        {step != 0 && step != 2 && (
          <Box sx={{ textAlign: "center", mt: 4 }}>
            <Button
              label={t(
                `parent-signup:button.${
                  step == 4
                    ? "view_dashboard"
                    : step > 2
                      ? "continue_to_verification"
                      : "next"
                }`,
              )}
              variant="contained"
              sx={{ height: "45px", maxWidth: 390 }}
              fullWidth
              onClick={handleNext}
              disabled={
                !isCurrentStepValid ||
                draftLoading ||
                completingDraft ||
                isOTPLoading
              }
              isLoading={draftLoading || completingDraft || isOTPLoading}
            />
          </Box>
        )}
      </AuthWrapper>

      {/* OTP Verification Modal */}
      <VerifyOTP
        isOpen={isOtpDialogOpen}
        email={signupForm.getValues("email")}
        onClose={() => {
          setIsOtpDialogOpen(false);
        }}
        onSuccess={() => {
          signupForm.setValue("isOtpVerified", true);
          setIsOtpDialogOpen(false);
          void handleStartOrResumeDraftOnStep2();
        }}
      />
    </>
  );
}
