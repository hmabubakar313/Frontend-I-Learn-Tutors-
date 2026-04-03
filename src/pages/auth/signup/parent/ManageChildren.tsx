import { Delete as DeleteIcon } from "@mui/icons-material";
import {
  Box,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Button as MuiButton,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import {
  parseApiError,
  useRemoveChildFromDraft,
} from "@/hooks/useParentRegistration";
import type { DraftExistingStudent } from "@/types/parent";
import { signupPath } from "../path";

interface ManageChildrenProps {
  draftId: string | null;
  linkedStudents: DraftExistingStudent[];
  onChildRemoved: (studentUserId: string) => void;
}

export default function ManageChildren({
  draftId,
  linkedStudents,
  onChildRemoved,
}: ManageChildrenProps) {
  const { t } = useTranslation(["common", "parent-signup"]);
  const { toast } = useToast();
  const navigate = useNavigate();

  const [childToDelete, setChildToDelete] =
    useState<DraftExistingStudent | null>(null);
  const { mutate: removeChild, loading: removingChild } =
    useRemoveChildFromDraft();

  const handleStartFullChildSignup = () => {
    if (!draftId) {
      toast({
        title: "Draft Missing",
        description: "Please complete parent account details first.",
        variant: "destructive",
      });
      return;
    }

    navigate(
      `/${signupPath.main}/${signupPath.parent}/${signupPath.student}/create`,
      {
        state: {
          fromParentSignup: true,
          draftId,
        },
      },
    );
  };

  const handleConfirmRemove = async () => {
    if (!draftId || !childToDelete) return;

    try {
      await removeChild(draftId, childToDelete.user_id);
      onChildRemoved(childToDelete.user_id);
      setChildToDelete(null);
      toast({
        title: "Child Removed",
        description: `${childToDelete.username} was removed from this draft.`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Remove Failed",
        description: parseApiError(error),
        variant: "destructive",
      });
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Card sx={{ p: 2 }}>
        <Typography variant="h6" mb={1}>
          Register a New Child Student
        </Typography>
        <Typography variant="body2" color="#6C717A" mb={2}>
          Complete the full student signup screen for your child. After
          submission, the child account will be linked automatically and you
          will return to parent registration.
        </Typography>
        <MuiButton variant="contained" onClick={handleStartFullChildSignup}>
          Open Full Student Signup
        </MuiButton>
      </Card>

      {linkedStudents.length > 0 && (
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" mb={1}>
            {t("parent-signup:linked.children.label")} ({linkedStudents.length})
          </Typography>
          <List>
            {linkedStudents.map((student) => (
              <ListItem
                key={student.user_id}
                secondaryAction={
                  <IconButton
                    onClick={() => setChildToDelete(student)}
                    disabled={removingChild}
                  >
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={student.username}
                  secondary={`${student.email || "managed account"} • ${student.stage?.label || "-"}`}
                />
              </ListItem>
            ))}
          </List>
        </Card>
      )}

      <Dialog open={!!childToDelete} onClose={() => setChildToDelete(null)}>
        <DialogTitle>Remove Child</DialogTitle>
        <DialogContent>
          <Typography>
            Remove <strong>{childToDelete?.username}</strong> from this draft?
            Their account will remain active.
          </Typography>
        </DialogContent>
        <DialogActions>
          <MuiButton
            onClick={() => setChildToDelete(null)}
            disabled={removingChild}
          >
            Cancel
          </MuiButton>
          <MuiButton
            onClick={handleConfirmRemove}
            color="error"
            disabled={removingChild}
          >
            {removingChild ? "Removing..." : "Remove"}
          </MuiButton>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
