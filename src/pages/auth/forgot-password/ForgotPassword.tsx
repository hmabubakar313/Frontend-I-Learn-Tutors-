import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, Grid, Typography } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import z from "zod";
import Button from "@/components/new/Button";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import { requiredEmailSchema } from "@/components/new/Form/commonSchema";
import AuthWrapper from "../AuthWrapper";
import VerifyOTP from "../VerifyOTP";

const ForgotPassword = () => {
  const { t, i18n } = useTranslation();
  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false);
  const navigate = useNavigate();
  const forgotPasswordForm = useForm({
    resolver: zodResolver(
      z.object({
        email: requiredEmailSchema,
      }),
    ),
    defaultValues: {
      email: "",
    },
    mode: "onChange",
  });
  return (
    <>
      <AuthWrapper
        sx={{
          alignItems: "center",
          overflow: "hidden",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        <Link
          to={""}
          onClick={() => navigate(-1)}
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            backgroundColor: "#FF9F01",
            width: "40px",
            height: "40px",
            padding: "8px",
            borderRadius: "70px",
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
        </Link>
        <Box
          maxWidth={390}
          flex={1}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Grid
            container
            spacing={1.25}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography fontSize={24} fontWeight={600} mb={2.5}>
              {t("forgot_password.forgot_password_label")}
            </Typography>
            <Grid size={12}>
              <ControlledTextField
                label={t("auth.email_field_label")}
                name="email"
                placeholder={t("auth.email_field_placeholder")}
                control={forgotPasswordForm.control}
                TextFieldProps={{
                  fullWidth: true,
                  name: "email",
                }}
              />
            </Grid>
          </Grid>
          <Box
            px={1}
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 1.25,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Button
              label={t("forgot_password.send_btn_label")}
              variant="contained"
              type="button"
              onClick={() => setIsOtpDialogOpen(true)}
              fullWidth
            />
          </Box>
        </Box>
      </AuthWrapper>
      <VerifyOTP
        isOpen={isOtpDialogOpen}
        phoneNumber={forgotPasswordForm.getValues("email")}
        onClose={() => {
          setIsOtpDialogOpen(false);
        }}
        onSuccess={() => {
          // forgotPasswordForm.setValue("isOtpVerified", true);
          setIsOtpDialogOpen(false);
          // setDirection("left");
          // setStep((prev) => Math.min(prev + 1, 3) as 1 | 2 | 3);
        }}
      />
    </>
  );
};

export default ForgotPassword;
