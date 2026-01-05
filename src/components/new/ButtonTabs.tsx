import { TabContext, TabList } from "@mui/lab";
import type { SxProps } from "@mui/material";
import Tab from "@mui/material/Tab";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

export interface ButtonTabsProps {
  selectedTab: string;
  onTabChange: (newTab: string) => void;
  label: string;
  tabButtons: { value: string; label: ReactNode }[];
  StyledTabButtonProps?: SxProps;
}

export default function ButtonTabs({
  selectedTab,
  onTabChange,
  label,
  tabButtons,
  StyledTabButtonProps,
}: ButtonTabsProps) {
  const { t } = useTranslation();

  return (
    <TabContext value={selectedTab}>
      <TabList
        onChange={(_, newValue) => onTabChange(newValue)}
        aria-label={label}
        sx={{
          "& .MuiTabs-flexContainer": {
            gap: 1,
          },

          "& .MuiButtonBase-root": {
            minWidth: "auto",
            padding: "10px",
          },
          minHeight: "auto",

          "& .MuiTab-root": {
            minHeight: "auto",
          },
        }}
      >
        {tabButtons.map((buttons) => (
          <Tab
            key={`button-tab-${buttons.value}`}
            label={
              typeof buttons.label === "string"
                ? t(buttons.label)
                : buttons.label
            }
            value={buttons.value}
            disableRipple
            sx={{
              textTransform: "none",
              minWidth: "auto",
              fontWeight: 500,
              fontSize: 16,

              "&.Mui-selected": {
                fontWeight: 600,
              },

              ...StyledTabButtonProps,
            }}
          />
        ))}
      </TabList>
    </TabContext>
  );
}

// const StyledTabButton = styled(Tab)(({ theme }) => ({
//   zIndex: 1,
//   minHeight: "0",
//   backgroundColor: "transparent",
//   fontSize: "0.8rem",
//   textTransform: "none",
//   fontWeight: 700,
//   padding: "8px 12px",
//   transition: "all 600ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",

//   [theme.breakpoints.down("md")]: {
//     padding: "8px 10px",
//     fontSize: "0.65rem",
//   },

//   [theme.breakpoints.down("sm")]: {
//     padding: 8,
//     minWidth: 60,
//   },

//   "&.Mui-selected": {
//     color: "#2C64E3",
//   },
// }));
