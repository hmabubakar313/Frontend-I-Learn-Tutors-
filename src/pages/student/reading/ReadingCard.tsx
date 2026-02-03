import DownloadForOfflineOutlinedIcon from "@mui/icons-material/DownloadForOfflineOutlined";
import {
  Box,
  Button,
  Card,
  darken,
  IconButton,
  Typography,
} from "@mui/material";
import type { ReactNode } from "react";
export default function ReadingCard({
  image,
  title,
  size,
  bgColor,
  textColor,
  buttonText,
}: {
  image: string;
  title: ReactNode;
  size: string;
  bgColor: string;
  textColor: string;
  buttonText: string;
}) {
  return (
    <Card
      sx={{
        borderRadius: "24px",
        boxShadow: "none",
        bgcolor: bgColor,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        border: "1px solid transparent",
        transition: "transform 0.2s ease-in-out",
        "&:hover": {
          transform: "translateY(-4px)",
        },
      }}
    >
      {/* Upper image */}
      <Box
        sx={{
          flex: 1,
          height: "219px",
          width: "100%",
          // overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          borderRadius: "10px",
        }}
      >
        <Box
          component="img"
          src={image}
          alt="reading-material"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>

      <Box sx={{ p: 1.5 }}>
        {/* Info section */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 0.5,

            mb: 2,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: "24px",
                fontWeight: 600,
                color: textColor,
                lineHeight: 1.2,
              }}
            >
              {title}
            </Typography>
            <Typography
              sx={{
                fontSize: "18px",
                color: textColor,
                opacity: 0.8,
                fontWeight: 500,
              }}
            >
              {size}
            </Typography>
          </Box>

          <IconButton
            sx={{
              color: textColor,
              "& .MuiSvgIcon-root": {
                fontSize: "45px",
              },
            }}
          >
            <DownloadForOfflineOutlinedIcon />
          </IconButton>
        </Box>

        {/* Action Button */}
        <Button
          fullWidth
          variant="contained"
          sx={{
            height: "44px",
            borderRadius: "44px",
            boxShadow: "none",
            bgcolor: textColor,
            fontSize: "16px",
            fontWeight: 500,
            borderBottom: `1px solid ${darken(textColor || "#000", 0.2)}`,
            "&:hover": {
              bgcolor: textColor,
              opacity: 0.9,
              boxShadow: "none",
            },
          }}
        >
          {buttonText}
        </Button>
      </Box>
    </Card>
  );
}
