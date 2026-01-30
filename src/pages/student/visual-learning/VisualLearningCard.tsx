import { Box, Card, type SxProps, Typography } from "@mui/material";
import type { ReactNode } from "react";
import PlayIcon from "@/assets/icons/visual-learning/play.svg?react";
import CircularProgressWithLabel from "./CirculerProgress";

export default function VisualLearningCard({
  image,
  title,
  length,
  inProgress = 0,
  sx,
}: {
  image: string;
  title: ReactNode;
  length: string;
  inProgress: number;
  sx?: SxProps;
}) {
  return (
    <Card
      sx={{
        borderRadius: "16px",
        boxShadow: "none",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        ...sx,
      }}
    >
      {/* Top image */}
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
        <img src={image} alt={title?.toString() || "visual learning"} />
      </Box>

      {/* Bottom bar */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box>
          {title}
          <Typography
            variant="body2"
            fontSize={"21.92px"}
            color="text.secondary"
          >
            {length}
          </Typography>
        </Box>

        <Box>
          {inProgress ? (
            <CircularProgressWithLabel value={75} size={60} />
          ) : (
            <PlayIcon />
          )}
        </Box>
      </Box>
    </Card>
  );
}
