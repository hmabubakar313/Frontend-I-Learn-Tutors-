import { Button, styled } from "@mui/material";

const StyledOutlinedButton = styled(Button)(({ theme }) => ({
  border: `2px solid ${theme.palette.primary.main}`,
  borderRadius: 60,
  fontSize: 14,
  padding: theme.spacing(1.5, 4),
  color: theme.palette.primary.main,
  fontWeight: 500,
  textTransform: "capitalize",
  backgroundColor: "transparent",
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
    borderColor: theme.palette.primary.main,
  },
}));

export default StyledOutlinedButton;
