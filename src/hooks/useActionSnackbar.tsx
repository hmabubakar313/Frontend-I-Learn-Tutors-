import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { parseErrorMessage } from "@/utils/new/errors";
// import { parseErrorMessage } from "@/utils/parseErrorMessage";
import useSnackbar from "./useSnackbar";

export interface ActionDataOptions {
  error: boolean | null;
  message: string;
}

interface UseActionSnackbarProps {
  actionData?: ActionDataOptions;
  onSuccess?: () => void;
  showNotificationOnSuccess?: boolean;
}

export default function useActionSnacbar({
  actionData,
  onSuccess,
  showNotificationOnSuccess = true,
}: UseActionSnackbarProps) {
  const { showSnackbar } = useSnackbar();
  const { t } = useTranslation();

  const hasHandledRef = useRef(false);

  useEffect(() => {
    if (!actionData) return;
    if (hasHandledRef.current) return;

    hasHandledRef.current = true;

    if (actionData.error) {
      showSnackbar({
        message: parseErrorMessage(t(actionData.message)),
        AlertProps: { severity: "error" },
      });
    } else {
      if (showNotificationOnSuccess) {
        showSnackbar({
          message: parseErrorMessage(t(actionData.message)),
          AlertProps: { severity: "success" },
        });
      }
      onSuccess?.();
    }
  }, [actionData, showSnackbar, onSuccess, showNotificationOnSuccess, t]);
}
