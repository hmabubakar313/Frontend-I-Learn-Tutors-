import { Delete as DeleteIcon } from "@mui/icons-material";
import {
  Alert,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  ListItemText,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import Button from "@/components/new/Button";
import { useToast } from "@/hooks/use-toast";
import {
  parseApiError,
  useGetParentStudentsDashboardStatus,
  useLinkStudent,
  useUnlinkStudent,
} from "@/hooks/useParentRegistration";

interface LinkedStudentsProps {
  parentId: string;
}

/**
 * LinkedStudentsDashboard - Manage linked students for parent
 * Shows:
 * - List of linked students
 * - Link new student by email
 * - Unlink student with confirmation
 */
export default function LinkedStudentsDashboard({
  parentId,
}: LinkedStudentsProps) {
  const { toast } = useToast();

  // State
  const [showLinkForm, setShowLinkForm] = useState(false);
  const [linkEmail, setLinkEmail] = useState("");
  const [studentToUnlink, setStudentToUnlink] = useState<string | null>(null);

  // Hooks
  const {
    query: getStudentsDashboardStatus,
    data: studentsData,
    loading: fetching,
  } = useGetParentStudentsDashboardStatus();
  const {
    mutate: linkStudent,
    loading: linking,
    error: linkError,
  } = useLinkStudent();
  const {
    mutate: unlinkStudent,
    loading: unlinking,
    error: unlinkError,
  } = useUnlinkStudent();

  // Load students on mount
  useEffect(() => {
    getStudentsDashboardStatus(parentId);
  }, [parentId, getStudentsDashboardStatus]);

  /**
   * Submit link student form
   */
  const handleLinkStudent = async () => {
    if (!linkEmail.trim()) {
      toast({
        title: "Error",
        description: "Please enter a student email.",
        variant: "destructive",
      });
      return;
    }

    try {
      await linkStudent({
        parent_id: parentId,
        student_email: linkEmail,
      });

      toast({
        title: "Success!",
        description: `Verification email sent to ${linkEmail}. They will receive instructions to confirm the link.`,
        variant: "default",
      });

      setLinkEmail("");
      setShowLinkForm(false);
    } catch (err) {
      const errorMsg = parseApiError(err);
      toast({
        title: "Error",
        description: errorMsg,
        variant: "destructive",
      });
    }
  };

  /**
   * Confirm and unlink student
   */
  const handleConfirmUnlink = async () => {
    if (!studentToUnlink) return;

    try {
      await unlinkStudent(parentId, studentToUnlink);

      toast({
        title: "Removed",
        description: "Student has been unlinked from your account.",
        variant: "default",
      });

      // Refresh student list
      getStudentsDashboardStatus(parentId);
      setStudentToUnlink(null);
    } catch (err) {
      const errorMsg = parseApiError(err);
      toast({
        title: "Error",
        description: errorMsg,
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h6">Linked Students</Typography>
          <Button
            label="Link New Student"
            variant="contained"
            onClick={() => setShowLinkForm(true)}
            disabled={linking}
          />
        </Box>

        {/* Error Alerts */}
        {linkError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {linkError}
          </Alert>
        )}
        {unlinkError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {unlinkError}
          </Alert>
        )}

        {/* Loading State */}
        {fetching && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
            <CircularProgress />
          </Box>
        )}

        {/* Students List */}
        {!fetching && studentsData && studentsData.students.length > 0 && (
          <List>
            {studentsData.students.map((student) => (
              <ListItem
                key={student.user_id}
                secondaryAction={
                  <IconButton
                    edge="end"
                    onClick={() => setStudentToUnlink(student.user_id)}
                    disabled={unlinking}
                    title="Unlink student"
                  >
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={student.name}
                  secondary={`${student.stage?.label || "N/A"} • ${student.email} • ${student.subscription_status} • ${student.account_status}`}
                />
              </ListItem>
            ))}
          </List>
        )}

        {!fetching && studentsData?.summary && (
          <Box
            sx={{
              mt: 2,
              border: "1px solid #E7E7E7",
              borderRadius: "12px",
              p: 2,
              display: "grid",
              gap: 0.5,
            }}
          >
            <Typography fontWeight={700}>Summary</Typography>
            <Typography variant="body2">
              Total linked: {studentsData.summary.total_linked}
            </Typography>
            <Typography variant="body2">
              Active accounts: {studentsData.summary.active_accounts}
            </Typography>
            <Typography variant="body2">
              Trial accounts: {studentsData.summary.trial_accounts}
            </Typography>
            <Typography variant="body2">
              Expired trials: {studentsData.summary.expired_trials}
            </Typography>
            <Typography variant="body2">
              Managed accounts: {studentsData.summary.managed_accounts}
            </Typography>
          </Box>
        )}

        {/* Empty State */}
        {!fetching && studentsData && studentsData.students.length === 0 && (
          <Box sx={{ py: 3, textAlign: "center" }}>
            <Typography variant="body2" color="textSecondary">
              No linked students yet. Link an existing student or add a new one.
            </Typography>
          </Box>
        )}
      </CardContent>

      {/* Link Student Form Dialog */}
      <Dialog open={showLinkForm} onClose={() => setShowLinkForm(false)}>
        <DialogTitle>Link Existing Student</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography variant="body2">
              Enter the email address of the student you want to link to your
              account. They will receive a verification email.
            </Typography>
            <TextField
              label="Student Email"
              type="email"
              fullWidth
              value={linkEmail}
              onChange={(e) => setLinkEmail(e.target.value)}
              disabled={linking}
              placeholder="student@example.com"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            label="Cancel"
            variant="outlined"
            onClick={() => setShowLinkForm(false)}
            disabled={linking}
          />
          <Button
            label="Send Link"
            variant="contained"
            onClick={handleLinkStudent}
            isLoading={linking}
            disabled={!linkEmail.trim()}
          />
        </DialogActions>
      </Dialog>

      {/* Unlink Confirmation Dialog */}
      <Dialog open={!!studentToUnlink} onClose={() => setStudentToUnlink(null)}>
        <DialogTitle>Unlink Student</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to unlink this student from your account? They
            will no longer appear in your student list, but their account will
            remain active.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            label="Cancel"
            variant="outlined"
            onClick={() => setStudentToUnlink(null)}
            disabled={unlinking}
          />
          <Button
            label="Unlink"
            variant="contained"
            color="error"
            onClick={handleConfirmUnlink}
            isLoading={unlinking}
          />
        </DialogActions>
      </Dialog>
    </Card>
  );
}
