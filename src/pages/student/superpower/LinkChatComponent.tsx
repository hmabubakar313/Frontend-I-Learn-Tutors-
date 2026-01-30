import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import SimpleLink from "@/assets/icons/superpower/LinkSimple.svg?react";

export function IsLinkComponent({
  linkTitle,
  linkDescription,
}: {
  linkTitle: string;
  linkDescription: string;
}) {
  const { t } = useTranslation();
  return (
    <Box
      minWidth={400}
      sx={{ display: "flex", alignItems: "flex-start", gap: "8px" }}
    >
      <Box
        sx={{
          bgcolor: "#D1D1D1",
          padding: "12px",
          borderRadius: "12px",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          width: "100%",
        }}
      >
        <Typography
          fontSize={16}
          fontWeight={700}
          color="#000000"
          sx={{ lineHeight: "22px", letterSpacing: -0.7 }}
        >
          {/* {linkTitle} */}
          {t(linkTitle)}
        </Typography>
        <Typography
          fontSize={12}
          fontWeight={500}
          color="#000000CC"
          sx={{ lineHeight: "16px", letterSpacing: -0.5 }}
        >
          {t(linkDescription)}
        </Typography>
      </Box>
      <SimpleLink />
    </Box>
  );
}
