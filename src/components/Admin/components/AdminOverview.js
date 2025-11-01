import {
  AlertCircle,
  Badge,
  Cake,
  Calendar,
  CheckCircle,
  ChevronLeft,
  Clock,
  Eye,
  FileText,
  GraduationCap,
  Star,
  UserCheck,
  Users,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import api from "../../../services/api";
import { Button } from "../../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";

export function AdminOverview() {
  const [currentView, setCurrentView] = useState("overview");
  const [stats, setStats] = useState(null);
  const [verifications, setVerifications] = useState([]);
  const [selectedVerification, setSelectedVerification] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: "all",
    userType: "all",
    page: 1,
    limit: 10,
  });
  const [adminNotes, setAdminNotes] = useState("");

  useEffect(() => {
    loadData();
  }, [filters]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsData, verificationsData] = await Promise.all([
        api.verification.stats(),
        api.verification.list(
          filters.status === "all" ? null : filters.status,
          filters.userType === "all" ? null : filters.userType,
          filters.page,
          filters.limit
        ),
      ]);
      setStats(statsData);
      setVerifications(verificationsData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (profileId) => {
    try {
      const details = await api.verification.detail(profileId);
      setSelectedVerification(details);
      setAdminNotes(details.admin_notes || "");
      setCurrentView("detail");
    } catch (error) {
      console.error("Error loading details:", error);
    }
  };

  const handleStatusUpdate = async (status) => {
    if (!selectedVerification) return;
    try {
      const payload = {
        profile_id: selectedVerification.profile_id,
        // clerk_user_id: selectedVerification.clerk_user_id,
        status,
        admin_notes: adminNotes,
      };
      await api.verification.updateStatus(payload);

      // If approved, set Clerk public metadata role
      if (
        status === "approved" &&
        selectedVerification.clerk_user_id &&
        selectedVerification.user_type
      ) {
        try {
          await api.clerk.setPublicMetadata(
            selectedVerification.clerk_user_id,
            {
              role: selectedVerification.user_type,
            }
          );
        } catch (err) {
          console.error("Error setting Clerk public metadata:", err);
        }
      }

      // Refresh data and go back to list
      await loadData();
      setCurrentView("overview");
      setSelectedVerification(null);
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "approved":
        return "bg-green-100 text-green-800 border-green-200";
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200";
      case "under_review":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getUserTypeColor = (type) => {
    switch (type) {
      case "student":
        return "bg-blue-100 text-blue-800";
      case "tutor":
        return "bg-purple-100 text-purple-800";
      case "parent":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              {currentView !== "overview" && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentView("overview")}
                  className="mr-4 hover:bg-gray-100"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
              )}
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                {currentView === "overview"
                  ? "Verification Dashboard"
                  : "Verification Details"}
              </h1>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-indigo-50 text-indigo-700">
                Admin Panel
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentView === "overview" ? (
          <OverviewView
            stats={stats}
            verifications={verifications}
            filters={filters}
            setFilters={setFilters}
            onViewDetails={handleViewDetails}
            getStatusColor={getStatusColor}
            getUserTypeColor={getUserTypeColor}
            formatDate={formatDate}
          />
        ) : (
          <DetailView
            verification={selectedVerification}
            adminNotes={adminNotes}
            setAdminNotes={setAdminNotes}
            onStatusUpdate={handleStatusUpdate}
            getStatusColor={getStatusColor}
            getUserTypeColor={getUserTypeColor}
            formatDate={formatDate}
          />
        )}
      </div>
    </div>
  );
}

