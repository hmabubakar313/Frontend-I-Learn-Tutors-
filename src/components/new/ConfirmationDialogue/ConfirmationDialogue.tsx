import { Box, type ButtonProps } from "@mui/material";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Button from "../Button";
import Modal from "../Modal";

type ConfirmationDialogProps = {
  open: boolean;
  onDismiss: () => void;
  onConfirm?: () => void;
  isLoading?: boolean;
  title?: ReactNode;
  body?: ReactNode;
  cancelLabel?: string;
  confirmLabel?: string;
  confirmButtonProps?: ButtonProps;
  discardButtonProps?: ButtonProps;
};

export function ConfirmationDialog({
  open,
  title,
  body,
  cancelLabel,
  confirmLabel,
  onConfirm,
  onDismiss,
  confirmButtonProps,
  discardButtonProps,
  isLoading,
}: ConfirmationDialogProps) {
  const { t } = useTranslation();

  return (
    <Modal open={open} close={onDismiss} title={title}>
      <div>{body}</div>

      <Box
        sx={{
          display: "flex",
          gap: "0.5em",
          mt: "1em",
          justifyContent: "flex-end",
        }}
      >
        <Button
          disabled={isLoading}
          variant="outlined"
          onClick={onDismiss}
          label={cancelLabel || t("confirm-modal.label.cancel")}
          sx={{ height: "48px" }}
          {...discardButtonProps}
        />
        <Button
          disabled={isLoading}
          variant="contained"
          sx={{ height: "48px" }}
          onClick={(e) => {
            if (e.currentTarget.type === "submit") {
              return;
            }
            onConfirm?.();
          }}
          label={confirmLabel || t("confirm-modal.label.confirm")}
          {...confirmButtonProps}
        />
      </Box>
    </Modal>
  );
}
