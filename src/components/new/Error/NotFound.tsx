import { Box, Paper, Stack, Typography } from "@mui/material";
import Button from "../Button";

export default function NotFound() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        px: 2,
        bgcolor: "background.default",
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          width: "100%",
          maxWidth: 640,
          p: { xs: 3, sm: 4 },
        }}
      >
        <Stack spacing={2}>
          <Typography variant="h2" component="h1">
            404
          </Typography>

          <Typography variant="h5" component="h2">
            Page not found
          </Typography>

          <Typography variant="body1" color="text.secondary">
            The page you’re looking for doesn’t exist or was moved. Check the
            URL, or use one of the actions below.
          </Typography>

          <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
            <Button
              variant="contained"
              onClick={() => window.location.assign("/")}
              label="Go to Home"
            />
            <Button
              variant="outlined"
              onClick={() => window.history.back()}
              label="Go Back"
            />
          </Stack>

          <Typography variant="body2" color="text.secondary">
            I Learn Tutors
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
