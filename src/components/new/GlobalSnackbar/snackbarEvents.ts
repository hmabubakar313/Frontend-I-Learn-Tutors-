import type { SnackbarOptions } from "./types";

const snackbarEventTarget = new EventTarget();

export const showSnackbar = (options?: SnackbarOptions) => {
  snackbarEventTarget.dispatchEvent(
    new CustomEvent("showSnackbar", { detail: options }),
  );
};

export const hideSnackbar = () => {
  snackbarEventTarget.dispatchEvent(new Event("hideSnackbar"));
};

export const onShowSnackbar = (
  callback: (options: SnackbarOptions) => void,
) => {
  snackbarEventTarget.addEventListener("showSnackbar", (event) => {
    callback((event as CustomEvent).detail);
  });
};

export const onHideSnackbar = (callback: () => void) => {
  snackbarEventTarget.addEventListener("hideSnackbar", callback);
};
