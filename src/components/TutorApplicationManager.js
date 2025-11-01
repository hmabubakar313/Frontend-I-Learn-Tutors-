import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle,
  Clock,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Mail,
  Phone,
  Shield,
  User,
  X,
  XCircle,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const TutorApplicationManager = () => {
  const [applications, setApplications] = useState([]);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [viewingDocument, setViewingDocument] = useState(null);

  useEffect(() => {
    loadApplications();
  }, [filter]);

  const loadApplications = async () => {
    setLoading(true);
    try {
      const url =
        filter === "all"
          ? `${BACKEND_URL}/tutors/applications`
          : `${BACKEND_URL}/tutors/applications?status=${filter}`;

      const response = await fetch(url);
      const result = await response.json();

      if (result.success) {
        setApplications(result.data.applications);
      }
    } catch (error) {
      console.error("Error loading applications:", error);
    } finally {
      setLoading(false);
    }
  };

  const viewApplication = async (applicationId) => {
    try {
      const response = await fetch(
        `${BACKEND_URL}/tutors/applications/${applicationId}`,
      );
      const result = await response.json();

      if (result.success) {
        setSelectedApplication(result.data.application);
      }
    } catch (error) {
      console.error("Error loading application details:", error);
    }
  };

  const updateApplicationStatus = async (applicationId, status, notes = "") => {
    try {
      const formData = new FormData();
      formData.append("status", status);
      if (notes) formData.append("reviewer_notes", notes);

      const response = await fetch(
        `${BACKEND_URL}/tutors/applications/${applicationId}/status`,
        {
          method: "PUT",
          body: formData,
        },
      );

      const result = await response.json();

      if (result.success) {
        // Refresh applications and selected application
        loadApplications();
        if (selectedApplication && selectedApplication.id === applicationId) {
          viewApplication(applicationId);
        }
        alert(`Application ${status} successfully!`);

        // If approved, create tutor account
        if (status === "approved") {
          await createTutorAccount(selectedApplication);
        }
      }
    } catch (error) {
      console.error("Error updating application status:", error);
      alert("Error updating application status");
    }
  };

  const createTutorAccount = async (application) => {
    try {
      // Create tutor account
      const tutorData = {
        name: `${application.personalInfo.firstName} ${application.personalInfo.lastName}`,
        email: application.personalInfo.email,
        password: "TempPass123!", // Temporary password
        user_type: "tutor",
        application_id: application.id,
        subjects: application.experience.subjectsToTeach,
        key_stages: application.experience.keyStages,
        qualifications: application.qualifications,
        availability: application.availability,
      };

      const response = await fetch(`${BACKEND_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tutorData),
      });

      if (response.ok) {
        alert("Tutor account created! Temporary password: TempPass123!");
      }
    } catch (error) {
      console.error("Error creating tutor account:", error);
    }
  };

  const downloadDocument = (doc, filename) => {
    try {
      const byteCharacters = atob(doc.content);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: doc.content_type });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename || doc.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading document:", error);
      alert("Error downloading document");
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: {
        color: "bg-yellow-100 text-yellow-800",
        icon: Clock,
        text: "Pending Review",
      },
      approved: {
        color: "bg-green-100 text-green-800",
        icon: CheckCircle,
        text: "Approved",
      },
      rejected: {
        color: "bg-red-100 text-red-800",
        icon: XCircle,
        text: "Rejected",
      },
      interview: {
        color: "bg-blue-100 text-blue-800",
        icon: User,
        text: "Interview Scheduled",
      },
    };

    const config = statusConfig[status] || statusConfig.pending;
    const IconComponent = config.icon;

    return (
      <Badge className={`${config.color} flex items-center space-x-1`}>
        <IconComponent className="w-3 h-3" />
        <span>{config.text}</span>
      </Badge>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🔐 Tutor Application Management
          </h1>
          <p className="text-gray-600">
            Secure management of tutor applications and documents - Management
            Access Only
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList className="grid grid-cols-5 w-fit">
              <TabsTrigger value="all">All Applications</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="interview">Interview</TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
              <TabsTrigger value="rejected">Rejected</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Applications List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Applications ({applications.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">Loading...</div>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {applications.map((app) => (
                      <div
                        key={app.id}
                        onClick={() => viewApplication(app.id)}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          selectedApplication?.id === app.id
                            ? "bg-blue-50 border-blue-300"
                            : "hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-sm">
                            {app.personalInfo.firstName}{" "}
                            {app.personalInfo.lastName}
                          </h4>
                          {getStatusBadge(app.review_status)}
                        </div>
                        <p className="text-xs text-gray-500 mb-1">
                          {app.personalInfo.email}
                        </p>
                        <p className="text-xs text-gray-400">
                          Applied: {formatDate(app.submitted_at)}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {app.experience.subjectsToTeach
                            .slice(0, 2)
                            .map((subject) => (
                              <Badge
                                key={subject}
                                variant="outline"
                                className="text-xs"
                              >
                                {subject}
                              </Badge>
                            ))}
                          {app.experience.subjectsToTeach.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{app.experience.subjectsToTeach.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Application Details */}
          <div className="lg:col-span-2">
            {selectedApplication ? (
              <div className="space-y-6">
                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center">
                        <User className="w-5 h-5 mr-2" />
                        Personal Information
                      </div>
                      {getStatusBadge(selectedApplication.review_status)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Name
                        </label>
                        <p className="text-sm">
                          {selectedApplication.personalInfo.firstName}{" "}
                          {selectedApplication.personalInfo.lastName}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Email
                        </label>
                        <p className="text-sm flex items-center">
                          <Mail className="w-4 h-4 mr-1" />
                          {selectedApplication.personalInfo.email}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Phone
                        </label>
                        <p className="text-sm flex items-center">
                          <Phone className="w-4 h-4 mr-1" />
                          {selectedApplication.personalInfo.phone}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Address
                        </label>
                        <p className="text-sm">
                          {selectedApplication.personalInfo.address},{" "}
                          {selectedApplication.personalInfo.city},{" "}
                          {selectedApplication.personalInfo.postcode}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Qualifications */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <GraduationCap className="w-5 h-5 mr-2" />
                      Qualifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Degree
                        </label>
                        <p className="text-sm">
                          {selectedApplication.qualifications.degree}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          University
                        </label>
                        <p className="text-sm">
                          {selectedApplication.qualifications.university}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Graduation Year
                        </label>
                        <p className="text-sm">
                          {selectedApplication.qualifications.graduationYear}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          DBS Check
                        </label>
                        <p className="text-sm flex items-center">
                          <Shield className="w-4 h-4 mr-1" />
                          {selectedApplication.qualifications.dbsCheck
                            ? "Yes"
                            : "No"}
                        </p>
                      </div>
                    </div>
                    {selectedApplication.qualifications
                      .teachingQualifications && (
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Teaching Qualifications
                        </label>
                        <p className="text-sm bg-gray-50 p-2 rounded">
                          {
                            selectedApplication.qualifications
                              .teachingQualifications
                          }
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Documents - SECURE VIEWING */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <FileText className="w-5 h-5 mr-2" />
                      Documents (Management Only)
                      <AlertCircle className="w-4 h-4 ml-2 text-orange-500" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                      <p className="text-red-700 text-sm font-medium flex items-center">
                        <Shield className="w-4 h-4 mr-2" />
                        CONFIDENTIAL: These documents are only accessible to I
                        Learn Tutors management
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(selectedApplication.documents || {}).map(
                        ([docType, doc]) => (
                          <div key={docType} className="border rounded-lg p-3">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium text-sm capitalize">
                                {docType.replace(/([A-Z])/g, " $1").trim()}
                              </h4>
                              <Badge variant="outline">
                                {doc.content_type}
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-500 mb-3">
                              {doc.filename} ({(doc.size / 1024).toFixed(1)} KB)
                            </p>
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  downloadDocument(doc, doc.filename)
                                }
                                className="flex items-center"
                              >
                                <Download className="w-3 h-3 mr-1" />
                                Download
                              </Button>
                            </div>
                          </div>
                        ),
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <Card>
                  <CardHeader>
                    <CardTitle>Application Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-3">
                      {selectedApplication.review_status === "pending" && (
                        <>
                          <Button
                            onClick={() =>
                              updateApplicationStatus(
                                selectedApplication.id,
                                "approved",
                              )
                            }
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <Check className="w-4 h-4 mr-2" />
                            Approve & Create Account
                          </Button>
                          <Button
                            onClick={() =>
                              updateApplicationStatus(
                                selectedApplication.id,
                                "interview",
                              )
                            }
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                          >
                            <Calendar className="w-4 h-4 mr-2" />
                            Schedule Interview
                          </Button>
                          <Button
                            onClick={() => {
                              const notes = prompt(
                                "Rejection reason (optional):",
                              );
                              updateApplicationStatus(
                                selectedApplication.id,
                                "rejected",
                                notes || "",
                              );
                            }}
                            variant="destructive"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </>
                      )}

                      {selectedApplication.review_status === "interview" && (
                        <>
                          <Button
                            onClick={() =>
                              updateApplicationStatus(
                                selectedApplication.id,
                                "approved",
                              )
                            }
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <Check className="w-4 h-4 mr-2" />
                            Approve After Interview
                          </Button>
                          <Button
                            onClick={() => {
                              const notes = prompt(
                                "Rejection reason (optional):",
                              );
                              updateApplicationStatus(
                                selectedApplication.id,
                                "rejected",
                                notes || "",
                              );
                            }}
                            variant="destructive"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Reject After Interview
                          </Button>
                        </>
                      )}

                      {selectedApplication.review_status === "approved" && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <p className="text-green-700 font-medium">
                            ✅ Application Approved
                          </p>
                          <p className="text-green-600 text-sm">
                            Tutor account has been created
                          </p>
                        </div>
                      )}
                    </div>

                    {selectedApplication.reviewer_notes && (
                      <div className="mt-4 bg-gray-50 border rounded-lg p-3">
                        <h4 className="font-medium text-sm mb-2">
                          Reviewer Notes:
                        </h4>
                        <p className="text-sm text-gray-700">
                          {selectedApplication.reviewer_notes}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-12">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Select an Application
                  </h3>
                  <p className="text-gray-500">
                    Choose an application from the list to view details and
                    manage documents
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorApplicationManager;
