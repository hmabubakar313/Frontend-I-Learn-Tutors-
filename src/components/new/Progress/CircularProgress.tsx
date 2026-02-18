import { Box, type SxProps, useTheme } from "@mui/material";
import MUICircularProgress, {
  type CircularProgressProps,
  circularProgressClasses,
} from "@mui/material/CircularProgress";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";
import { type ProgressType, progressConfig } from "./config";

interface MUICircularProgressProps extends CircularProgressProps {
  type: ProgressType;
  colorOverride?: string;
  iconOverride?: React.ReactNode;
  iconColorOverride?: string;
  BoxSx?: SxProps;
}

export default function CircularProgress({
  type,
  colorOverride,
  iconOverride,
  size = 80,
  thickness = 4,
  value = 20,
  iconColorOverride,
  BoxSx,
  ...props
}: MUICircularProgressProps) {
  const theme = useTheme();
  const isMobileScreen = useIsMobileScreen();

  const config = progressConfig[type];

  const IconComponent = config.icon;

  return (
    <Box
      sx={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        "& svg path": {
          stroke:
            iconColorOverride || theme.palette.progress_bar[config.colorKey],
        },
        ...BoxSx,
      }}
    >
      <MUICircularProgress
        {...props}
        enableTrackSlot
        variant="determinate"
        size={isMobileScreen ? 52 : size}
        thickness={thickness}
        value={value}
        sx={{
          color: colorOverride || theme.palette.progress_bar[config.colorKey],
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
        {iconOverride
          ? iconOverride
          : IconComponent && (
              <IconComponent
                width={isMobileScreen ? 22 : 32}
                height={isMobileScreen ? 22 : 32}
              />
            )}
      </Box>
    </Box>
  );
}
