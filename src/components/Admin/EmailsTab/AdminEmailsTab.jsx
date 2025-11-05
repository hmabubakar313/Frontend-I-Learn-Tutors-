import {
  AlertCircle,
  BarChart3,
  CheckCircle,
  Eye,
  Loader2,
  Mail,
  Send,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import api from "../../../services/api";
import PageLayout from "@/app-layout/PageLayout";
import { buildFullEmailHtml, RichTextEditor } from "./email-utils";

const AdminEmailTab = () => {
  const [activeSection, setActiveSection] = useState("compose");
  const [stats, setStats] = useState(null);
  const [previewUsers, setPreviewUsers] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [responseData, setResponseData] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Form state
  const [emailForm, setEmailForm] = useState({
    userType: "all",
    subject: "",
    htmlContent: "", 
    senderName: "I Learn Tutors",
    personEmail: "",
    bannerText: "", 
  });

  // Load stats on component mount
  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await api.adminEmailSending.emailsStats();
      setStats(response);
    } catch (err) {
      setError("Failed to load email statistics");
      console.error("Stats error:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPreviewUsers = async (userType) => {
    try {
      setLoading(true);
      const response = await api.adminEmailSending.previewEmailsUsers(userType);
      setPreviewUsers(response);
    } catch (err) {
      setError("Failed to load preview users");
      console.error("Preview error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendEmail = async () => {
    if (!emailForm.subject.trim() || !emailForm.htmlContent.trim()) {
      setError("Subject and content are required");
      return;
    }
    if (emailForm.userType === "person" && !emailForm.personEmail.trim()) {
      setError("Please provide the person's email address");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");
      setResponseData(null);
      setShowDetails(false);

      // full HTML including header/banner/footer for sending
      const fullHtml = buildFullEmailHtml(
        emailForm.bannerText,
        emailForm.htmlContent,
        emailForm.senderName,
        emailForm.subject,
      );

      const apiResp = await api.adminEmailSending.sendEmails({
        user_type: emailForm.userType,
        subject: emailForm.subject,
        html_content: fullHtml,
        sender_name: emailForm.senderName,
        ...(emailForm.userType === "person" && {
          person_email: emailForm.personEmail,
        }),
      });

      setResponseData(apiResp);

      if (apiResp) {
        if (apiResp.success === true) {
          const msg = apiResp.message
            ? apiResp.message
            : apiResp.summary
            ? `Bulk email campaign completed for ${apiResp.summary.user_type || emailForm.userType}`
            : `Emails sent successfully`;
          setSuccess(msg);
        } else if (apiResp.success === false) {
          const errMsg = apiResp.error || apiResp.message || "Unknown error from email service";
          setError(errMsg);
        } else {
          setSuccess("Emails sent (response received)");
        }
      } else {
        setSuccess("Emails sent successfully!");
      }
      // Reset form
      setEmailForm({
        userType: "all",
        subject: "",
        htmlContent: "",
        senderName: "I Learn Tutors",
        personEmail: "",
        bannerText: "",
      });
    } catch (err) {
      const parsed = err && err.response ? err.response : err;
      const messageFromErr = (parsed && (parsed.detail || parsed.error || parsed.message)) || err.message || "Failed to send emails";
      setError(messageFromErr);
      setResponseData(parsed || { error: String(err) });
      console.error("Send email error:", err);
    } finally {
      setLoading(false);
    }
  };

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const userTypeOptions = [
    { value: "all", label: "All Users", color: "bg-blue-500" },
    { value: "student", label: "Students", color: "bg-green-500" },
    { value: "tutor", label: "Tutors", color: "bg-purple-500" },
    { value: "parent", label: "Parents", color: "bg-orange-500" },
    { value: "person", label: "Person", color: "bg-pink-500" },
  ];

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <PageLayout title="Email Management">
      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="flex space-x-1 p-1">
          {[
            { id: "compose", label: "Compose Email", icon: Mail },
            { id: "stats", label: "Statistics", icon: BarChart3 },
            { id: "preview", label: "Preview Users", icon: Eye },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveSection(tab.id);
                clearMessages();
              }}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-colors ${
                activeSection === tab.id
                  ? "bg-blue-500 text-white"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Alert Messages */}
        {(error || success) && (
          <div
            className={`mb-6 p-4 rounded-lg border ${
              error
                ? "bg-red-50 border-red-200 text-red-800"
                : "bg-green-50 border-green-200 text-green-800"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {error ? (
                  <AlertCircle className="w-5 h-5" />
                ) : (
                  <CheckCircle className="w-5 h-5" />
                )}
                <div>
                  <div className="font-medium">{error || success}</div>
                  {responseData && responseData.summary && (
                    <div className="text-sm text-gray-700 mt-1">
                      {`Summary: ${responseData.summary.success_rate_percentage ?? responseData.summary.success_rate ?? ''}% success — ${responseData.summary.successful_sends ?? ''}/${responseData.summary.total_users ?? ''} sent`}
                    </div>
                  )}
                  {/* For single-person sends: mailjet status/message */}
                  {responseData && responseData.mailjet_status && (
                    <div className="text-sm text-gray-700 mt-1">{`Mail service status: ${responseData.mailjet_status}`}</div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-3">
                {responseData && (
                  <button
                    onClick={() => setShowDetails(!showDetails)}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {showDetails ? "Hide Details" : "View Details"}
                  </button>
                )}
                <button
                  onClick={clearMessages}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {showDetails && responseData && (
              <div className="mt-4 bg-white p-3 border border-gray-200 rounded text-xs text-gray-800 overflow-x-auto">
                <pre className="whitespace-pre-wrap">{JSON.stringify(responseData, null, 2)}</pre>
              </div>
            )}
          </div>
        )}

        {/* Content Sections */}
        {activeSection === "compose" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Compose Email
            </h2>

            <div className="space-y-6">
              {/* User Type Selection */}
              <div>
                <label
                  htmlFor="select-recipients"
                  className="block text-sm font-medium text-gray-700 mb-3"
                >
                  Select Recipients
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {userTypeOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() =>
                        setEmailForm({ ...emailForm, userType: option.value })
                      }
                      className={`p-4 rounded-lg border-2 transition-all ${
                        emailForm.userType === option.value
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full ${option.color} mx-auto mb-2`}
                      >
                        <Users className="w-5 h-5 text-white m-1.5" />
                      </div>
                      <p className="font-medium text-sm">{option.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Person Email Field */}
              {emailForm.userType === "person" && (
                <div>
                  <label
                    htmlFor="email-address"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Person's Email Address
                  </label>
                  <input
                    type="email"
                    value={emailForm.personEmail}
                    onChange={(e) =>
                      setEmailForm({
                        ...emailForm,
                        personEmail: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter the person's email address"
                    required
                  />
                </div>
              )}

              {/* Sender Name */}
              <div>
                <label
                  htmlFor="sender-name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Sender Name
                </label>
                <input
                  type="text"
                  value={emailForm.senderName}
                  onChange={(e) =>
                    setEmailForm({ ...emailForm, senderName: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter sender name"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject-line"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Subject Line
                </label>
                <input
                  type="text"
                  value={emailForm.subject}
                  onChange={(e) =>
                    setEmailForm({ ...emailForm, subject: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter email subject"
                />
              </div>

              {/* HTML Content */}
              {/* Banner Text */}
              <div>
                <label
                  htmlFor="banner-text"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Banner Text (Title)
                </label>
                <input
                  type="text"
                  value={emailForm.bannerText}
                  onChange={(e) =>
                    setEmailForm({ ...emailForm, bannerText: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter banner/title text for the email"
                />
              </div>

              {/* HTML Content (Rich Text Editor) */}
              <div>
                <label
                  htmlFor="email-content"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email Content (Rich Text)
                </label>
                <div className="w-full">
                  <RichTextEditor
                    value={emailForm.htmlContent}
                    onChange={(value) =>
                      setEmailForm({ ...emailForm, htmlContent: value })
                    }
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Use the editor toolbar to format the email (bold, color, lists,
                  links, etc.). Content will be embedded into the email template
                  and shown in the live preview below.
                </p>
              </div>

              {/* Preview */}
              {/* Preview */}
              {emailForm.htmlContent && (
                <div>
                  <label
                    htmlFor="live-preview"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Live Preview
                  </label>
                  <div className="border border-gray-300 rounded-md bg-gray-50 max-h-[700px] overflow-y-auto text-sm">
                    {/* full HTML email with header, banner, body and footer */}
                    <div
                      className="w-full"
                      dangerouslySetInnerHTML={{
                        __html: buildFullEmailHtml(
                          emailForm.bannerText,
                          emailForm.htmlContent,
                          emailForm.senderName,
                          emailForm.subject,
                        ),
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Send Button */}
              <div className="flex justify-end">
                <button
                  onClick={handleSendEmail}
                  disabled={
                    loading ||
                    !emailForm.subject.trim() ||
                    !emailForm.htmlContent.trim() ||
                    (emailForm.userType === "person" &&
                      !emailForm.personEmail.trim())
                  }
                  className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                  <span>{loading ? "Sending..." : "Send Email"}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeSection === "stats" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">
                Email Statistics
              </h2>
              <button
                onClick={fetchStats}
                disabled={loading}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 flex items-center space-x-2"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <BarChart3 className="w-5 h-5" />
                )}
                <span>Refresh</span>
              </button>
            </div>

            {stats && (
              <div className="space-y-6">
                {/* Overview Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <StatCard
                    title="Total Users"
                    value={stats.stats.total_users.toLocaleString()}
                    icon={Users}
                    color="bg-blue-500"
                  />
                  <StatCard
                    title="Users with Email"
                    value={stats.stats.users_with_email.toLocaleString()}
                    icon={Mail}
                    color="bg-green-500"
                  />
                  <StatCard
                    title="Email Coverage"
                    value={`${stats.stats.email_coverage_percentage.toFixed(
                      1
                    )}%`}
                    icon={BarChart3}
                    color="bg-purple-500"
                  />
                </div>

                {/* User Type Breakdown */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Users by Type
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(stats.stats.users_by_type).map(
                      ([type, count]) => (
                        <div key={type} className="text-center">
                          <div
                            className={`w-16 h-16 rounded-full ${
                              userTypeOptions.find((opt) => opt.value === type)
                                ?.color || "bg-gray-500"
                            } mx-auto mb-2 flex items-center justify-center`}
                          >
                            <Users className="w-8 h-8 text-white" />
                          </div>
                          <p className="text-2xl font-bold text-gray-900">
                            {count}
                          </p>
                          <p className="text-sm text-gray-600 capitalize">
                            {type}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Admin Info */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Admin Information
                  </h3>
                  <div className="space-y-2">
                    <p>
                      <span className="font-medium">Admin ID:</span>{" "}
                      {stats.admin_user.id}
                    </p>
                    <p>
                      <span className="font-medium">Email:</span>{" "}
                      {stats.admin_user.email}
                    </p>
                    <p>
                      <span className="font-medium">Last Updated:</span>{" "}
                      {new Date(stats.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === "preview" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Preview Email Recipients
              </h2>

              {/* User Type Selection */}
              <div className="mb-6">
                <label
                  htmlFor="user-type"
                  className="block text-sm font-medium text-gray-700 mb-3"
                >
                  Select User Type to Preview
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {userTypeOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => fetchPreviewUsers(option.value)}
                      className={`p-4 rounded-lg border-2 transition-all hover:border-blue-300`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full ${option.color} mx-auto mb-2`}
                      >
                        <Users className="w-5 h-5 text-white m-1.5" />
                      </div>
                      <p className="font-medium text-sm">{option.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview Results */}
              {previewUsers && (
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <h3 className="font-semibold text-blue-900 mb-2">
                      Preview Summary
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-blue-600">User Type</p>
                        <p className="font-medium capitalize">
                          {previewUsers.user_type}
                        </p>
                      </div>
                      <div>
                        <p className="text-blue-600">Preview Count</p>
                        <p className="font-medium">
                          {previewUsers.preview_count}
                        </p>
                      </div>
                      <div>
                        <p className="text-blue-600">Total Users</p>
                        <p className="font-medium">
                          {previewUsers.total_users_for_type}
                        </p>
                      </div>
                      <div>
                        <p className="text-blue-600">Sample View</p>
                        <p className="font-medium">
                          {previewUsers.showing_sample ? "Yes" : "No"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {previewUsers.preview_users.length > 0 ? (
                    <div className="bg-white rounded-lg border border-gray-200">
                      <div className="px-4 py-3 border-b border-gray-200">
                        <h4 className="font-medium text-gray-900">
                          Users who will receive the email
                        </h4>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {previewUsers.preview_users.map((user) => (
                          <div
                            key={user.email}
                            className="px-4 py-3 border-b border-gray-100 last:border-b-0"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-gray-900">
                                  {user.name || "N/A"}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {user.email}
                                </p>
                              </div>
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  user.user_type === "student"
                                    ? "bg-green-100 text-green-800"
                                    : user.user_type === "tutor"
                                    ? "bg-purple-100 text-purple-800"
                                    : user.user_type === "parent"
                                    ? "bg-orange-100 text-orange-800"
                                    : "bg-gray-100 text-gray-800"
                                }`}
                              >
                                {user.user_type}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-gray-50 rounded-lg">
                      <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">
                        No users found for the selected type
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {loading && !stats && !previewUsers && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default AdminEmailTab;
