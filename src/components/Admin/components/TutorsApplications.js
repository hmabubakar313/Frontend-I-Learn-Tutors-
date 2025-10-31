import { CheckCircle, Eye, Filter, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "../../../hooks/use-toast";
import { BACKEND_URL } from "../../../services/api";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
// Tutor Applications Component
export const TutorApplications = ({ admin }) => {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState("all");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchApplications();
  }, [filter]);

  const fetchApplications = async () => {
    try {
      const response = await fetch(
        `${BACKEND_URL}/admin/tutor-applications?status=${filter}&admin_id=${admin.id}`,
      );
      if (response.ok) {
        const data = await response.json();
        setApplications(data.applications);
      }
    } catch (error) {
      console.error("Error fetching applications:", error);
    }
  };

  const reviewApplication = async (applicationId, decision, notes) => {
    try {
      const response = await fetch(
        `${BACKEND_URL}/admin/tutor-applications/${applicationId}/review`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            application_id: applicationId,
            admin_id: admin.id,
            decision,
            notes,
          }),
        },
      );

      if (response.ok) {
        toast({
          title: "Application Reviewed",
          description: `Application ${decision}d successfully.`,
        });
        fetchApplications();
        setSelectedApplication(null);
      }
    } catch {
      toast({
        title: "Review Failed",
        description: "Failed to review application. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Tutor Applications</h1>
        <p className="text-gray-600">Review and manage tutor applications</p>
      </div>

      {/* Filter Bar */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg"
            >
              <option value="all">All Applications</option>
              <option value="pending">Pending Review</option>
              <option value="under_review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Applications List */}
      <div className="space-y-4">
        {applications.map((app) => (
          <Card key={app.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold">
                      {app.applicant_name}
                    </h3>
                    <Badge
                      variant={
                        app.status === "pending"
                          ? "default"
                          : app.status === "approved"
                            ? "success"
                            : app.status === "rejected"
                              ? "destructive"
                              : "secondary"
                      }
                    >
                      {app.status}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-1">{app.email}</p>
                  <p className="text-sm text-gray-500 mb-2">
                    Subjects: {app.subjects_to_teach.join(", ")}
                  </p>
                  <p className="text-sm text-gray-500">
                    Experience: {app.teaching_experience_years} years | Rate: £
                    {app.hourly_rate}/hour
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedApplication(app)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Review
                  </Button>
                  {app.status === "pending" && (
                    <>
                      <Button
                        size="sm"
                        onClick={() =>
                          reviewApplication(
                            app.id,
                            "approve",
                            "Application approved",
                          )
                        }
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() =>
                          reviewApplication(
                            app.id,
                            "reject",
                            "Application rejected",
                          )
                        }
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Application Review Modal would go here */}
      {selectedApplication && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white shadow-2xl">
            <CardHeader className="bg-white">
              <CardTitle>
                Review Application - {selectedApplication.applicant_name}
              </CardTitle>
              <Button
                variant="ghost"
                onClick={() => setSelectedApplication(null)}
                className="absolute top-4 right-4"
              >
                <XCircle className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent>
              {/* Detailed application review content would go here */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold">Personal Information</h4>
                  <p>Email: {selectedApplication.email}</p>
                  <p>Phone: {selectedApplication.phone}</p>
                  <p>Address: {selectedApplication.address}</p>
                </div>
                <div>
                  <h4 className="font-semibold">Qualifications</h4>
                  <p>Highest: {selectedApplication.highest_qualification}</p>
                  <p>University: {selectedApplication.university}</p>
                  <p>
                    Subjects: {selectedApplication.subjects_to_teach.join(", ")}
                  </p>
                </div>
                <div className="flex space-x-2 mt-6">
                  <Button
                    onClick={() =>
                      reviewApplication(
                        selectedApplication.id,
                        "approve",
                        "Application approved after review",
                      )
                    }
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Approve Application
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() =>
                      reviewApplication(
                        selectedApplication.id,
                        "reject",
                        "Application rejected after review",
                      )
                    }
                  >
                    Reject Application
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
