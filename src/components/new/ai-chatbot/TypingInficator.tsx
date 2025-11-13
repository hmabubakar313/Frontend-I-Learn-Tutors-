import { Box, keyframes, Typography } from "@mui/material";

const bounce = keyframes`
  0%, 80%, 100% { transform: scale(0); opacity: 0.3; }
  40% { transform: scale(1); opacity: 1; }
`;

export default function TypingIndicator() {
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2.5,
        py: 0.5,
        borderRadius: "16px",

        backgroundColor: (theme) => theme.palette.grey[200],
        maxWidth: "fit-content",
      }}
    >
      <Typography variant="body2" sx={{ color: "text.secondary", mr: 1 }}>
        Thinking
      </Typography>
      {[0, 1, 2].map((i) => (
        <Box
          key={i}
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: (theme) => theme.palette.text.secondary,
            mx: 0.3,
            animation: `${bounce} 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </Box>
  );
}
