import { Typography } from "@mui/material";
import type { ReactNode } from "react";
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from "react-hook-form";
import FilePreview from "@/pages/auth/signup/FilePreview";
import Dropzone, { type CustomDropzoneProps } from "./Dropzone";

interface ControlledDropzoneProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label?: ReactNode;
  onDropAccepted: (files: File[]) => void;
  DropzoneProps?: Partial<CustomDropzoneProps>;
  isRequired?: boolean;
}

export default function ControlledDropzone<T extends FieldValues>({
  label,
  control,
  name,
  onDropAccepted,
  DropzoneProps,
  isRequired,
}: ControlledDropzoneProps<T>) {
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
          <>
            {!field.value && (
              <Dropzone
                label={label}
                {...DropzoneProps}
                onDropAccepted={onDropAccepted}
                error={hasError}
                isRequired={isRequired}
              />
            )}

            {Array.isArray(field.value) && field.value.length > 0 ? (
              field.value.map((file: File, index: number) => (
                <FilePreview
                  key={index}
                  imageFile={file}
                  onClear={() => {
                    const newValue = Array.isArray(field.value)
                      ? field.value.filter((_: File, i: number) => i !== index)
                      : [];
                    field.onChange(newValue.length > 0 ? newValue : null);
                  }}
                />
              ))
            ) : typeof field.value === "object" &&
              field.value !== null &&
              "name" in field.value ? (
              <FilePreview
                imageFile={field.value as File}
                onClear={() => {
                  field.onChange(null);
                }}
              />
            ) : (
              typeof field.value === "string" && (
                <Typography mb="1em" sx={{ fontStyle: "italic" }}>
                  {field.value}
                </Typography>
              )
            )}
          </>
        );
      }}
    />
  );
}
