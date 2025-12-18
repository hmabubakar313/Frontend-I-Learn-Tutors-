import { styled, Tabs } from "@mui/material";

export const StyledTabs = styled(Tabs)(({ theme }) => ({
  "& .MuiTab-root": {
    width: 120,
    borderRadius: "15px",
    height: 86,
    marginRight: 6,
    backgroundColor: "#F4F5F7",

    [theme.breakpoints.down("sm")]: {
      width: 80,
      height: 60,
    },
  },
  "& .MuiTabs-indicator": {
    display: "none",
  },
  [theme.breakpoints.down("sm")]: {
    "& .MuiTab-root": {
      padding: 0,
    },
    "& .MuiButtonBase-root": {
      fontSize: "0.65rem",
      padding: "4px",
      minWidth: "auto",
    },
  },
}));
