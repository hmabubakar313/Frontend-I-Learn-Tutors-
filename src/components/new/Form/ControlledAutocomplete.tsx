import type { ReactNode } from "react";
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from "react-hook-form";
import type { AutocompleteOption, AutocompleteProps } from "./Autocomplete";
import Autocomplete from "./Autocomplete";

interface ControlledAutocompleteProps<T extends FieldValues> {
  label?: ReactNode;
  control: Control<T>;
  name: Path<T>;
  isRequired?: boolean;
  options: AutocompleteOption[];
  placeholder?: string;
  AutocompleteProps?: AutocompleteProps;
}

export default function ControlledAutocomplete<T extends FieldValues>({
  label,
  control,
  name,
  isRequired,
  placeholder,
  options,
  AutocompleteProps,
}: ControlledAutocompleteProps<T>) {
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
          <Autocomplete
            {...field}
            {...AutocompleteProps}
            options={options}
            label={label}
            name={name}
            placeholder={placeholder}
            error={hasError}
            isRequired={isRequired}
            onChange={(_, newValue) => {
              field.onChange(newValue ? newValue : undefined);
            }}
          />
        );
      }}
    />
  );
}
