// import useSnackbar from "@/hooks/useSnackbar.ts";
import { useLayoutEffect } from "react";
import { useTranslation } from "react-i18next";
import { useActionData } from "react-router-dom";
import useSnackbar from "./useSnackbar";

export interface ActionError {
  error: Error | null;
}

/**
 * Custom hook to handle action data errors.
 *
 * @param {Object} params - The parameters for the hook.
 * @param {boolean} [params.showNotification=true] - Whether to show a notification on error.
 * @param {string} params.translationNamespace - The namespace for translations.
 * @param {Function} [params.onError] - Optional callback to handle the error.
 */

export default function useActionDataError({
  showNotification = true,
  translationNamespace = "",
  onError,
}: {
  translationNamespace: string;
  showNotification?: boolean;
  onError?: (error: Error) => void;
}) {
  const actionData = useActionData() as ActionError;
  const { t } = useTranslation([translationNamespace]);
  const { showSnackbar } = useSnackbar();

  console.log("actionData", actionData);

  useLayoutEffect(() => {
    if (!actionData) return;

    if (actionData.error instanceof Error) {
      onError?.(actionData.error);

      if (showNotification) {
        showSnackbar({
          message: t(actionData.error.message),
          AlertProps: { severity: "error" },
        });
      }
    }
  }, [actionData, onError, showNotification, showSnackbar, t]);
}
