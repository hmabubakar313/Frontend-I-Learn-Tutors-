import { Box } from "@mui/material";
import { useRouteError } from "react-router-dom";

const ErrorBoundary = () => {
  const error = useRouteError();
  return (
    <Box sx={{ p: "20px" }}>
      <pre>{String(error)}</pre>
    </Box>
  );
};

export default ErrorBoundary;
