import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import {
  Box,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  type DialogProps,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";
import type { PropsWithChildren, ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Button from "@/components/new/Button";

interface PolicyDialogProps
  extends Omit<DialogProps, "open" | "title">,
    PropsWithChildren {
  isOpen: boolean;
  onClose: () => void;
  title: ReactNode | string;
}

export default function PolicyDialog({
  isOpen,
  onClose,
  title,
  children,
}: PolicyDialogProps) {
  const { i18n, t } = useTranslation();

  return (
    <Dialog
      open={isOpen}
      sx={{
        "& .MuiBackdrop-root": {
          bgcolor: "#F5F5F5",
        },
      }}
      PaperComponent={Container}
      slotProps={{
        paper: {
          sx: {
            bgcolor: "#fff",
            boxShadow: "none",
            minHeight: 810,
            maxWidth: "810px !important",
            width: "100%",
            height: 810,
            borderRadius: "20px",
            p: "20px !important",
            minWidth: 320,
            gap: "20px",
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          p: 0,
        }}
      >
        <IconButton
          sx={(theme) => ({
            width: 40,
            height: 40,
            bgcolor: theme.palette.button.secondary,
            "&:hover": {
              bgcolor: theme.palette.button.secondary,
              opacity: 0.9,
            },
          })}
          onClick={onClose}
        >
          <ArrowBackIosNewRoundedIcon
            sx={{
              color: "#fff",
              width: 24,
              height: 24,
              rotate: i18n.language === "ar" ? "180deg" : "0deg",
            }}
          />
        </IconButton>
        <Typography
          variant="h5"
          fontSize={24}
          fontWeight={600}
          sx={{ color: "#111111" }}
        >
          {typeof title == "string" ? t(title) : title}
        </Typography>
        <Box />
      </DialogTitle>
      <DialogContent
        sx={{
          border: "1px solid #E7E7E7",
          borderRadius: "20px",
          p: "15px !important",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {children}
      </DialogContent>
      <DialogActions
        sx={{ textAlign: "center", justifyContent: "center", pt: "20px" }}
      >
        <Button
          variant="contained"
          label={t("button.confirm")}
          sx={{ minWidth: 300 }}
          onClick={onClose}
        />
      </DialogActions>
    </Dialog>
  );
}
