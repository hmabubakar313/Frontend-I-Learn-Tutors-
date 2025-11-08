import { Box, useTheme } from "@mui/material";
import MUICircularProgress, {
  type CircularProgressProps,
  circularProgressClasses,
} from "@mui/material/CircularProgress";
import { type ProgressType, progressConfig } from "./config";

interface MUICircularProgressProps extends CircularProgressProps {
  type: ProgressType;
  colorOverride?: string;
  iconOverride?: React.ReactNode;
}

export default function CircularProgress({
  type,
  colorOverride,
  iconOverride,
  size = 80,
  thickness = 4,
  value = 20,
  ...props
}: MUICircularProgressProps) {
  const theme = useTheme();

  const config = progressConfig[type];

  const IconComponent = config.icon;
  const resolvedColor =
    colorOverride ||
    theme.palette.progress[
      config.colorKey as keyof typeof theme.palette.progress
    ];

  return (
    <Box
      sx={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <MUICircularProgress
        {...props}
        enableTrackSlot
        variant="determinate"
        size={size}
        thickness={thickness}
        value={value}
        sx={{
          color: resolvedColor,
          [`& .${circularProgressClasses.circle}`]: {
            strokeLinecap: "round",
          },
          [`& .${circularProgressClasses.track}`]: {
            opacity: 1,
            stroke: "#FFFFFF",
          },
          ...props.sx,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {iconOverride ? iconOverride : <IconComponent width={32} height={32} />}
      </Box>
    </Box>
  );
}
