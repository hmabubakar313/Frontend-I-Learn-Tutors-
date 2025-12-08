import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import {
  Box,
  Button,
  IconButton,
  Paper,
  styled,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { useTranslation } from "react-i18next";
import UploadIcon from "@/assets/icons/upload.svg?react";
import UploadCloudIcon from "@/assets/icons/upload-cloud.svg?react";
import useImageFullScreenVisualizer from "@/components/new/FullScreenImageVisualizer";
import useSnackbar from "@/hooks/useSnackbar";
import { getUploadErrorMessage } from "@/utils/new/errors";
import ConditionAndPoliciesCheckboxes from "./ConditionAndPoliciesCheckboxes";

const DEFAULT_ACCEPT = {
  "image/jpeg": [],
  "image/png": [],
};
const DEFAULT_MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const StyledUploadPaper = styled(Paper)<{ isDragActive?: boolean }>(
  ({ isDragActive }) => ({
    border: `1px ${isDragActive ? "dashed #000" : "solid #E7E7E7"} `,
    boxShadow: "none",
    p: 2,
    height: 100,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    borderRadius: "12px",
    mt: 1,
  }),
);

export default function StudentVerification() {
  const { showSnackbar } = useSnackbar();
  const { t } = useTranslation();

  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [governmentId, setGovernmentId] = useState<File | null>(null);

  const uploadProfileDropzone = useDropzone({
    onDropAccepted: (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        setProfileImage(acceptedFiles[0]);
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

  const uploadIdDropzone = useDropzone({
    onDropAccepted: (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        setGovernmentId(acceptedFiles[0]);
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

  return (
    <Box mt={4}>
      <StyledUploadPaper
        {...uploadProfileDropzone.getRootProps()}
        isDragActive={uploadProfileDropzone.isDragActive}
        sx={{ width: 120, height: 120, mx: "auto" }}
      >
        <input {...uploadProfileDropzone.getInputProps()} />
        <Box>
          <UploadIcon style={{ justifySelf: "center" }} />
          <Typography variant="body2" mt={1} fontWeight={500}>
            {t("form.upload.profile")}
          </Typography>
        </Box>
      </StyledUploadPaper>

      {profileImage && (
        <SelectedFilePreview
          imageFile={profileImage}
          onClear={() => setProfileImage(null)}
        />
      )}

      <Box mt={2}>
        <Typography variant="body1" fontSize={16} fontWeight={500} mb={1}>
          {t("auth:register.form.upload.government.id")}
        </Typography>
        <StyledUploadPaper
          {...uploadIdDropzone.getRootProps()}
          isDragActive={uploadIdDropzone.isDragActive}
        >
          <input {...uploadIdDropzone.getInputProps()} />
          <Box>
            <UploadCloudIcon style={{ justifySelf: "center" }} />
            <Typography
              variant="body1"
              mt={1}
              fontWeight={500}
              sx={{ color: "#6C717A" }}
              fontSize={14}
            >
              {t("form.upload.file")}
            </Typography>
          </Box>
        </StyledUploadPaper>
        {governmentId && (
          <SelectedFilePreview
            imageFile={governmentId}
            onClear={() => setGovernmentId(null)}
          />
        )}
      </Box>

      <ConditionAndPoliciesCheckboxes />
    </Box>
  );
}

function SelectedFilePreview({
  onClear,
  imageFile,
}: {
  onClear: () => void;
  imageFile: File;
}) {
  const { ImageFullScreenVisualizer, setImageUrl } =
    useImageFullScreenVisualizer();
  return (
    <>
      <Paper
        sx={{
          width: "fit-content",
          minWidth: 200,
          boxShadow: "none",
          border: "1px solid #eee",
          paddingX: 2,
          paddingY: 1,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          mt: 1,
        }}
      >
        <Box>
          <Button
            variant="text"
            sx={{
              p: 0,
              textTransform: "capitalize",
              color: "text.primary",
              "&:hover": {
                bgcolor: "transparent",
              },
            }}
            onClick={() => {
              const imageUrl = URL.createObjectURL(imageFile);
              setImageUrl(imageUrl);
            }}
            disableRipple
          >
            {imageFile.name}
          </Button>
        </Box>
        <IconButton sx={{ p: 0 }} onClick={onClear}>
          <CloseRoundedIcon />
        </IconButton>
      </Paper>

      <ImageFullScreenVisualizer />
    </>
  );
}
