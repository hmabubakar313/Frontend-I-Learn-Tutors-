import {
  Box,
  LinearProgress,
  linearProgressClasses,
  styled,
  Typography,
} from "@mui/material";

const BorderLinearProgress = styled(LinearProgress)(() => ({
  height: 15,
  borderRadius: 40,
  borderColor: "#ccc",
  borderWidth: 1,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: "#fff",
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 40,
    backgroundColor: "#287C74",
  },
}));

export default function ProgressBar({ step }: { step: number }) {
  const steps = [
    "Welcome",
    "Profile",
    "Verification & Consent",
    "Account Setup",
  ];
  return (
    <Box sx={{ mt: 4 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1,
        }}
      >
        {steps.map((label, index) => (
          <Typography
            key={label}
            fontWeight={600}
            fontSize={14}
            color={index + 1 == step ? "#287C74" : "#131313"}
          >
            {index + 1}. {label}
          </Typography>
        ))}
      </Box>
      <BorderLinearProgress variant="determinate" value={(step / 4) * 100} />
    </Box>
  );
}
