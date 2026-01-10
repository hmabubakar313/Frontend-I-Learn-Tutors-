import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/app-layout/LanguageSwitcher";

interface NewAccountSetupProps {
  onBack: () => void;
}

export default function NewAccountSetup({ onBack }: NewAccountSetupProps) {
  const theme = useTheme();
  const { t, i18n } = useTranslation();

  function handleClose() {
    onBack();
  }

  return (
    <>
      <Box
        flex={1}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "30px",
        }}
      >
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
              {t("parent-signup:signup.title")}
            </Typography>
            <LanguageSwitcher />
          </Box>
          {/* {step != 0 && <ProgressBar step={step} />} */}
        </Box>

        <Typography variant="h6">In development</Typography>

        {/* <Slide
          key={step}
          direction={getSlideDirection(direction)}
          timeout={350}
          in={true}
          mountOnEnter
          unmountOnExit
          style={{ display: "flex" }}
        >
          <Box
            sx={{
              ...(shake && {
                animation: "shake 0.3s",
              }),
              ...shakeAnimation,
              flex: 1,
            }}
          >
            {steps[step]}
          </Box>
        </Slide> */}
      </Box>
      {/* {step != 0 && step != 2 && (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            label={t(
              `parent-signup:button.${
                step == 4
                  ? "view_dashboard"
                  : step > 2
                  ? "continue_to_verification"
                  : "next"
              }`
            )}
            variant="contained"
            sx={{ height: "45px", maxWidth: 390 }}
            fullWidth
            onClick={handleNext}
            disabled={!isCurrentStepValid}
          />
        </Box>
      )} */}
    </>
  );
}
