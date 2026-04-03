import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Typography, useTheme } from "@mui/material";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  Link,
  Outlet,
  useActionData,
  useMatch,
  useNavigate,
  useNavigation,
  useSubmit,
} from "react-router-dom";
import z from "zod";
import Button from "@/components/new/Button";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import { requiredEmailSchema } from "@/components/new/Form/commonSchema";
import { type UserProfileDTO, useAuth } from "@/contexts/AuthContext";
import useActionSnacbar from "@/hooks/useActionSnackbar";
import { useFormSubmitOnEnter } from "@/hooks/useFormSubmitOnEnter";
import { appPath } from "@/routes/appPaths";
import AuthWrapper from "../AuthWrapper";
import { passwordSchema } from "../password.schema";
import type { ActionReturn } from "./action";

export default function Login() {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(
      z.object({
        email: requiredEmailSchema,
        password: passwordSchema,
      }),
    ),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const { t } = useTranslation();
  const submit = useSubmit();
  const theme = useTheme();
  const actionData = useActionData() as ActionReturn;
  const navigation = useNavigation();
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const onSubmit = (data: { email: string }) => {
    submit(data, {
      method: "POST",
      encType: "application/json",
    });
  };

  useActionSnacbar({
    actionData,
    onSuccess: () => {
      if (actionData?.user?.user_type == "student") {
        if (actionData.user.verification_status == "pending_verification") {
          navigate(appPath.PENDING_VERIFICATION, {
            state: {
              type: "student-register-success",
              user: {
                username: actionData.user.name,
              },
            },
            replace: true,
          });
          return;
        }
        signIn(
          actionData.access_token,
          actionData.user as UserProfileDTO,
          actionData.token_type,
        );
        navigate("/dashboard", { replace: true });
      } else if (
        actionData?.user?.user_type == "tutor" &&
        "status" in actionData.user &&
        actionData.user.status == "pending_verification"
      ) {
        navigate(appPath.PENDING_VERIFICATION, {
          state: {
            type: "tutor-register-success",
            user: {
              username: actionData.user.name,
            },
          },
          replace: true,
        });
      } else if (actionData?.user?.user_type == "admin") {
        signIn(
          actionData.access_token,
          actionData.user as UserProfileDTO,
          actionData.token_type,
        );
        navigate("/dashboard", { replace: true });
      } else if (actionData?.user?.user_type == "parent") {
        signIn(
          actionData.access_token,
          actionData.user as UserProfileDTO,
          actionData.token_type,
        );
        navigate(appPath.PARENT.DASHBOARD, { replace: true });
      }
    },
    showNotificationOnSuccess: false,
  });

  useFormSubmitOnEnter({
    handleSubmit,
    onSubmit,
    isLoading: navigation.state === "submitting",
  });

  const verificationPendingPath = useMatch({
    path: `${appPath.LOGIN}/${appPath.PENDING_VERIFICATION}`,
  });

  return (
    <AuthWrapper
      sx={{
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {verificationPendingPath ? (
        <Outlet />
      ) : (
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
              {t("sign_in.sign_in_label")}
            </Typography>

            <ControlledTextField
              label={t("auth.email_field_label")}
              name="email"
              placeholder={t("auth.email_field_placeholder")}
              control={control}
              TextFieldProps={{
                fullWidth: true,
                name: "email",
                autoComplete: "off",
              }}
            />
            <ControlledTextField
              label={t("auth.password_field_label")}
              name="password"
              placeholder={t("auth.password_field_placeholder")}
              control={control}
              TextFieldProps={{
                fullWidth: true,
                name: "password",
                type: "password",
                autoComplete: "off",
              }}
            />
            <Typography
              mt={1.25}
              fontWeight={700}
              fontSize={12}
              color="primary"
              sx={{
                textDecoration: "underline",
                cursor: "pointer",
                textAlign: "right",
              }}
            >
              <Link to={appPath.FORGOT_PASSWORD}>
                {t("sign_in.forgot_password_label")}
              </Link>
            </Typography>
          </Box>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Button
              label={t("sign_in.sign_in_btn_label")}
              variant="contained"
              fullWidth
              onClick={handleSubmit(onSubmit)}
              sx={{ maxWidth: 375, height: 45 }}
              isLoading={navigation.state === "submitting"}
            />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <Typography sx={{ fontWeight: 700, fontSize: "12px" }}>
                {t("sign_in.no_account_label")}
              </Typography>
              <Link
                to="/register"
                style={{
                  color: theme.palette.primary.main,
                  fontWeight: 700,
                  fontSize: "12px",
                }}
              >
                {t("sign_in.sign_up_label")}
              </Link>
            </Box>
          </Box>
        </Box>
      )}
    </AuthWrapper>
  );
}
