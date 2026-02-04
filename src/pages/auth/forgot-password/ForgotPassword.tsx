import { zodResolver } from "@hookform/resolvers/zod";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  Link,
  useActionData,
  useNavigate,
  useNavigation,
  useSubmit,
} from "react-router-dom";
import z from "zod";
import Button from "@/components/new/Button";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import { requiredEmailSchema } from "@/components/new/Form/commonSchema";
import useActionSnacbar, {
  type ActionDataOptions,
} from "@/hooks/useActionSnackbar";
import { useFormSubmitOnEnter } from "@/hooks/useFormSubmitOnEnter";
import { appPath } from "@/routes/appPaths";
import AuthWrapper from "../AuthWrapper";
import VerifyOTP from "../VerifyOTP";

export default function ForgotPassword() {
  const { t, i18n } = useTranslation();

  const { control, handleSubmit, getValues } = useForm({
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
  const submit = useSubmit();
  const actionData = useActionData() as ActionDataOptions;
  const navigation = useNavigation();

  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false);
  const navigate = useNavigate();

  const onSubmit = (data: { email: string }) => {
    submit(data, {
      method: "POST",
      encType: "application/json",
    });
  };

  useActionSnacbar({
    actionData,
    onSuccess: () => {
      setIsOtpDialogOpen(true);
    },
  });

  useFormSubmitOnEnter({
    handleSubmit,
    onSubmit,
    isLoading: navigation.state === "submitting",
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
          onClick={() => navigate(appPath.LOGIN)}
          style={{
            position: "absolute",
            top: 20,
            ...(i18n.language === "ar" ? { right: 20 } : { left: 20 }),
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
          sx={{
            maxWidth: 390,
            width: "100%",
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box flex={1}>
            <Typography
              fontSize={24}
              fontWeight={600}
              mb="20px"
              textAlign="center"
            >
              {t("forgot_password.forgot_password_label")}
            </Typography>
            <ControlledTextField
              label={t("auth.email_field_label")}
              name="email"
              placeholder={t("auth.email_field_placeholder")}
              control={control}
              TextFieldProps={{
                fullWidth: true,
                name: "email",
              }}
            />
          </Box>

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
              isLoading={navigation.state === "submitting"}
              onClick={handleSubmit(onSubmit)}
              fullWidth
              sx={{ maxWidth: 375, height: 45 }}
            />
          </Box>
        </Box>
      </AuthWrapper>
      <VerifyOTP
        isOpen={isOtpDialogOpen}
        email={getValues("email")}
        onClose={() => {
          setIsOtpDialogOpen(false);
        }}
        onSuccess={() => {
          setIsOtpDialogOpen(false);
        }}
      />
    </>
  );
}
