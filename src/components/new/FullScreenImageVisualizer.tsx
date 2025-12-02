import CloseIcon from "@mui/icons-material/Close";
import { Box, Dialog, IconButton } from "@mui/material";
import { useCallback, useState } from "react";
import useIsMobileScreen from "@/hooks/useIsMobileScreen";

interface FullScreenImageVisualizerProps {
  imageUrl: string | null;
  onClose: () => void;
}

export function FullScreenImageVisualizer({
  imageUrl,
  onClose,
}: FullScreenImageVisualizerProps) {
  const isMobile = useIsMobileScreen();

  return (
    <Dialog
      open={Boolean(imageUrl)}
      onClose={onClose}
      fullScreen
      slotProps={{
        paper: {
          onClick: onClose,
          style: { backgroundColor: "rgb(0, 0, 0, 0.5)" },
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          position: "relative",
          padding: isMobile ? 4 : 10,
        }}
      >
        <IconButton
          size="large"
          onClick={onClose}
          sx={{
            position: "absolute",
            top: 16,
            right: 16,
            color: "white",
          }}
        >
          <CloseIcon fontSize="large" />
        </IconButton>
        <Box
          component="img"
          src={imageUrl || ""}
          alt="Full Screen View"
          sx={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
          onClick={(e) => e.stopPropagation()}
        />
      </Box>
    </Dialog>
  );
}

export default function useImageFullScreenVisualizer() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const ImageFullScreenVisualizer = useCallback(() => {
    return (
      <FullScreenImageVisualizer
        imageUrl={imageUrl}
        onClose={() => setImageUrl(null)}
      />
    );
  }, [imageUrl]);

  return { ImageFullScreenVisualizer, setImageUrl };
}
