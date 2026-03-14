import { useLayoutEffect } from "react";
import { useTranslation } from "react-i18next";
import type { FetcherWithComponents } from "react-router-dom";
import useSnackbar from "./useSnackbar";

type FetcherErrorData = {
  error?: boolean;
  message?: string;
};

export default function useFetcherDataError({
  fetcher,
  translationNamespace,
  showNotification = true,
  onError,
}: {
  fetcher: FetcherWithComponents<FetcherErrorData>;
  translationNamespace: string;
  showNotification?: boolean;
  onError?: (message: string) => void;
}) {
  const { t } = useTranslation([translationNamespace]);
  const { showSnackbar } = useSnackbar();

  useLayoutEffect(() => {
    if (fetcher.state !== "idle") return;
    if (!fetcher.data?.error) return;

    onError?.(fetcher.data.message ?? "");

    if (showNotification && fetcher.data.message) {
      showSnackbar({
        message: t(fetcher.data.message),
        AlertProps: { severity: "error" },
      });
    }
  }, [fetcher.state, fetcher.data, showNotification, onError, showSnackbar, t]);
}
