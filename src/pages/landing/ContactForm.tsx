import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Slide,
} from "@mui/material";
import type { TransitionProps } from "@mui/material/transitions";
import { forwardRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import z from "zod";
import ILearnApi from "@/api/ILearnApi";
import Button from "@/components/new/Button";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import {
  requiredEmailSchema,
  requiredUsernameSchema,
} from "@/components/new/Form/commonSchema";
import useSnackbar from "@/hooks/useSnackbar";
import Typography from "./Typography";

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const Transition = forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<unknown, string>;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const contactFormSchema = z.object({
  username: requiredUsernameSchema,
  email: requiredEmailSchema,
  message: z
    .string()
    .min(1, { message: "landing:contact-form.message.required" })
    .min(10, { message: "landing:contact-form.message.too-short" }),
});

export default function ContactForm({ isOpen, onClose }: ContactFormProps) {
  const { t } = useTranslation("landing");
  const { showSnackbar } = useSnackbar();
  const { control, handleSubmit, reset } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      username: "",
      email: "",
      message: "",
    },
  });

  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: z.infer<typeof contactFormSchema>) => {
    try {
      setIsLoading(true);

      await ILearnApi.post("emails/contact-support", {
        name: data.username,
        email: data.email,
        message: data.message,
      });

      reset();
      onClose();
      showSnackbar({
        message: t("landing:contact-form.success"),
        AlertProps: {
          severity: "success",
        },
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      showSnackbar({
        message: t("landing:contact-form.error"),
        AlertProps: {
          severity: "error",
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      slots={{
        transition: Transition,
      }}
      maxWidth="sm"
      keepMounted
      fullWidth
      component="form"
    >
      <DialogTitle>
        <Typography fontWeight={700} fontSize={24}>
          {t("landing:contact-form.title")}
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box>
          <Typography light>{t("landing:contact-form.description")}</Typography>
          <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: "20px" }}>
            <Grid container spacing={1}>
              <Grid size={{ xs: 12, md: 6 }}>
                <ControlledTextField
                  control={control}
                  name="username"
                  label={t("landing:contact-form.full-name.label")}
                  placeholder={t("landing:contact-form.full-name.placeholder")}
                  TextFieldProps={{
                    fullWidth: true,
                    name: "username",
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <ControlledTextField
                  control={control}
                  name="email"
                  label={t("landing:contact-form.email.label")}
                  placeholder={t("landing:contact-form.email.placeholder")}
                  TextFieldProps={{
                    fullWidth: true,
                    name: "email",
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <ControlledTextField
                  control={control}
                  name="message"
                  label={t("landing:contact-form.message.label")}
                  placeholder={t("landing:contact-form.message.placeholder")}
                  TextFieldProps={{
                    fullWidth: true,
                    name: "message",
                    multiline: true,
                    minRows: 4,
                    maxRows: 6,
                  }}
                />
              </Grid>
            </Grid>
          </form>
        </Box>
      </DialogContent>
      <DialogActions sx={{ gap: "10px" }}>
        <Button
          onClick={onClose}
          variant="outlined"
          label={t("landing:contact-form.button.cancel")}
          sx={{ height: 48 }}
          disabled={isLoading}
        />
        <Button
          onClick={handleSubmit(onSubmit)}
          variant="contained"
          color="primary"
          label={t("landing:contact-form.button.send")}
          sx={{ height: 48 }}
          isLoading={isLoading}
        />
      </DialogActions>
    </Dialog>
  );
}
