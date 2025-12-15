import { Box, FormHelperText, Paper, styled, Typography } from "@mui/material";
import { useDropzone } from "react-dropzone";
import { useTranslation } from "react-i18next";
import UploadIcon from "@/assets/icons/upload.svg?react";
import type { InputFieldError } from "@/components/new/Form/types";
import useSnackbar from "@/hooks/useSnackbar";
import { getUploadErrorMessage } from "@/utils/new/errors";

const StyledUploadPaper = styled(Paper)<{
  isDragActive?: boolean;
  error: boolean;
}>(({ isDragActive, error }) => ({
  border: `1px ${isDragActive ? "dashed" : "solid"} ${
    isDragActive ? "#FF9F01" : error ? "red" : "#E7E7E7"
  }`,
  boxShadow: "none",
  p: 2,
  height: 100,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  borderRadius: "12px",
  mt: 1,
  ...(error && {
    "& svg path": {
      fill: "red",
    },
  }),
}));

interface ProfileUploadProps {
  onDropAccepted: (acceptedFile: File) => void;
  error: InputFieldError;
}

const DEFAULT_ACCEPT = {
  "image/jpeg": [],
  "image/png": [],
};
const DEFAULT_MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export default function ProfileUpload({
  onDropAccepted,
  error,
}: ProfileUploadProps) {
  const { showSnackbar } = useSnackbar();
  const { t } = useTranslation();

  const uploadProfileDropzone = useDropzone({
    onDropAccepted: (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onDropAccepted(acceptedFiles[0]);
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
    accept: DEFAULT_ACCEPT,
    multiple: false,
    maxFiles: 1,
    maxSize: DEFAULT_MAX_FILE_SIZE,
  });

  const invalid = Boolean(error);

  return (
    <Box mt={4}>
      <StyledUploadPaper
        {...uploadProfileDropzone.getRootProps()}
        isDragActive={uploadProfileDropzone.isDragActive}
        sx={{ width: 120, height: 120, mx: "auto" }}
        error={invalid}
      >
        <input {...uploadProfileDropzone.getInputProps()} />
        <Box>
          <UploadIcon style={{ justifySelf: "center" }} />
          <Typography
            variant="body2"
            mt={1}
            fontWeight={500}
            sx={{ color: invalid ? "red" : "#6C717A" }}
          >
            {t("form.upload.profile")}
          </Typography>
        </Box>
      </StyledUploadPaper>

      {error && (
        <FormHelperText error sx={{ mt: 1 }}>
          {t(error.message || "")}
        </FormHelperText>
      )}
    </Box>
  );
}
