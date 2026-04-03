import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import {
  Alert,
  Box,
  Container,
  Dialog,
  DialogContent,
  FormHelperText,
  IconButton,
  styled,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Trans, useTranslation } from "react-i18next";
import OtpInput from "react-otp-input";
import z from "zod";
import ILearnApi from "@/api/ILearnApi";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import Button from "@/components/new/Button";
import type { OTPDTO } from "@/types/user";

const RESEND_SECONDS = 30;
const OTP_LENGTH = 6;

const OTPInput = styled("input")(({ theme }) => ({
  width: "50px !important",
  height: 50,
  [theme.breakpoints.down("sm")]: {
    width: "34px !important",
    height: 34,
  },

  borderRadius: 60,
  border: `1px solid #E7E7E7`,
  backgroundColor: "transparent",
  fontSize: 14,
  fontWeight: 600,
  outline: "none",

  "&:hover": {
    borderColor: theme.palette.primary.main,
  },

  "&:focus": {
    borderColor: theme.palette.primary.main,
  },
}));

export default function VerifyOTP({
  isOpen = false,
  email,
  onClose,
  onSuccess,
}: {
  isOpen: boolean;
  email: string;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { t, i18n } = useTranslation();

  const { watch, control, setValue } = useForm({
    resolver: zodResolver(
      z.object({
        otp: z.string().length(OTP_LENGTH, "Invalid OTP"),
      }),
    ),
  });

  const watchedOtp = watch("otp", "");

  // Countdown state
  const [secondsLeft, setSecondsLeft] = useState<number>(RESEND_SECONDS);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Interval ref so we can reliably clear it
  const intervalRef = useRef<number | null>(null);

  const isResendDisabled = secondsLeft > 0;

  const formattedTime = useMemo(() => {
    const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const ss = String(secondsLeft % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }, [secondsLeft]);

  const startTimer = () => {
    // Reset to 30 immediately
    setSecondsLeft(RESEND_SECONDS);

    // Clear any previous interval
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // Start new interval
    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          // Stop at 0 and clear interval
          if (intervalRef.current) {
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    if (isOpen) {
      startTimer();

      // Trigger OTP delivery whenever dialog opens.
      void ILearnApi.post("auth/resend-otp", {
        user_email: email,
      }).catch(() => {
        setErrorMessage(t("verify_otp.invalid_otp_message"));
      });

      return;
    }

    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setSecondsLeft(RESEND_SECONDS);
  }, [isOpen, email, t]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  async function verifyOTP() {
    if (!watchedOtp || watchedOtp.length < 6 || !email) return;

    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response: OTPDTO = await ILearnApi.post("auth/verify-otp", {
        user_email: email,
        otp: watchedOtp,
      });

      if (!response.success) {
        throw new Error("Invalid OTP");
      }

      onSuccess();
    } catch {
      setErrorMessage(t("verify_otp.invalid_otp_message"));
      setIsLoading(false);
      return;
    } finally {
      setIsLoading(false);
    }
  }

  async function resendOTP() {
    if (isResendDisabled) return;

    setValue("otp", "");

    try {
      const response: OTPDTO = await ILearnApi.post("auth/resend-otp", {
        user_email: email,
      });

      if (!response.success) {
        throw new Error("Failed to resend OTP");
      }
    } catch {
      setErrorMessage(t("verify_otp.invalid_otp_message"));
      setIsLoading(false);
      return;
    } finally {
      setIsLoading(false);
      startTimer();
    }
  }

  function handleClose() {
    setErrorMessage(null);
    setValue("otp", "");
    onClose();
  }

  if (!email) return null;

  return (
    <Dialog
      open={isOpen}
      sx={{
        "& .MuiBackdrop-root": {
          bgcolor: "#F5F5F5",
        },
      }}
      PaperComponent={Container}
      slotProps={{
        paper: {
          sx: {
            bgcolor: "#fff",
            boxShadow: "none",
            minHeight: 500,
            width: "100%",
            maxWidth: "810px !important",
            borderRadius: "20px",
            minWidth: 320,
          },
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          my: "20px",
        }}
      >
        <IconButton
          sx={(theme) => ({
            width: 40,
            height: 40,
            bgcolor: theme.palette.button.secondary,
            "&:hover": {
              bgcolor: theme.palette.button.secondary,
              opacity: 0.9,
            },
          })}
          onClick={handleClose}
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
          {t("verify_otp.label")}
        </Typography>
        <LanguageSwitcher />
      </Box>
      <DialogContent sx={{ width: "100%", textAlign: "center" }}>
        <Controller
          name="otp"
          control={control}
          render={({ field }) => {
            return (
              <OtpInput
                {...field}
                numInputs={OTP_LENGTH}
                containerStyle={{
                  justifyContent: "center",
                }}
                inputType="tel"
                renderSeparator={<span style={{ margin: "0 8px" }} />}
                shouldAutoFocus
                renderInput={(props) => (
                  <OTPInput
                    sx={{
                      backgroundColor: props.value ? "#F6FFF7" : "transparent",
                      transition: "background-color 0.3s ease",
                    }}
                    {...props}
                  />
                )}
              />
            );
          }}
        />

        {errorMessage && (
          <FormHelperText
            error
            sx={{ textAlign: "center", fontWeight: 500, fontSize: 16, mt: 2 }}
          >
            {errorMessage}
          </FormHelperText>
        )}

        <Alert sx={{ justifySelf: "center", my: 3 }} severity="info">
          OTP has been sent to <strong>{email}</strong>. Please enter the
          6-digit code to continue.
        </Alert>

        <Button
          label={
            !isLoading && errorMessage
              ? t("verify_otp.button.try_again")
              : !isLoading && t("verify_otp.button.submit")
          }
          variant="contained"
          sx={{ height: "45px", maxWidth: 390 }}
          fullWidth
          onClick={verifyOTP}
          disabled={!watchedOtp || watchedOtp.length < 6}
          loading={isLoading}
        />
        <Typography variant="body2" fontWeight={500} color="#6C717A" mt={1}>
          {isResendDisabled ? (
            <Trans
              i18nKey="verify_otp.resend_in"
              values={{ time: formattedTime }}
              components={[
                <span key="resend-in-span" style={{ fontWeight: 700 }} />,
              ]}
            />
          ) : (
            <Trans
              i18nKey="verify_otp.resend_code"
              components={[
                <button
                  key="resend-otp-button"
                  type="button"
                  onClick={resendOTP}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#287C74",
                    textDecoration: "underline",
                    cursor: "pointer",
                    padding: 0,
                    font: "inherit",
                    fontWeight: "700",
                  }}
                />,
              ]}
            />
          )}
        </Typography>
      </DialogContent>
    </Dialog>
  );
}
