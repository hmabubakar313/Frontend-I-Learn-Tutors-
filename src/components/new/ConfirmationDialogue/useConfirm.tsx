import { useCallback } from "react";
import { type TConfirmDialogContextData, useConfirmContext } from "./context";

export let promisedFunction: (choice: boolean) => void = () => ({});

export type UseConfirmOptions = Omit<TConfirmDialogContextData, "isOpen">;

export function useConfirm() {
  const { setData } = useConfirmContext();

  const confirm = useCallback(
    (options?: UseConfirmOptions): Promise<boolean> => {
      return new Promise((resolve) => {
        setData({
          ...options,
          isOpen: true,
        });

        promisedFunction = (choice) => {
          resolve(choice);
          setData({
            isOpen: false,
          });
        };
      });
    },
    [setData],
  );

  return {
    confirm,
    onDismiss: () => promisedFunction(false),
    onConfirm: () => promisedFunction(true),
  };
}
