import BiotechIcon from "@mui/icons-material/Biotech";
import ChangeHistoryIcon from "@mui/icons-material/ChangeHistory"; // for math (triangle)
import PublicIcon from "@mui/icons-material/Public"; // for geography
import ScienceIcon from "@mui/icons-material/Science";
import { Box, styled } from "@mui/material";

const subjectIcons = {
  science: <ScienceIcon sx={{ fontSize: 32, color: "#8fd3f4" }} />,
  biology: <BiotechIcon sx={{ fontSize: 32, color: "#8fd3f4" }} />,
  math: <ChangeHistoryIcon sx={{ fontSize: 32, color: "#ffd54f" }} />,
  geography: <PublicIcon sx={{ fontSize: 32, color: "#4fc3f7" }} />,
};

// Create a styled wrapper that flips LinearProgress vertically
const VerticalProgressWrapper = styled(Box)<{
  barcolor: string;
  value: number;
}>(({ theme, barcolor, value }) => ({
  position: "relative",
  width: "100%",
  height: "100%",
  borderRadius: 50,
  backgroundColor: "transparent",
  overflow: "hidden",
  display: "flex",
  alignItems: "flex-end",

  // this inner div mimics the bar and grows vertically
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: `${value}%`,
    backgroundColor: barcolor || theme.palette.primary.main,
    borderRadius: "40px",
    transition: "height 0.5s ease",
  },
}));

interface SubjectProgressBarProps {
  subject: "science" | "biology" | "math" | "geography";
  percentage: number;
  color: string;
}

export default function SubjectProgressBar({
  subject,
  percentage,
  color,
}: SubjectProgressBarProps) {
  return (
    <Box
      sx={{
        width: 110,
        height: 320,
        position: "relative",
        backgroundImage:
          "repeating-linear-gradient(145deg, #E6E2E2 0, #E6E2E2 2px, transparent 2px, transparent 8px)",
        borderRadius: "40px",
      }}
    >
      <Box
        sx={{
          width: 58,
          height: 58,
          bgcolor: "#000",
          borderRadius: "50%",
          position: "absolute",
          bottom: -20,
          left: "50%",
          transform: "translateX(-50%)",
          border: "3px solid #fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
        }}
      >
        {subjectIcons[subject]}
      </Box>

      <VerticalProgressWrapper value={percentage} barcolor={color} />
      {percentage > 10 && (
        <Box
          sx={{
            width: "40px",
            height: "40px",
            backgroundColor: "#C9C6E5",
            borderRadius: "50%",
            position: "absolute",
            left: "50%",
            top: percentage > 100 ? -16 : `${94 - percentage}%`,
            transform: "translateX(-50%)",
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "top 0.5s ease",
          }}
        >
          <Box
            sx={{ width: 10, height: 10, bgcolor: "#287C74", borderRadius: 5 }}
          />
        </Box>
      )}
    </Box>
  );
}
