import { Box, Button, styled, Typography, useTheme } from "@mui/material";
import { useState } from "react";
import StudentIcon from "@/assets/icons/avatar/ai-bot.svg?react";
import TutorIcon from "@/assets/icons/avatar/maddle-ai.svg?react";
import ParentIcon from "@/assets/icons/avatar/parent.svg?react";
import type { UserRole } from "@/types/user";

const StyledSelectRoleButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "selected",
})<{ selected: boolean }>(({ theme, selected }) => ({
  borderRadius: "20px",
  border: `3px solid ${selected ? theme.palette.primary.main : "transparent"}`,
  height: 237,
  width: "100%",
  flexDirection: "column",
  gap: 10,
  bgcolor: "#fff",
  color: "#131313",
  "&:hover": {
    borderColor: theme.palette.primary.main,
    bgcolor: "#f9f9f9",
  },
}));

export default function Welcome() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const theme = useTheme();

  return (
    <Box mt={2}>
      <Typography variant="h6" fontWeight={600} fontSize={16} mb={2}>
        Role Selection
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box sx={{ flex: 1 }}>
          <StyledSelectRoleButton
            sx={{ bgcolor: "#FEE1E1" }}
            onClick={() => setSelectedRole("parent")}
            selected={selectedRole === "parent"}
            disableRipple
          >
            <ParentIcon />
          </StyledSelectRoleButton>
          <Typography
            fontSize={16}
            variant="h6"
            fontWeight={600}
            textAlign="center"
            mt={1}
          >
            Parent
          </Typography>
        </Box>

        <Box sx={{ flex: 1 }}>
          <StyledSelectRoleButton
            sx={{ bgcolor: theme.palette.semantic.accent2 }}
            onClick={() => setSelectedRole("tutor")}
            selected={selectedRole === "tutor"}
            disableRipple
          >
            <TutorIcon width={167} height={167} />
          </StyledSelectRoleButton>
          <Typography
            fontSize={16}
            variant="h6"
            fontWeight={600}
            textAlign="center"
            mt={1}
          >
            Parent
          </Typography>
        </Box>
        <Box sx={{ flex: 1 }}>
          <StyledSelectRoleButton
            sx={{ bgcolor: theme.palette.semantic.accent3 }}
            onClick={() => setSelectedRole("student")}
            selected={selectedRole === "student"}
            disableRipple
          >
            <StudentIcon width={167} height={167} />
          </StyledSelectRoleButton>
          <Typography
            fontSize={16}
            variant="h6"
            fontWeight={600}
            textAlign="center"
            mt={1}
          >
            Parent
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
