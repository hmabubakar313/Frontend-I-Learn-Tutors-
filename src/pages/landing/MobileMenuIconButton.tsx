import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { IconButton } from "@mui/material";
import { useState } from "react";
import MobileAppDrawer from "./MobileAppDrawer";

export default function MobileMenuIconButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IconButton
        onClick={() => setOpen(!open)}
        sx={{
          bgcolor: "#287C74",
          width: 42,
          height: 42,
          display: { xs: "flex", lg: "none" },
          "&:hover": { bgcolor: "#287C74" },
          position: "fixed",
          top: "20px",
          zIndex: 3,
        }}
      >
        <MenuRoundedIcon sx={{ color: "#fff" }} />
      </IconButton>
      <MobileAppDrawer isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
