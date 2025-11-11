import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import NoteOutlinedIcon from "@mui/icons-material/NoteOutlined";
import { Box, type SxProps, Typography, useTheme } from "@mui/material";
import type React from "react";
import type { PropsWithChildren, ReactNode } from "react";

type ActivityType = "assignment" | "graded" | "worksheet";

interface TypeMeta {
  bgColor: string;
  borderColor: string;
  icon: ReactNode;
}

const TYPE_META: Record<ActivityType, TypeMeta> = {
  assignment: {
    bgColor: "#FEEFE1",
    borderColor: "#FF9F01",
    icon: <AssignmentOutlinedIcon fontSize="large" />,
  },
  graded: {
    bgColor: "#E4F3FF",
    borderColor: "#379FFE",
    icon: <EmojiEventsOutlinedIcon fontSize="large" />,
  },
  worksheet: {
    bgColor: "#F7E5FF",
    borderColor: "#A168BE",
    icon: <NoteOutlinedIcon fontSize="large" />,
  },
};

interface ActivityCardProps extends PropsWithChildren {
  type?: ActivityType;
  title: ReactNode;
  subTitle: ReactNode;
  bgColor?: string;
  borderColor?: string;
  IconComponent: ReactNode;
  sx?: SxProps;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  type = "assignment",
  bgColor,
  borderColor,
  children,
  title,
  subTitle,
  sx = {},
  IconComponent,
  ...props
}) => {
  const theme = useTheme();
  const meta = TYPE_META[type];

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        borderRadius: "30px",
        height: 95,
        background: bgColor || meta.bgColor || theme.palette.background.paper,
        borderLeft: `6px solid ${borderColor || meta.borderColor || theme.palette.primary.main}`,
        p: 2.5,
        mb: 2,
        minWidth: 320,
        boxShadow: "0 1px 6px rgba(120, 120, 120, 0.07)",
        "& svg path": {
          stroke: borderColor || meta.borderColor,
        },
        ...sx,
      }}
      {...props}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        {IconComponent}

        <Box>
          <Typography fontWeight={500}>{title}</Typography>
          <Typography fontWeight={500} sx={{ color: "#767676" }}>
            {subTitle}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
