import {
  Checkbox,
  type CheckboxProps,
  SvgIcon,
  styled,
  svgIconClasses,
  type Theme,
} from "@mui/material";

type Accent = "accent1" | "accent2" | "accent3";

const getAccentColor = (theme: Theme, accent: Accent) => {
  const map: Record<Accent, string> = {
    accent1: theme.palette.progress_bar.accent1,
    accent2: theme.palette.progress_bar.accent2,
    accent3: theme.palette.progress_bar.accent3,
  };
  return map[accent];
};

const CheckIcon = (props: React.ComponentProps<typeof SvgIcon>) => (
  <SvgIcon {...props} viewBox="0 0 16 16">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 1.003 0 0 0-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0 0 12 5z"
      fill="currentColor"
    />
  </SvgIcon>
);

const Box = styled("span", {
  shouldForwardProp: (prop) => prop !== "accent",
})<{ accent: Accent }>(({ theme, accent }) => {
  const accentColor = getAccentColor(theme, accent);
  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 18,
    height: 18,
    borderRadius: 4,
    boxSizing: "border-box",
    border: `1.8px solid ${accentColor}`,
    backgroundColor: "transparent",
    color: accentColor,
    [`& .${svgIconClasses.root}`]: {
      width: 12,
      height: 12,
      fontSize: 12,
      display: "block",
    },
  };
});

const CheckedBox = ({ accent }: { accent: Accent }) => (
  <Box accent={accent}>
    <CheckIcon />
  </Box>
);

type AccentCheckboxProps = CheckboxProps & { accent?: Accent };

export default function SelectionCheckbox({
  accent = "accent1",
  ...props
}: AccentCheckboxProps) {
  return (
    <Checkbox
      disableRipple
      icon={<Box accent={accent} />}
      checkedIcon={<CheckedBox accent={accent} />}
      sx={{ "&:hover": { bgcolor: "transparent" } }}
      {...props}
    />
  );
}
