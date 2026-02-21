import { Typography as MUITypography, styled } from "@mui/material";

const Typography = styled(MUITypography)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontFamily: "Nunito, sans-serif",
}));

export default Typography;
