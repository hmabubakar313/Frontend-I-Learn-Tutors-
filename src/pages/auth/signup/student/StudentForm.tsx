import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Slide,
  Typography,
  useTheme,
} from "@mui/material";
import { useMemo, useState } from "react";
import { type FieldPath, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useFetcher, useLocation, useNavigate } from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import Button from "@/components/new/Button";
import useFetcherDataError from "@/hooks/useFetcherDataError";
import useFetcherDataSnackbar from "@/hooks/useFetcherDataSnackbar";
import {
  fileToBase64Upload,
  parseApiError,
  useAddChildToDraft,
} from "@/hooks/useParentRegistration";
import useSnackbar from "@/hooks/useSnackbar";
import type { DraftExistingStudent } from "@/types/parent";
import type { OTPDTO } from "@/types/user";
import { isRTL } from "@/utils/new";
import AuthWrapper from "../../AuthWrapper";
import VerifyOTP from "../../VerifyOTP";
import { signupPath } from "../path";
import AccountSetup from "./AccountSetup";
import { stepFields } from "./config";
import ProgressBar from "./ProgressBar";
import StudentProfile from "./StudentProfile";
import StudentVerification from "./StudentVerification";
import {
  parentChildStudentSignupSchema,
  type StudentSignupFormType,
  studentSignupSchema,
} from "./schema";

