import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  Navigate,
  useActionData,
  useNavigate,
  useNavigation,
  useSearchParams,
  useSubmit,
} from "react-router-dom";
import z from "zod";
import Button from "@/components/new/Button";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import useActionSnacbar, {
  type ActionDataOptions,
} from "@/hooks/useActionSnackbar";
import { useFormSubmitOnEnter } from "@/hooks/useFormSubmitOnEnter";
import AuthWrapper from "../AuthWrapper";
import { passwordSchema } from "../password.schema";

const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirm_password: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirm_password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "form.passwords_do_not_match",
        path: ["confirm_password"],
      });
    }
  });

export default function ResetPassword() {
  const { t } = useTranslation();
  const submit = useSubmit();
  const actionData = useActionData() as ActionDataOptions;
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirm_password: "",
    },
    mode: "onChange",
  });

  const email = searchParams.get("email");
  const token = searchParams.get("token");

  const isEmailValid = z.email().safeParse(email);

  const onSubmit = (data: { password: string; confirm_password: string }) => {
    submit(data, {
      method: "POST",
      encType: "application/json",
    });
  };

  useActionSnacbar({
    actionData,
    onSuccess: () => {
      navigate("/login", {
        replace: true,
      });
    },
  });

  useFormSubmitOnEnter({
    handleSubmit,
    onSubmit,
    isLoading: navigation.state === "submitting",
  });

  if (!token || !email || !isEmailValid.success) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AuthWrapper>
      <Box
        sx={{
          maxWidth: 390,
          width: "100%",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          mx: "auto",
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Typography
            fontSize={24}
            fontWeight={600}
            mb="20px"
            textAlign="center"
          >
            {t("page_titles.set_password")}
          </Typography>

          <ControlledTextField
            label={t("common.form_label.new_password")}
            name="password"
            placeholder="******"
            control={control}
            TextFieldProps={{
              fullWidth: true,
              name: "new_password",
              type: "password",
            }}
          />
          <ControlledTextField
            label={t("common.form_label.confirm_password")}
            name="confirm_password"
            placeholder="******"
            control={control}
            TextFieldProps={{
              fullWidth: true,
              name: "confirm_password",
              type: "password",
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
            label={t("common.button.save_changes")}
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
  );
}
