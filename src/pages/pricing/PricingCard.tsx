import { Box, Button, darken, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import Tick from "@/assets/icons/tick.svg?react";
import type { Plans, TPricingCard } from "./PricingConfig";

export interface PricingCardProps extends TPricingCard {
  idx: number;
  activePlan: Plans;
  onSelect: (plan: Plans) => void;
}

const PricingCard = ({
  idx,
  svgIcon: SvgIcon,
  planTitle,
  // planDescription,
  planPricePerMonth,
  // planPoints,
  bgColor,
  textColor,
  activePlan,
  onSelect,
}: PricingCardProps) => {
  const theme = useTheme();
  const { t } = useTranslation(["pricing"]);
  const cardColor = theme.palette.keystage[bgColor];
  const accentColor = theme.palette.keystage[textColor];
  const cardHeight = idx === 1 ? 480 : 408;

  // Translation keys
  const planKey = `plans.${planTitle}`;

  return (
    <Box
      width={362}
      height={cardHeight}
      border={activePlan === planTitle ? 2 : 0}
      borderColor={accentColor}
      bgcolor={cardColor}
      borderRadius={6}
      p={3}
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
    >
      {/* Header */}
      <Box display="flex" alignItems="center" gap={2}>
        <Box width={60} height={60}>
          <SvgIcon width="100%" height="100%" />
        </Box>

        <Box>
          <Typography fontSize={24} fontWeight={700}>
            {t(`${planKey}.title`)}
          </Typography>
          <Typography fontSize={16}>{t(`${planKey}.description`)}</Typography>
        </Box>
      </Box>

      {/* Price */}
      <Typography fontSize={50} fontWeight={700} color={accentColor}>
        {t("pricing:currency")}
        {planPricePerMonth}
        {t("pricing:price_suffix")}
      </Typography>

      {/* Points */}
      <Box>
        {(t(`${planKey}.points`, { returnObjects: true }) as string[]).map(
          (p, i) => (
            <Typography
              key={i}
              mb={1}
              sx={{
                fontSize: 16,
                display: "flex",
                gap: 2,
                alignItems: "center",
              }}
            >
              <Tick color={accentColor} />
              {p}
            </Typography>
          ),
        )}
      </Box>

      {/* Button */}
      <Button
        fullWidth
        variant="contained"
        sx={{
          textTransform: "none",
          height: "48px",
          borderRadius: "999px",
          boxShadow: "none",
          bgcolor: accentColor,
          borderBottom: `1px solid ${darken(accentColor || "", 0.4)}`,
          "&:hover": {
            bgcolor: accentColor,
            boxShadow: "none",
          },
        }}
        onClick={() => onSelect(planTitle)}
      >
        {activePlan === planTitle
          ? t("pricing:button.active")
          : t("pricing:button.choose")}
      </Button>
    </Box>
  );
};

export default PricingCard;
