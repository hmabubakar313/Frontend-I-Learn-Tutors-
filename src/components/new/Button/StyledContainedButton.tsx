import { Button, styled } from "@mui/material";

const StyledContainedButton = styled(Button)(({ theme }) => ({
  borderRadius: 60,
  fontSize: 14,
  padding: theme.spacing(1.5, 4),
  color: "#fff",
  fontWeight: 500,
  textTransform: "capitalize",
  cursor: "pointer",
  backgroundColor: theme.palette.primary.main,
  "&:hover": {
    backgroundColor: theme.palette.primary.dark,
  },

  "&.Mui-disabled": {
    backgroundColor: theme.palette.action.disabledBackground,
    color: theme.palette.action.disabled,
  },
}));

export default StyledContainedButton;
