import { useCallback, useEffect } from "react";
import type {
  FieldValues,
  SubmitHandler,
  UseFormHandleSubmit,
} from "react-hook-form";

type UseFormSubmitOnEnterProps<T extends FieldValues> = {
  handleSubmit: UseFormHandleSubmit<T>;
  onSubmit: SubmitHandler<T>;
  isLoading?: boolean;
};

export function useFormSubmitOnEnter<T extends FieldValues>({
  handleSubmit,
  onSubmit,
  isLoading = false,
}: UseFormSubmitOnEnterProps<T>) {
  const submitHandler = useCallback(() => {
    if (isLoading) {
      return;
    }

    handleSubmit(onSubmit)();
  }, [handleSubmit, onSubmit, isLoading]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;

      if (event.key === "Enter" && target?.tagName === "INPUT") {
        event.preventDefault();
        submitHandler();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [submitHandler]);
}
