import {
  Box,
  Button,
  Card,
  type SxProps,
  Typography,
  useTheme,
} from "@mui/material";
import type { ReactNode } from "react";
import CloudUploadIcon from "@/assets/icons/cloud-upload.svg?react";
import AIHintIcon from "@/assets/icons/idea.svg?react";

export default function AssignmentCard({
  icon,
  label,
  //   dueDate,
  sx,
}: {
  icon: ReactNode;
  label: ReactNode;
  dueDate?: ReactNode;
  sx?: SxProps;
}) {
  const theme = useTheme();

  return (
    <Card
      sx={{
        height: "272px",
        boxShadow: "none",
        borderRadius: "40px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",

        padding: "16px",
        ...sx,
      }}
    >
      <Box sx={{ textAlign: "center" }}>
        <Box sx={{ justifySelf: "center" }}>{icon}</Box>
        <Box mt={1}>{label}</Box>
        <Typography variant="body2">Due: Oct 7, 2025 </Typography>
      </Box>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Button
          fullWidth
          variant="contained"
          sx={{
            height: "42px",
            borderRadius: "60px",
            boxShadow: "none",
            bgcolor: theme.palette.button.secondary,
            borderBottom: `1px solid #B87C1A`,
            "&:hover": {
              bgcolor: theme.palette.button.secondary,
              boxShadow: "none",
            },
          }}
          startIcon={<AIHintIcon width={20} height={20} />}
        >
          AI Hint
        </Button>
        <Button
          fullWidth
          variant="contained"
          sx={{
            height: "42px",
            boxShadow: "none",
            borderRadius: "60px",
            bgcolor: theme.palette.button.primary,
            borderBottom: `1px solid #144541`,
            "&:hover": {
              bgcolor: theme.palette.button.primary,
              boxShadow: "none",
            },
          }}
          startIcon={<CloudUploadIcon width={20} height={20} />}
        >
          Upload
        </Button>
      </Box>
    </Card>
  );
}
