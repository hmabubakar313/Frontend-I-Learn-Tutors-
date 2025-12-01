import { Button, styled } from "@mui/material";

const StyledContainedButton = styled(Button)(({ theme }) => ({
  borderRadius: 60,
  fontSize: 14,
  padding: theme.spacing(1.5, 4),
  color: "#fff",
  fontWeight: 500,
  textTransform: "capitalize",
  backgroundColor: theme.palette.primary.main,
  "&:hover": {
    backgroundColor: theme.palette.primary.dark,
  },
}));

export default StyledContainedButton;
