import { Alert, Box, Typography, useTheme } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Navigate, useNavigate } from "react-router-dom";
import DoubleTickIcon from "@/assets/icons/double-tick.svg?react";
import LinkIcon from "@/assets/icons/link.svg?react";
import MailIcon from "@/assets/icons/mail.svg?react";
import Button from "@/components/new/Button";
import { StyledVerificationStatusChip } from "@/styled/global";

type SuccessState = {
  username: string;
  email: string;
};

const STORAGE_KEY = "tutorSignupSuccess";

export default function RegistrationSuccess() {
  const theme = useTheme();
  const navigate = useNavigate();

  const { t } = useTranslation(["tutor-signup"]);
  // ✅ Read once (safe)
  const initialState = useMemo<SuccessState | null>(() => {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    try {
      return JSON.parse(raw) as SuccessState;
    } catch {
      return null;
    }
  }, []);
  const [state] = useState(initialState);

  console.log("initialState", initialState);

  // ✅ Clear immediately after mount (handles refresh)
  useEffect(() => {
    if (initialState) {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  }, [initialState]);

  // 🚫 Block refresh / direct access
  if (!state || !state.email || !state.username) {
    return <Navigate to="/register" replace />;
  }

  const { username, email } = state;

  return (
    <Box>
      <Box
        sx={{
          width: 60,
          height: 60,
          borderRadius: 70,
          bgcolor: theme.palette.primary.main,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mx: "auto",
          "& svg > path": {
            stroke: "#FFFFFF",
          },
        }}
      >
        <DoubleTickIcon width={45} height={45} path="red" />
      </Box>
      <Typography
        variant="h6"
        mt={2}
        fontWeight={600}
        fontSize={16}
        sx={{ color: "#111111" }}
        textAlign="center"
      >
        {t("tutor-signup:success.title")}
      </Typography>
      <Typography
        variant="body2"
        fontWeight={500}
        sx={{ color: "#6C717A" }}
        textAlign="center"
      >
        {t("tutor-signup:success.message", {
          username,
        })}
      </Typography>

      <StyledVerificationStatusChip
        status="pending"
        variant="body2"
        sx={{ fontSize: 12, justifySelf: "center", mt: "20px" }}
      >
        {t("tutor-signup:success.pending_status")}
      </StyledVerificationStatusChip>
      <Typography
        variant="body2"
        fontWeight={500}
        sx={{ color: "#6C717A" }}
        textAlign="center"
      >
        {t("tutor-signup:success.subtitle")}
      </Typography>

      <Alert
        icon={false}
        severity="success"
        sx={{
          bgcolor: theme.palette.semantic.accent1,
          borderRadius: "20px",
          mt: "20px",
        }}
      >
        <Typography
          variant="body2"
          sx={{ color: "#6C717A" }}
          fontSize={16}
          fontWeight={600}
        >
          ✓ {t("tutor-signup:success.confirmation_sent.title")}
        </Typography>
        <Typography
          variant="body2"
          fontSize={14}
          fontWeight={400}
          sx={{ color: "#000000", mt: "10px" }}
        >
          <Trans
            i18nKey="tutor-signup:success.confirmation_email_note"
            values={{ email }}
          />
        </Typography>
      </Alert>

      <Typography my="20px" fontWeight={600} variant="h5" fontSize={20}>
        {t("tutor-signup:success.what_happens_next.title")}
      </Typography>

      <Box
        component="ul"
        sx={{
          p: "20px",
          borderRadius: "20px",
          border: "1px solid #E7E7E7",
        }}
      >
        {["point_1", "point_2", "point_3"].map((point, index) => {
          return (
            <Box
              key={point}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                mb: "10px",
              }}
            >
              <Box
                sx={{
                  width: 18,
                  height: 18,
                  bgcolor:
                    index % 2 == 0
                      ? theme.palette.semantic.accent4
                      : theme.palette.semantic.accent1,
                  borderRadius: "50%",
                  fontSize: 12,
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: index % 2 == 0 ? "#3685C7" : "#287C74",
                }}
              >
                {index + 1}
              </Box>
              <Typography
                component="li"
                variant="body2"
                fontSize={12}
                fontWeight={500}
                sx={{ color: "#6C717A" }}
              >
                {t(`tutor-signup:success.what_happens_next.${point}`)}
              </Typography>
            </Box>
          );
        })}
      </Box>

      <Typography my="20px" fontWeight={600} variant="h5" fontSize={20}>
        {t("tutor-signup:success.while_waiting.title")}
      </Typography>

      <Box
        component="ul"
        sx={{
          p: "20px",
          borderRadius: "20px",
          border: "1px solid #E7E7E7",
        }}
      >
        {["point_1", "point_2", "point_3"].map((point) => {
          return (
            <Box
              key={point}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                mb: "10px",
              }}
            >
              <Box
                sx={{
                  width: 18,
                  height: 18,
                  bgcolor: theme.palette.semantic.accent1,
                  borderRadius: "50%",
                  fontSize: 12,
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: theme.palette.primary.main,
                }}
              >
                ✓
              </Box>
              <Typography
                component="li"
                variant="body2"
                fontSize={12}
                fontWeight={500}
                sx={{ color: "#6C717A" }}
              >
                {t(`tutor-signup:success.while_waiting.${point}`)}
              </Typography>
            </Box>
          );
        })}
      </Box>

      <Box
        sx={{ display: "flex", alignItems: "center", gap: "10px", mt: "10px" }}
      >
        <Box sx={{ display: "flex", gap: "4px", alignItems: "center" }}>
          <LinkIcon width={14} height={14} />
          <Typography
            fontWeight={500}
            variant="body2"
            sx={{ color: theme.palette.primary.main }}
          >
            {t("tutor-signup:success.visit_help_center")}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: "4px", alignItems: "center" }}>
          <MailIcon width={14} height={14} />
          <Typography
            fontWeight={500}
            variant="body2"
            sx={{ color: theme.palette.primary.main }}
          >
            support@ilearntutors.com
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "9px",
          mt: "20px",
        }}
      >
        <Button
          label={t("tutor-signup:success.button.about_i_learn_tutors")}
          variant="contained"
          sx={{
            height: "45px",
            width: 260,
            bgcolor: theme.palette.button.secondary,
            "&:hover": {
              bgcolor: theme.palette.button.secondary,
            },
          }}
        />
        <Button
          label={t("tutor-signup:success.button.go_to_dashboard")}
          variant="contained"
          sx={{ height: "45px", width: 260 }}
          onClick={() =>
            navigate("..", {
              replace: true,
            })
          }
        />
      </Box>
    </Box>
  );
}
