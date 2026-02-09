import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigation } from "react-router-dom";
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
  const navigation = useNavigation();

  useEffect(() => {
    if (navigation.state != "idle") return;
    if (!actionData) return;

    if (actionData.error) {
      if (!showNotificationOnError) return;

      showSnackbar({
        message: parseErrorMessage(t(actionData.message)),
        AlertProps: { severity: "error" },
      });
    } else {
      onSuccess?.();

      if (!showNotificationOnSuccess) return;
      showSnackbar({
        message: parseErrorMessage(t(actionData.message)),
        AlertProps: { severity: "success" },
      });
    }
  }, [
    actionData,
    showSnackbar,
    onSuccess,
    showNotificationOnSuccess,
    showNotificationOnError,
    t,
    navigation.state,
  ]);
}
