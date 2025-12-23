import { Box } from "@mui/material";
import type { ChangeEvent } from "react";
import {
  type Control,
  Controller,
  type ControllerProps,
  type ControllerRenderProps,
  type FieldValues,
  type Path,
} from "react-hook-form";
import type { CountryData } from "react-phone-input-2";
import PhoneTextField from "./PhoneTextField";

interface ControlledPhoneInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  isRequired?: boolean;
  onPhoneNumberChange: (
    rawPhone: number,
    country: CountryData,
    inputValue: string,
  ) => void;
  ControllerProps?: ControllerProps<T>;
}

export default function ControlledPhoneTextField<T extends FieldValues>({
  control,
  name,
  label,
  isRequired,
  onPhoneNumberChange,
  ControllerProps,
}: ControlledPhoneInputProps<T>) {
  function handleOnChange(field: ControllerRenderProps<T>) {
    return (
      value: string,
      country: CountryData,
      _event: ChangeEvent<HTMLInputElement> | null,
      _formatted?: string,
    ) => {
      const localNumber =
        country?.dialCode && value?.startsWith(`+${country.dialCode}`)
          ? value.slice(country.dialCode.length + 1) // + + dialCode
          : value;

      onPhoneNumberChange?.(Number(localNumber || 0), country, value);
      field.onChange(value);
    };
  }

  return (
    <Box>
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
            <PhoneTextField
              {...field}
              name={name}
              label={label}
              error={hasError}
              isRequired={isRequired}
              onChange={handleOnChange(field)}
            />
          );
        }}
        {...ControllerProps}
      />
    </Box>
  );
}
