import { Box, Card, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import {
  type SubjectType,
  scheduleSubjectConfig,
} from "@/components/new/Cards/config";

interface ScheduleCardProps {
  subject: SubjectType;
  time: string;
}

export default function ScheduleCard({ subject, time }: ScheduleCardProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const config = scheduleSubjectConfig[subject];

  if (!config) return null;

  return (
    <Card
      sx={{
        minWidth: { xs: 142, md: 192 },

        height: { xs: 46, md: 59 },

        width: "100%",
        borderRadius: "100px",
        boxShadow: "none",
        p: 2,
        bgcolor: theme.palette.semantic[config.bgColor || "accent2"],
        display: "flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      <Box>
        <config.icon />
      </Box>
      <Box>
        <Typography
          variant="body1"
          fontWeight={500}
          fontSize={{ xs: 10, md: 16 }}
          sx={{ textTransform: "capitalize" }}
        >
          {t(`subject.${subject}`)}
        </Typography>
        <Typography variant="body2" fontSize={{ xs: 10, md: 12 }}>
          {time}
        </Typography>
      </Box>
    </Card>
  );
}
