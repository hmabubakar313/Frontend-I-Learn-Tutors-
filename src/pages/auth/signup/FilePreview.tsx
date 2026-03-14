import { Button, IconButton, Paper } from "@mui/material";
import DeleteIcon from "@/assets/icons/delete.svg?react";
import useImageFullScreenVisualizer from "@/components/new/FullScreenImageVisualizer";
import { filePreviewIcon } from "@/utils/new";

export default function FilePreview({
  onClear,
  imageFile,
}: {
  onClear: () => void;
  imageFile: File;
}) {
  const { ImageFullScreenVisualizer, setImageUrl } =
    useImageFullScreenVisualizer();

  const isImage = imageFile.type.startsWith("image/");

  return (
    <>
      <Paper
        sx={{
          width: "100%",
          minHeight: "206px",
          maxHeight: "206px",
          boxShadow: "none",
          border: "1px solid #eee",
          borderRadius: "20px",
          p: "20px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
          mt: 1,
          mb: 1,
          position: "relative",
        }}
      >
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
            if (!isImage) return null;
            const imageUrl = URL.createObjectURL(imageFile);
            setImageUrl(imageUrl);
          }}
          disableRipple
        >
          <img
            src={
              isImage
                ? URL.createObjectURL(imageFile)
                : filePreviewIcon(
                    imageFile.type as "unknown" | "pdf" | "xml" | "docs",
                  )
            }
            alt="Preview"
            style={{
              maxWidth: "100%",
              maxHeight: "166px",
              objectFit: "contain",
              cursor: isImage ? "pointer" : "default",
            }}
          />
        </Button>
        <IconButton
          sx={{
            p: 0,
            position: "absolute",
            top: 10,
            right: 10,
            bgcolor: "#F8201D",
            width: 30,
            height: 30,
            "&:hover": { bgcolor: "#F8201D" },
          }}
          onClick={onClear}
        >
          <DeleteIcon />
        </IconButton>
      </Paper>

      <ImageFullScreenVisualizer />
    </>
  );
}
