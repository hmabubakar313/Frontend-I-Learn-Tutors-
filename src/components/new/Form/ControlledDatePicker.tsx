import dayjs from "dayjs";
import type { ReactNode } from "react";
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from "react-hook-form";
import type { DatePickerProps } from "./DatePicker";
import DatePicker from "./DatePicker";

interface ControlledDatePickerProps<T extends FieldValues> {
  label?: ReactNode;
  control: Control<T>;
  name: Path<T>;
  isRequired?: boolean;
  DatePickerProps?: DatePickerProps;
}

export default function ControlledDatePicker<T extends FieldValues>({
  control,
  name,
  label,
  isRequired,
  DatePickerProps,
}: ControlledDatePickerProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const hasError =
          fieldState.invalid && fieldState.error?.message
            ? { message: fieldState.error.message }
            : null;

        return (
          <DatePicker
            {...DatePickerProps}
            label={label}
            name={name}
            error={hasError}
            isRequired={isRequired}
            value={field.value ? dayjs(field.value) : null}
            onChange={(value) => {
              const dateString = value ? value.format("YYYY-MM-DD") : null;
              field.onChange(dateString);
            }}
            slotProps={{
              ...DatePickerProps?.slotProps,
              textField: {
                ...DatePickerProps?.slotProps?.textField,
                onClick: (e) => {
                  e.currentTarget.querySelector("button")?.click();
                },
              },
            }}
          />
        );
      }}
    />
  );
}
