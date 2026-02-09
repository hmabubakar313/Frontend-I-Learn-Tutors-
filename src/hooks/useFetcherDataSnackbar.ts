import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { FetcherWithComponents } from "react-router-dom";
import { parseErrorMessage } from "@/utils/new/errors";
import useSnackbar from "./useSnackbar";

export interface FetcherDataOptions {
  error: boolean;
  message: string;
}

interface UseFetcherDataSnackbarProps {
  fetcher: FetcherWithComponents<FetcherDataOptions>;
  onSuccess?: () => void;
  showNotificationOnSuccess?: boolean;
  showNotificationOnError?: boolean;
  translationNamespace?: string;
}

export default function useFetcherDataSnackbar({
  fetcher,
  onSuccess,
  showNotificationOnSuccess = true,
  showNotificationOnError = true,
  translationNamespace,
}: UseFetcherDataSnackbarProps) {
  const { showSnackbar } = useSnackbar();
  const { t } = useTranslation([translationNamespace]);

  useEffect(() => {
    if (fetcher.state !== "idle") return;
    if (!fetcher.data) return;

    if (fetcher.data.error) {
      if (!showNotificationOnError) return;

      showSnackbar({
        message: parseErrorMessage(t(fetcher.data.message)),
        AlertProps: { severity: "error" },
      });
    } else {
      onSuccess?.();

      if (!showNotificationOnSuccess) return;

      showSnackbar({
        message: parseErrorMessage(t(fetcher.data.message)),
        AlertProps: { severity: "success" },
      });
    }
  }, [
    fetcher.state,
    fetcher.data,
    onSuccess,
    showNotificationOnSuccess,
    showNotificationOnError,
    showSnackbar,
    t,
  ]);
}
