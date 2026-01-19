import {
  type CheckboxProps,
  Checkbox as MUICheckbox,
  styled,
} from "@mui/material";

const BpIcon = styled("span")({
  borderRadius: "6px",
  width: 20,
  height: 20,
  backgroundColor: "#fff",
  border: "1px solid #A1A1AA",

  "input:hover ~ &": {
    backgroundColor: "#A1A1AA",
  },
});

const StyledCheckbox = styled(BpIcon)({
  backgroundColor: "#A1A1AA",

  "&::before": {
    display: "block",
    width: 18,
    height: 18,
    backgroundImage:
      "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpolyline points='3 8 6 11 13 4' stroke='%23fff' stroke-width='2' fill='none'/%3E%3C/svg%3E\")",
    content: '""',
  },
});

export default function Checkbox(props: CheckboxProps) {
  return (
    <MUICheckbox
      sx={{ "&:hover": { bgcolor: "transparent" } }}
      disableRipple
      color="default"
      checkedIcon={<StyledCheckbox />}
      icon={<BpIcon />}
      slotProps={{ input: { "aria-label": "Checkbox demo" } }}
      {...props}
    />
  );
}
