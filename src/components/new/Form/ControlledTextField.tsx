import type { ReactNode } from "react";
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from "react-hook-form";
import type { TextFieldProps } from "./TextField";
import TextField from "./TextField";

interface ControlledTextFieldProps<T extends FieldValues> {
  control: Control<T>;
  label?: ReactNode;
  name: Path<T>;
  isRequired?: boolean;
  placeholder?: string;
  TextFieldProps?: TextFieldProps;
}

export default function ControlledTextField<T extends FieldValues>({
  control,
  name,
  label,
  isRequired,
  placeholder,
  TextFieldProps,
}: ControlledTextFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        let hasError = null;

        if (fieldState.invalid && fieldState.error?.message) {
          hasError = {
            message: fieldState.error.message,
          };
        }

        return (
          <TextField
            {...field}
            {...TextFieldProps}
            label={label}
            name={name}
            placeholder={placeholder}
            error={hasError}
            isRequired={isRequired}
          />
        );
      }}
    />
  );
}
