import { Box } from "@mui/material";
import { useRouteError } from "react-router-dom";
import Button from "../Button";

export default function ErrorBoundary({
  children,
}: {
  children?: React.ReactNode;
}) {
  const error = useRouteError();
  if (error) {
    return (
      <Box sx={{ p: "20px" }}>
        <pre>{String(error)}</pre>

        <Button
          variant="contained"
          onClick={() => window.location.reload()}
          label="Reload Page"
        />
      </Box>
    );
  }

  return <>{children}</>;
}
