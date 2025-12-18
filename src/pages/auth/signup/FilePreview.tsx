import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { Box, Button, IconButton, Paper } from "@mui/material";
import useImageFullScreenVisualizer from "@/components/new/FullScreenImageVisualizer";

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
          mb: 0.5,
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
              if (!isImage) return;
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
