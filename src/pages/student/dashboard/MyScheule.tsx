import BiotechIcon from "@mui/icons-material/Biotech";
import CalculateIcon from "@mui/icons-material/Calculate";
import PublicIcon from "@mui/icons-material/Public";
import ScienceIcon from "@mui/icons-material/Science";
import { Box, Paper, Stack, Typography } from "@mui/material";

// Subject types and their colors/icons
const subjects = {
  Chemistry: {
    color: "#eaf2fe",
    icon: <ScienceIcon sx={{ fontSize: 40, color: "#5b81d5" }} />,
  },
  Biology: {
    color: "#f5eafe",
    icon: <BiotechIcon sx={{ fontSize: 40, color: "#d16fcb" }} />,
  },
  Geography: {
    color: "#eafeea",
    icon: <PublicIcon sx={{ fontSize: 40, color: "#79cb6c" }} />,
  },
  Maths: {
    color: "#fdf6ed",
    icon: <CalculateIcon sx={{ fontSize: 40, color: "#eeba6b" }} />,
  },
};

interface ScheduleItem {
  type: keyof typeof subjects;
  time: string;
}

const sampleSchedule: ScheduleItem[] = [
  { type: "Chemistry", time: "8:00 - 8:30" },
  { type: "Biology", time: "8:30 - 9:00" },
  { type: "Geography", time: "9:00 - 9:30" },
  { type: "Maths", time: "9:30 - 10:00" },
];

// Parent Component
export default function MySchedule() {
  // Map hour slots
  const slots = [
    { hour: "8:00", items: sampleSchedule.slice(0, 2) },
    { hour: "9:00", items: sampleSchedule.slice(2, 4) },
  ];

  return (
    <Box mt={6}>
      <Typography variant="h6" fontWeight={600} mb={2}>
        My Schedule
      </Typography>
      {slots.map((slot) => (
        <Box key={slot.hour} mb={2}>
          <Typography
            variant="h5"
            fontWeight={500}
            sx={{ mb: 1, color: "#2E2E2E" }}
          >
            {slot.hour}
          </Typography>
          <Stack direction="row" spacing={3}>
            {slot.items.map((item, idx) => (
              <ScheduleCard key={item.type + idx} {...item} />
            ))}
          </Stack>
        </Box>
      ))}
    </Box>
  );
}

// Child: Individual schedule card
function ScheduleCard({ type, time }: ScheduleItem) {
  return (
    <Paper
      elevation={2}
      sx={{
        bgcolor: subjects[type].color,
        borderRadius: "40px",
        px: 3,
        py: 2,
        display: "flex",
        alignItems: "center",
        minWidth: 190,
        height: 60,
        gap: 1,
      }}
    >
      {subjects[type].icon}
      <Box>
        <Typography variant="h6">{type}</Typography>
        <Typography variant="body1">{time}</Typography>
      </Box>
    </Paper>
  );
}
