import CloseIcon from "@mui/icons-material/Close";
import type { Breakpoint } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import type { PropsWithChildren, ReactNode } from "react";

interface ModalProps extends PropsWithChildren {
  title: ReactNode;
  open: boolean;
  close?: () => void;
  mw?: Breakpoint | false;
}

export default function Modal({
  title,
  open,
  close,
  children,
  mw,
}: ModalProps) {
  return (
    <Dialog
      open={open}
      onClose={close}
      fullWidth
      maxWidth={mw ? mw : "sm"}
      slotProps={{
        paper: {
          sx: {
            borderRadius: "20px",
          },
        },
      }}
    >
      {close ? (
        <IconButton
          aria-label="close"
          onClick={close}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
      <DialogTitle sx={{ fontWeight: 700 }}>{title}</DialogTitle>
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
}
