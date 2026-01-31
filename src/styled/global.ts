import { styled, Typography } from "@mui/material";

export const StyledVerificationStatusChip = styled(Typography)<{
  status: "pending" | "approved";
}>(({ status, theme }) => ({
  width: "fit-content",
  height: "34px",

  borderRadius: "20px",
  padding: "11px 15px",
  fontSize: 14,
  fontWeight: 500,
  textTransform: "none",
  minWidth: 150,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color:
    status === "pending"
      ? theme.palette.button.secondary
      : status === "approved"
        ? theme.palette.primary.main
        : "#F8201D",
  backgroundColor:
    status === "pending"
      ? theme.palette.semantic.accent2
      : status === "approved"
        ? theme.palette.semantic.accent1
        : "rgba(248, 32, 29, 0.1)",
}));
