import { Box, FormHelperText, InputLabel, Typography } from "@mui/material";
import type { ReactNode } from "react";
import {
  type DropzoneOptions,
  type DropzoneProps,
  useDropzone,
} from "react-dropzone";
import { useTranslation } from "react-i18next";
import UploadCloudIcon from "@/assets/icons/upload-cloud.svg?react";
import useSnackbar from "@/hooks/useSnackbar";
import { getUploadErrorMessage } from "@/utils/new/errors";
import type { InputFieldError } from "./types";

export interface CustomDropzoneProps extends DropzoneProps {
  label?: ReactNode;
  name?: string;
  onDropAccepted: (acceptedFiles: File[]) => void;
  dropzoneOptions?: DropzoneOptions;
  error?: InputFieldError;
  isOptionalLabel?: boolean;
  isRequired?: boolean;
}

const DEFAULT_MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const DEFAULT_ACCEPTED_FILE_TYPES = {
  "image/jpeg": [],
  "image/png": [],
};

export default function Dropzone({
  onDropAccepted,
  dropzoneOptions,
  name,
  error,
  label,
  isRequired,
  accept = DEFAULT_ACCEPTED_FILE_TYPES,
  maxFiles = DEFAULT_MAX_FILE_SIZE,
}: CustomDropzoneProps) {
  const { showSnackbar } = useSnackbar();
  const { t } = useTranslation();
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDropAccepted: (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onDropAccepted(acceptedFiles);
      }
    },
    onDropRejected: (rejectedFiles) => {
      rejectedFiles.forEach((rejection) => {
        rejection.errors.forEach((error) => {
          const { key, params } = getUploadErrorMessage(error.code, {
            maxMb: 5,
          });

          const message = t(`upload_errors.${key}`, params);

          showSnackbar({
            message,
            AlertProps: { severity: "error" },
          });
        });
      });
    },
    accept,
    multiple: false,
    maxFiles: maxFiles,
    maxSize: DEFAULT_MAX_FILE_SIZE,
    ...dropzoneOptions,
  });

  const invalid = Boolean(error);

  const borderColor = isDragActive ? "#FF9F01" : invalid ? "red" : "#E7E7E7";

  return (
    <Box sx={{ mb: "1em" }}>
      {label && (
        <InputLabel
          htmlFor={name}
          error={invalid}
          sx={{
            mb: "10px",
            color: "#000",
            fontWeight: 500,
            textWrap: "wrap",
            fontSize: 16,
          }}
        >
          {label}
          {isRequired && (
            <span style={{ color: "#287C74", fontSize: "1rem" }}> * </span>
          )}
        </InputLabel>
      )}
      <Box
        sx={{
          height: "92px",
          borderRadius: "20px",
          border: `1px ${isDragActive ? "dashed" : "solid"} ${borderColor}`,
          p: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          flexDirection: "column",
          ...(invalid && {
            "& svg path": {
              stroke: "red",
            },
          }),
        }}
        {...getRootProps()}
      >
        <input {...getInputProps()} />
        <UploadCloudIcon
          style={{ justifySelf: "center" }}
          width={34}
          height={34}
        />

        <Typography
          fontSize={14}
          fontWeight={500}
          sx={{ color: invalid ? "red" : "#6C717A" }}
        >
          {t("form.upload.file")}
        </Typography>
      </Box>

      {error && <FormHelperText error>{t(error.message)}</FormHelperText>}
    </Box>
  );
}
