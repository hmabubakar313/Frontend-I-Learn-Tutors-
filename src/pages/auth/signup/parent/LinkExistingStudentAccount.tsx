import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Box, styled, Typography } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Trans, useTranslation } from "react-i18next";
import z from "zod";
import Button from "@/components/new/Button";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import { requiredEmailSchema } from "@/components/new/Form/commonSchema";

const StyledStatusChip = styled(Box)<{
  status: "pending" | "approved";
}>(({ status, theme }) => ({
  height: "40px",
  borderRadius: "20px",
  padding: "10px",
  fontSize: 14,
  fontWeight: 500,
  textTransform: "none",
  minWidth: 175,
  color:
    status === "pending"
      ? theme.palette.button.secondary
      : status === "approved"
        ? theme.palette.primary.main
        : "#F8201D",
  backgroundColor:
    status === "pending"
      ? theme.palette.semantic.accent2
      : status === "approved"
        ? theme.palette.semantic.accent1
        : "rgba(248, 32, 29, 0.1)",
}));

export default function LinkExistingStudentAccount() {
  const { t } = useTranslation();

  const { control, handleSubmit, reset } = useForm({
    resolver: zodResolver(
      z.object({
        email: requiredEmailSchema,
      }),
    ),
  });
  const [successEmail, setSuccessEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function onSubmit(data: { email: string }) {
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setSuccessEmail(data.email);
      reset({ email: "" });
    }, 2000);
  }

  return (
    <Box>
      <Typography
        sx={{
          fontSize: 16,
          fontWeight: 600,
          color: "#FF9F01",
          textAlign: "center",
        }}
      >
        {t("parent-signup:link_existing_student_account.title")}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          fontWeight: 500,
          color: "#6C717A",
          textAlign: "center",
        }}
      >
        {t("parent-signup:link_existing_student_account.description")}
      </Typography>

      {successEmail && (
        <Alert
          icon={false}
          severity="success"
          sx={{ mt: 2, borderRadius: "20px", p: "20px", bgcolor: "#D3F9D8" }}
        >
          <Typography
            fontWeight={600}
            fontSize={16}
            sx={(theme) => ({ color: theme.palette.primary.main })}
          >
            ✓ {t("parent-signup:link.email.sent.message")}
          </Typography>
          <Typography fontWeight={400} fontSize={14} color="#000000" mt={1}>
            <Trans
              i18nKey="parent-signup:link.email.sent.description"
              values={{ email: successEmail }}
            />
          </Typography>
        </Alert>
      )}

      <Box mt={2}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ display: "flex", gap: 1, alignItems: "end", mb: 2 }}>
            <Box sx={{ flex: 1 }}>
              <ControlledTextField
                control={control}
                name="email"
                label={t("parent-signup:form.child_email.label")}
                placeholder={t("parent-signup:form.child_email.placeholder")}
                TextFieldProps={{
                  name: "email",
                  fullWidth: true,
                  BoxSx: { mb: 0 },
                  showErrorMessage: false,
                }}
              />
            </Box>

            <Button
              variant="contained"
              label={!isLoading && t("parent-signup:button.send")}
              sx={{ height: 50, width: 136 }}
              type="submit"
              loading={isLoading}
            />
          </Box>
        </form>

        <InvitationCards status="approved" />
        <InvitationCards status="pending" />
      </Box>
    </Box>
  );
}

export function InvitationCards({
  status,
}: {
  status: "pending" | "approved";
}) {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        height: "90px",
        border: "1px solid #E7E7E7",
        borderRadius: "20px",
        p: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 2,
        mb: "10px",
      }}
    >
      <Box>
        <Typography fontSize={16} fontWeight={600} color="#131313">
          sarah.johnson@email.com
        </Typography>
        <Typography fontSize={14} fontWeight={500} color="#6C717A" mt={0.5}>
          {t(
            `parent-signup:${
              status === "pending"
                ? "student_account_request_sent.label"
                : "student_account_linked_on.label"
            }`,
            {
              date:
                status === "pending"
                  ? "Dec 28, 2025, 09:15 AM"
                  : "Dec 29, 2025, 11:11 AM",
            },
          )}
        </Typography>
      </Box>
      <StyledStatusChip status={status}>
        {t(
          `parent-signup:link.${
            status === "pending"
              ? "pending_approval"
              : status === "approved"
                ? "successfully"
                : "rejected"
          }.message`,
        )}
      </StyledStatusChip>
    </Box>
  );
}