const OverviewView = ({
  stats,
  verifications,
  filters,
  setFilters,
  onViewDetails,
  getStatusColor,
  getUserTypeColor,
  formatDate,
}) => (
  <>
    {/* Stats Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200 hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-700">
                Pending Reviews
              </p>
              <p className="text-3xl font-bold text-yellow-600">
                {stats?.pending_count || 0}
              </p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700">Approved</p>
              <p className="text-3xl font-bold text-green-600">
                {stats?.approved_count || 0}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200 hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700">Total Users</p>
              <p className="text-3xl font-bold text-blue-600">
                {stats?.total_verifications || 0}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200 hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-700">
                Recent Submissions
              </p>
              <p className="text-3xl font-bold text-purple-600">
                {stats?.recent_submissions || 0}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    {/* User Type Breakdown */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <Card className="hover:shadow-lg transition-shadow">
        <CardContent className="p-6 text-center">
          <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-blue-600">
            {stats?.student_count || 0}
          </p>
          <p className="text-sm text-gray-600">Students</p>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow">
        <CardContent className="p-6 text-center">
          <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <UserCheck className="w-6 h-6 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-purple-600">
            {stats?.tutor_count || 0}
          </p>
          <p className="text-sm text-gray-600">Tutors</p>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow">
        <CardContent className="p-6 text-center">
          <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-green-600">
            {stats?.parent_count || 0}
          </p>
          <p className="text-sm text-gray-600">Parents</p>
        </CardContent>
      </Card>
    </div>

    {/* Filters */}
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label
              htmlFor="status-filter"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Status Filter
            </label>
            <select
              value={filters.status}
              onChange={(e) =>
                setFilters({ ...filters, status: e.target.value, page: 1 })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="under_review">Under Review</option>
            </select>
          </div>

          <div className="flex-1">
            <label
              htmlFor="user-type-filter"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              User Type Filter
            </label>
            <select
              value={filters.userType}
              onChange={(e) =>
                setFilters({ ...filters, userType: e.target.value, page: 1 })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="all">All Types</option>
              <option value="student">Students</option>
              <option value="tutor">Tutors</option>
              <option value="parent">Parents</option>
            </select>
          </div>
        </div>
      </CardContent>
    </Card>

    {/* Verifications List */}
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <FileText className="w-5 h-5 mr-2" />
          Verification Requests
        </CardTitle>
        <CardDescription>
          Review and manage user verification requests
        </CardDescription>
      </CardHeader>
      <CardContent>
        {verifications.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">No verification requests found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {verifications.map((verification) => (
              <div
                key={verification.profile_id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="bg-indigo-100 w-10 h-10 rounded-full flex items-center justify-center">
                        <UserCheck className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {verification.email}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge
                            className={`text-xs ${getUserTypeColor(
                              verification.user_type
                            )}`}
                          >
                            {verification.user_type}
                          </Badge>
                          <Badge
                            className={`text-xs border ${getStatusColor(
                              verification.verification_status
                            )}`}
                          >
                            {verification.verification_status}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(verification.submitted_at)}
                      </span>
                      <span className="flex items-center">
                        <FileText className="w-4 h-4 mr-1" />
                        {verification.documents_count || 0} documents
                      </span>
                      {verification.references_count && (
                        <span className="flex items-center">
                          <Star className="w-4 h-4 mr-1" />
                          {verification.references_count} references
                        </span>
                      )}
                    </div>
                  </div>

                  <Button
                    onClick={() => onViewDetails(verification.profile_id)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition-colors"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Review
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  </>
);

const DetailView = ({
  verification,
  adminNotes,
  setAdminNotes,
  onStatusUpdate,
  // getStatusColor,
  getUserTypeColor,
  formatDate,
}) => {
  if (!verification) return null;

  const {
    personal_info,
    user_classification,
    tutor_qualifications,
    selfie,
    cv,
    references,
  } = verification;

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                {personal_info?.firstName} {personal_info?.lastName}
              </h2>
              <div className="flex flex-wrap items-center gap-3">
                <Badge
                  className={`${getUserTypeColor(
                    verification.user_type
                  )} text-sm`}
                >
                  {verification.user_type}
                </Badge>
                <Badge
                  className={`border-2 border-white text-white bg-transparent text-sm`}
                >
                  {verification.verification_status}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <p className="text-indigo-100">Submitted</p>
              <p className="font-semibold">
                {formatDate(verification.submitted_at)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserCheck className="w-5 h-5 mr-2" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-gray-500"
                  >
                    Email
                  </label>
                  <div className="flex items-center mt-1">
                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="text-gray-900">
                      {personal_info?.email}
                    </span>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="text-sm font-medium text-gray-500"
                  >
                    Phone
                  </label>
                  <div className="flex items-center mt-1">
                    <Phone className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="text-gray-900">
                      {personal_info?.phone}
                    </span>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="location"
                    className="text-sm font-medium text-gray-500"
                  >
                    Location
                  </label>
                  <div className="flex items-center mt-1">
                    <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="text-gray-900">
                      {personal_info?.city}, {personal_info?.country}
                    </span>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="date-of-birth"
                    className="text-sm font-medium text-gray-500"
                  >
                    Date of Birth
                  </label>
                  <div className="flex items-center mt-1">
                    <Cake className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="text-gray-900">
                      {new Date(
                        personal_info?.dateOfBirth
                      ).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Classification */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <GraduationCap className="w-5 h-5 mr-2" />
                User Classification
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="user-type"
                    className="text-sm font-medium text-gray-500"
                  >
                    User Type
                  </label>
                  <Badge
                    className={`mt-1 ${getUserTypeColor(
                      user_classification?.userType
                    )}`}
                  >
                    {user_classification?.userType}
                  </Badge>
                </div>
                {user_classification?.gradeLevel && (
                  <div>
                    <label
                      htmlFor="grade-level"
                      className="text-sm font-medium text-gray-500"
                    >
                      Grade Level
                    </label>
                    <p className="mt-1 text-gray-900">
                      {user_classification.gradeLevel}
                    </p>
                  </div>
                )}
                {user_classification?.experienceLevel && (
                  <div>
                    <label
                      htmlFor="experience-level"
                      className="text-sm font-medium text-gray-500"
                    >
                      Experience Level
                    </label>
                    <p className="mt-1 text-gray-900">
                      {user_classification.experienceLevel}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Tutor Qualifications (if tutor) */}
          {tutor_qualifications && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-5 h-5 mr-2" />
                  Tutor Qualifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="whitespace-pre-wrap text-gray-900">
                  {JSON.stringify(tutor_qualifications, null, 2)}
                </pre>
              </CardContent>
            </Card>
          )}

          {/* Admin Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="w-5 h-5 mr-2" />
                Admin Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Add your notes about this verification..."
                className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
              />
            </CardContent>
          </Card>
        </div>

        {/* Documents & Actions */}
        <div className="space-y-6">
          {/* Documents */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Documents
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selfie && (
                <div className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">
                      Selfie Photo
                    </span>
                    <div className="flex gap-2">
                      <a
                        href={`data:${selfie.file_type};base64,${selfie.file_data}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        download={selfie.filename}
                      >
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </a>
                    </div>
                  </div>
                  <div className="flex flex-col items-center mb-2">
                    {selfie?.file_type?.startsWith("image") && (
                      <img
                        src={`data:${selfie.file_type};base64,${selfie.file_data}`}
                        alt="Selfie Preview"
                        className="rounded-lg max-h-48 object-contain border mb-2"
                      />
                    )}
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>{selfie.filename}</p>
                    <p>{(selfie.file_size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
              )}

              {cv && (
                <div className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">CV/Resume</span>
                    <Button size="sm" variant="outline">
                      <Download className="w-4 h-4 mr-1" />
                      View
                    </Button>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>{cv.filename}</p>
                    <p>{(cv.file_size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
              )}

              {references && references.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-900">References</h4>
                  {references.map((ref, index) => (
                    <div
                      key={index}
                      className="p-3 border border-gray-200 rounded-lg"
                    >
                      <p className="font-medium">{ref.name}</p>
                      <p className="text-sm text-gray-600">{ref.email}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                onClick={() => onStatusUpdate("approved")}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve
              </Button>
              <Button
                onClick={() => onStatusUpdate("rejected")}
                className="w-full bg-red-600 hover:bg-red-700 text-white"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Reject
              </Button>
              <Button
                onClick={() => onStatusUpdate("under_review")}
                variant="outline"
                className="w-full border-blue-300 text-blue-700 hover:bg-blue-50"
              >
                <AlertCircle className="w-4 h-4 mr-2" />
                Mark Under Review
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
