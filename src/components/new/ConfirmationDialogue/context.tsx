import {
  type ComponentProps,
  createContext,
  type Dispatch,
  type PropsWithChildren,
  type ReactNode,
  type SetStateAction,
  useContext,
  useState,
} from "react";
import type Button from "../Button/index.tsx";
import { ConfirmationDialog } from "./ConfirmationDialogue.tsx";
import { useConfirm } from "./useConfirm.tsx";

export type TConfirmDialogContextData = {
  isOpen: boolean;
  title?: ReactNode;
  body?: ReactNode;
  cancelLabel?: string;
  confirmLabel?: string;
  confirmButtonProps?: Partial<ComponentProps<typeof Button>>;
  discardButtonProps?: Partial<ComponentProps<typeof Button>>;
};

type TConfirmContext = {
  data: TConfirmDialogContextData;
  setData: Dispatch<SetStateAction<TConfirmDialogContextData>>;
};

const ConfirmContext = createContext<TConfirmContext>({
  data: {
    isOpen: false,
    title: "",
  },
  setData: () => ({}),
});

export function useConfirmContext() {
  const context = useContext(ConfirmContext);

  if (!context) {
    throw new Error(
      "useConfirmContext must be used within a ConfirmContextProvider",
    );
  }
  return context;
}

export function ConfirmDialogProvider({ children }: PropsWithChildren) {
  const [data, setData] = useState({
    isOpen: false,
  });

  return (
    <ConfirmContext.Provider value={{ data, setData }}>
      <ConfirmationDialogWrapper {...data} />
      {children}
    </ConfirmContext.Provider>
  );
}

function ConfirmationDialogWrapper({
  isOpen,
  title,
  body,
  cancelLabel,
  confirmLabel,
  discardButtonProps,
  confirmButtonProps,
}: TConfirmDialogContextData) {
  const { onConfirm, onDismiss } = useConfirm();

  return (
    <ConfirmationDialog
      open={isOpen}
      title={title}
      body={body}
      cancelLabel={cancelLabel}
      confirmLabel={confirmLabel}
      onConfirm={onConfirm}
      onDismiss={onDismiss}
      confirmButtonProps={confirmButtonProps}
      discardButtonProps={discardButtonProps}
    />
  );
}