export default function StudentForm() {
  const location = useLocation();
  const parentFlowState = location.state as
    | {
        fromParentSignup?: boolean;
        draftId?: string;
      }
    | undefined;
  const isParentChildFlow = Boolean(parentFlowState?.fromParentSignup);
  const parentDraftId = parentFlowState?.draftId ?? null;

  const signupForm = useForm({
    resolver: zodResolver(
      isParentChildFlow ? parentChildStudentSignupSchema : studentSignupSchema,
    ),
    defaultValues: {
      username: "",
      stage: {
        value: "",
        label: "",
      },
      phoneData: undefined,
      accessibility_needs: [],
      learning_preferences: [],
      government_id: null,
      profile_picture: null,
      email: "",
      password: "",
      confirm_password: "",
      gdpr_and_safeguard: false,
      payment_terms: false,
      isOtpVerified: false,
    },
    mode: "onChange",
  });

  const { t, i18n } = useTranslation(["common", "auth"]);
  const navigate = useNavigate();
  const { showSnackbar } = useSnackbar();

  const fetcher = useFetcher();
  const { mutate: addChildToDraft, loading: addingChild } =
    useAddChildToDraft();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false);
  const [isOTPLoading, setIsOTPLoading] = useState(false);
  const [showUnderAgeDisclaimer, setShowUnderAgeDisclaimer] = useState(false);

  const watchStepValues = useWatch({
    control: signupForm.control,
    name: stepFields[step],
  });

  const theme = useTheme();

  const steps = {
    1: <StudentProfile signupForm={signupForm} />,
    2: <StudentVerification signupForm={signupForm} />,
    3: <AccountSetup signupForm={signupForm} />,
  };

  const isCurrentStepValid = useMemo(() => {
    const fields = stepFields[step];

    return fields.every((field, index) => {
      const hasError = Boolean(
        signupForm.getFieldState(field as FieldPath<StudentSignupFormType>)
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
  }, [step, watchStepValues, signupForm, signupForm.formState.errors]);

  function validateCurrentStep() {
    return signupForm.trigger(stepFields[step]);
  }

  async function submitAsParentChildFlow() {
    if (!parentDraftId) {
      showSnackbar({
        message:
          "Parent draft not found. Please restart parent registration step.",
        AlertProps: { severity: "error" },
      });
      return;
    }

    try {
      const values = signupForm.getValues();

      let govIdUpload;
      let profilePicUpload;

      if (values.government_id instanceof File) {
        govIdUpload = await fileToBase64Upload(values.government_id);
      }

      if (values.profile_picture instanceof File) {
        profilePicUpload = await fileToBase64Upload(values.profile_picture);
      }

      const linkedStudent = await addChildToDraft(parentDraftId, {
        username: values.username,
        dob: values.dob || "",
        stage: values.stage as any,
        gender: values.gender as any,
        country: values.country as any,
        phoneData: values.phoneData as any,
        accessibility_needs: (values.accessibility_needs || []).filter(
          Boolean,
        ) as string[],
        learning_preferences: (values.learning_preferences || []).filter(
          Boolean,
        ) as string[],
        email: values.email,
        password: values.password,
        government_id: govIdUpload,
        profile_picture: profilePicUpload,
      });

      const childStudent: DraftExistingStudent = {
        student_id: linkedStudent.student.student_id,
        user_id: linkedStudent.student.user_id,
        username: linkedStudent.student.username,
        email: linkedStudent.student.email,
        dob: values.dob || "",
        stage: linkedStudent.student.stage,
        gender: values.gender as any,
        is_managed_account: linkedStudent.student.is_managed_account,
      };

      navigate(`/${signupPath.main}/${signupPath.parent}`, {
        state: {
          parentChildCreated: true,
          childStudent,
        },
      });
    } catch (error) {
      showSnackbar({
        message: parseApiError(error),
        AlertProps: { severity: "error" },
      });
    }
  }

  async function handleNext() {
    if (step == 3 && !signupForm.getValues("isOtpVerified")) {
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
          throw new Error("auth:form_errors.email_exists");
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
          message: t(message),
          AlertProps: { severity: "error" },
        });
      } finally {
        setIsOTPLoading(false);
      }
      return;
    }

    validateCurrentStep().then((isValid) => {
      if (!isParentChildFlow && isValid) {
        if (step === 1) {
          const dob = signupForm.getValues("dob");
          const dobDate = dob ? new Date(dob) : null;
          if (dobDate && !Number.isNaN(dobDate.getTime())) {
            const now = new Date();
            const age =
              now.getFullYear() -
              dobDate.getFullYear() -
              (now <
              new Date(now.getFullYear(), dobDate.getMonth(), dobDate.getDate())
                ? 1
                : 0);

            if (age < 16) {
              setShowUnderAgeDisclaimer(true);
              return;
            }
          }
        }
      }

      setDirection("left");
      setStep((prev) => Math.min(prev + 1, 3) as 1 | 2 | 3);
    });
  }

  function getSlideDirection(dir: "left" | "right") {
    if (!isRTL(i18n.language)) return dir; // LTR (English)
    return dir === "left" ? "right" : "left"; // RTL (Arabic)
  }

  useFetcherDataError({
    fetcher: fetcher,
    translationNamespace: "auth",
  });

  useFetcherDataSnackbar({
    fetcher,
    onSuccess: () => {
      if (!isParentChildFlow) {
        navigate("/pricings");
      }
    },
  });

  const isActionInProgress =
    isOTPLoading || fetcher.state == "submitting" || addingChild;
  const isButtonDisabled = isActionInProgress || !isCurrentStepValid;

  return (
    <>
      <AuthWrapper sx={{ justifyContent: "space-between", overflow: "hidden" }}>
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
              onClick={() => {
                if (step == 1) {
                  if (isParentChildFlow) {
                    return navigate(`/${signupPath.main}/${signupPath.parent}`);
                  }
                  return navigate("..");
                }

                setDirection("right");
                setStep((prev) => Math.max(prev - 1, 1) as 1 | 2 | 3);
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
              {isParentChildFlow ? "Register Child Student" : t("auth:title")}
            </Typography>
            <LanguageSwitcher />
          </Box>
          <ProgressBar step={step} />

          <Slide
            key={step}
            direction={getSlideDirection(direction)}
            timeout={350}
            in={true}
            mountOnEnter
            unmountOnExit
          >
            <Box>{steps[step]}</Box>
          </Slide>
        </Box>

        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            label={
              step == 3
                ? isParentChildFlow
                  ? "Create Child Account"
                  : t("auth:button.submit")
                : t("auth:button.next")
            }
            variant="contained"
            sx={{ height: "45px", maxWidth: 390 }}
            fullWidth
            onClick={handleNext}
            disabled={isButtonDisabled}
            isLoading={isActionInProgress}
          />
        </Box>
      </AuthWrapper>

      <VerifyOTP
        isOpen={isOtpDialogOpen}
        email={signupForm.getValues("email")}
        onClose={() => {
          setIsOtpDialogOpen(false);
        }}
        onSuccess={() => {
          signupForm.setValue("isOtpVerified", true);
          setIsOtpDialogOpen(false);

          if (isParentChildFlow) {
            void submitAsParentChildFlow();
            return;
          }

          const formData = new FormData();
          Object.entries(signupForm.getValues()).forEach(([key, value]) => {
            if (value === undefined || value === null) return;

            // ✅ File
            if (value instanceof File) {
              formData.append(key, value);
              return;
            }

            // ✅ Arrays & Objects → JSON
            if (Array.isArray(value) || typeof value === "object") {
              formData.append(key, JSON.stringify(value));
              return;
            }

            formData.append(key, String(value));
          });

          fetcher.submit(formData, {
            method: "POST",
            encType: "multipart/form-data",
            action: ".",
          });

          setDirection("left");
          setStep((prev) => Math.min(prev + 1, 3) as 1 | 2 | 3);
        }}
      />

      <Dialog
        open={showUnderAgeDisclaimer}
        onClose={() => setShowUnderAgeDisclaimer(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Parent Registration Required</DialogTitle>
        <DialogContent>
          <Typography>
            Students under 16 years old must be registered by a parent or legal
            guardian.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            label="Go to Parent Signup"
            variant="contained"
            onClick={() => {
              setShowUnderAgeDisclaimer(false);
              navigate(`/${signupPath.main}/${signupPath.parent}`);
            }}
          />
          <Button
            label="Close"
            variant="outlined"
            onClick={() => setShowUnderAgeDisclaimer(false)}
          />
        </DialogActions>
      </Dialog>
    </>
  );
}
