import {
  Alert,
  Box,
  Card,
  CircularProgress,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "@/components/new/Button";
import { useToast } from "@/hooks/use-toast";
import { useVerifyStudentLink, parseApiError } from "@/hooks/useParentRegistration";

/**
 * VerifyParentLink - Page for verifying parent-student link via email token
 * Route: /verify-parent-link/:token
 */
export default function VerifyParentLink() {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  const { mutate: verifyLink, loading, error } = useVerifyStudentLink();
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (!token) {
      toast({
        title: "Invalid Link",
        description: "No verification token provided.",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }

    // Auto-verify on mount
    handleVerify();
  }, [token]);

  const handleVerify = async () => {
    if (!token) return;

    try {
      const result = await verifyLink(token);
      setVerified(true);
      toast({
        title: "Success!",
        description: `${result.student_name} has been linked to your parent account!`,
        variant: "default",
      });

      // Redirect to dashboard after 2 seconds
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (err) {
      const errorMsg = parseApiError(err);
      toast({
        title: "Verification Failed",
        description: errorMsg,
        variant: "destructive",
      });
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        bgcolor: "#f5f5f5",
      }}
    >
      <Card sx={{ p: 4, maxWidth: 500, textAlign: "center" }}>
        {loading && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <CircularProgress sx={{ mx: "auto" }} />
            <Typography variant="h6">Verifying your link...</Typography>
          </Box>
        )}

        {verified && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography variant="h5" color="success.main">
              ✓ Link Verified!
            </Typography>
            <Typography variant="body2">
              Your student has been successfully linked to your parent account.
              Redirecting to dashboard...
            </Typography>
          </Box>
        )}

        {error && !loading && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Alert severity="error">{error}</Alert>
            <Typography variant="body2">
              This link may have expired or already been used. Please try linking again
              from your parent dashboard.
            </Typography>
            <Button
              label="Go to Login"
              variant="contained"
              onClick={() => navigate("/login")}
            />
          </Box>
        )}

        {!loading && !verified && !error && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography variant="h6">Verify Parent Link</Typography>
            <Button
              label="Verify Link"
              variant="contained"
              onClick={handleVerify}
            />
          </Box>
        )}
      </Card>
    </Box>
  );
}
