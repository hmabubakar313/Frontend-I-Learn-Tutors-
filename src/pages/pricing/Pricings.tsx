import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import {
  Box,
  Button,
  darken,
  Grid,
  IconButton,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";
import AuthWrapper from "./AuthWrapper";
import PricingCard from "./PricingCard";
import { Plans, pricingConfig } from "./PricingConfig";
import ProgressBar from "./ProgressBar";

const Pricings = () => {
  const theme = useTheme();
  const { t, i18n } = useTranslation(["pricing"]);
  const navigate = useNavigate();

  const [activePlan, setActivePlan] = useState<Plans>(Plans.FREE);

  return (
    <AuthWrapper
      sx={{
        maxWidth: "1186px !important",
        overflow: "hidden",
      }}
    >
      <Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            // bgcolor: "red"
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
            onClick={() =>
              navigate("/login", {
                replace: true,
              })
            }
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

          <Box
            sx={{
              alignItems: "center",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography fontWeight={600} variant="h5" fontSize={24}>
              {t("pricing:title")}
            </Typography>
            <Typography fontSize={14} fontWeight={600}>
              {t("pricing:subtitle")}
            </Typography>
          </Box>
          <LanguageSwitcher />
        </Box>
        <ProgressBar step={1} />
      </Box>

      <Grid container py={4}>
        <Grid textAlign={"center"} size={{ xs: 12, md: 12 }}>
          <Typography variant="h6" mb={1}>
            {t("pricing:trial_status", { current: 1, total: 3 })}
          </Typography>
          <Typography fontWeight={500} mb={2}>
            {t("pricing:trial_description")}
          </Typography>
        </Grid>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            height: 480,
          }}
        >
          {pricingConfig?.map((p, idx) => (
            <Box
              key={p.planTitle}
              sx={{
                width: { xs: "100%", md: "32%" },
              }}
            >
              <PricingCard
                idx={idx}
                activePlan={activePlan}
                onSelect={setActivePlan}
                {...p}
              />
            </Box>
          ))}
        </Box>
      </Grid>
      <Button
        variant="contained"
        sx={{
          mx: "auto",
          width: 375,
          textTransform: "none",
          height: "48px",
          borderRadius: "999px",
          boxShadow: "none",
          bgcolor: theme.palette.keystage,
          borderBottom: `1px solid ${darken(theme.palette.keystage.stage1_text, 0.4)}`,
          "&:hover": {
            bgcolor: theme.palette.keystage,
            boxShadow: "none",
          },
        }}
        onClick={() =>
          navigate("/login", {
            replace: true,
          })
        }
      >
        {t("pricing:button.get_started")}
      </Button>
    </AuthWrapper>
  );
};

export default Pricings;
