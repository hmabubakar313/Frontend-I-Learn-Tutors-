import { Alert, Slide, type SlideProps, Snackbar } from "@mui/material";
import { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";
// import useIsMobile from "@/hooks/useIsMobile";
import { onHideSnackbar, onShowSnackbar } from "./snackbarEvents";
import type { SnackbarOptions } from "./types";

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="left" />;
}

export default function GlobalSnackbar() {
  const isMobile = useIsMobileScreen();
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<SnackbarOptions>();

  useEffect(() => {
    const showHandler = (options: SnackbarOptions) => {
      setOptions(options);
      setIsOpen(true);
    };
    const hideHandler = () => setIsOpen(false);

    onShowSnackbar(showHandler);
    onHideSnackbar(hideHandler);

    return () => {
      onShowSnackbar(() => {}); // Remove listener
      onHideSnackbar(() => {}); // Remove listener
    };
  }, []);

  return ReactDOM.createPortal(
    <Snackbar
      {...options}
      open={isOpen}
      anchorOrigin={{
        vertical: "top",
        horizontal: isMobile ? "center" : "right",
      }}
      autoHideDuration={3000}
      slots={{ transition: SlideTransition }}
      onClose={() => setIsOpen(false)}
      sx={{ zIndex: 1500 }}
    >
      <Alert
        variant="filled"
        onClose={() => setIsOpen(false)}
        {...options?.AlertProps}
      >
        {options?.message}
      </Alert>
    </Snackbar>,
    document.body, // Render in the document body to avoid affecting the app's React tree
  );
}
