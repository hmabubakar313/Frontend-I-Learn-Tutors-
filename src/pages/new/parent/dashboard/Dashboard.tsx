import { Box, Typography } from "@mui/material";
import PageLayout from "@/app-layout/PageLayout";
import { useAuth } from "@/contexts/AuthContext";
import LinkedStudentsDashboard from "@/pages/parent-dashboard/LinkedStudentsDashboard";

export default function Dashboard() {
  const { user } = useAuth();

  const parentId =
    (user as { profile?: { parent_id?: string }; parent_id?: string } | null)
      ?.profile?.parent_id ||
    (user as { profile?: { parent_id?: string }; parent_id?: string } | null)
      ?.parent_id ||
    user?.id;

  return (
    <PageLayout title="Parent Dashboard">
      <Box sx={{ p: 2 }}>
        <Typography fontSize={22} fontWeight={700} mb={2}>
          Linked Student Accounts
        </Typography>

        {parentId ? (
          <LinkedStudentsDashboard parentId={parentId} />
        ) : (
          <Typography color="error">
            Unable to load parent profile details.
          </Typography>
        )}
      </Box>
    </PageLayout>
  );
}
