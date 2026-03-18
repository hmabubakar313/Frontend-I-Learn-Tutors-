import { Box, Typography } from "@mui/material";
import { Trans, useTranslation } from "react-i18next";

const Confirm = () => {
  const { t } = useTranslation(["landing"]);
  return (
    <Box
      sx={{
        p: 1.5,
        borderRadius: "4px",
        bgcolor: "#EFF6FF",
      }}
    >
      <Typography fontSize={12} fontWeight={700} color="#1E40AF">
        {t("landing:footer.work-with-us.confirm.title")}
        <Typography
          component="span"
          fontSize={12}
          fontWeight={400}
          sx={{ lineHeight: "16px" }}
        >
          <Trans
            i18nKey="landing:footer.work-with-us.confirm.description"
            components={{
              highlight: <span style={{ fontWeight: 700, color: "#DC2626" }} />,
            }}
          />
        </Typography>
      </Typography>
    </Box>
  );
};

export default Confirm;
