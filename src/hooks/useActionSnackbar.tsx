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
  showNotificationOnError?: boolean;
}

export default function useActionSnackbar({
  actionData,
  onSuccess,
  showNotificationOnSuccess = true,
  showNotificationOnError = true,
}: UseActionSnackbarProps) {
  const { showSnackbar } = useSnackbar();
  const { t } = useTranslation();

  const hasHandledRef = useRef(false);

  useEffect(() => {
    if (!actionData) return;

    if (actionData.error) {
      if (!showNotificationOnError || hasHandledRef.current) return;
      showSnackbar({
        message: parseErrorMessage(t(actionData.message)),
        AlertProps: { severity: "error" },
      });
    } else {
      onSuccess?.();

      if (!showNotificationOnSuccess || hasHandledRef.current) return;
      showSnackbar({
        message: parseErrorMessage(t(actionData.message)),
        AlertProps: { severity: "success" },
      });
    }

    hasHandledRef.current = true;
  }, [
    actionData,
    showSnackbar,
    onSuccess,
    showNotificationOnSuccess,
    showNotificationOnError,
    t,
  ]);
}
