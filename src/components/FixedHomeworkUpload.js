import {
  BookOpen,
  Clock,
  File,
  FileText,
  History,
  Image,
  Send,
  Upload,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Textarea } from "./ui/textarea";

const FixedHomeworkUpload = () => {
  const { user } = useAuth();
  const [files, setFiles] = useState([]);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [urgency, setUrgency] = useState("normal");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [homeworkHistory, setHomeworkHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const fileInputRef = useRef(null);

  const subjects = [
    "Mathematics",
    "English",
    "Science",
    "History",
    "Geography",
    "Physics",
    "Chemistry",
    "Biology",
    "Art",
    "Music",
    "PE",
    "Other",
  ];

  const urgencyLevels = {
    low: {
      label: "Low Priority",
      color: "bg-green-100 text-green-800",
      price: 15,
    },
    normal: { label: "Normal", color: "bg-blue-100 text-blue-800", price: 25 },
    urgent: {
      label: "Urgent (24h)",
      color: "bg-orange-100 text-orange-800",
      price: 35,
    },
    emergency: {
      label: "Emergency (6h)",
      color: "bg-red-100 text-red-800",
      price: 50,
    },
  };

  const isSubscriber =
    user?.subscription_tier && user?.subscription_tier !== "free";

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const validFiles = [];

    selectedFiles.forEach((file) => {
      // Check file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        alert(`File ${file.name} is too large. Maximum size is 10MB.`);
        return;
      }

      // Check file type
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/webp",
        "application/pdf",
        "text/plain",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];

      if (!allowedTypes.includes(file.type)) {
        alert(
          `File ${file.name} is not supported. Please use images, PDF, or Word documents.`,
        );
        return;
      }

      validFiles.push({
        file: file,
        id: Date.now() + Math.random(),
        name: file.name,
        size: file.size,
        type: file.type,
        preview: null,
      });
    });

    // Generate previews for images
    validFiles.forEach((fileObj) => {
      if (fileObj.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setFiles((prev) =>
            prev.map((f) =>
              f.id === fileObj.id ? { ...f, preview: e.target.result } : f,
            ),
          );
        };
        reader.readAsDataURL(fileObj.file);
      }
    });

    setFiles((prev) => [...prev, ...validFiles]);
  };

  const removeFile = (fileId) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / k ** i).toFixed(2))} ${sizes[i]}`;
  };

  const getFileIcon = (fileType) => {
    if (fileType.startsWith("image/")) return <Image className="w-5 h-5" />;
    if (fileType === "application/pdf") return <FileText className="w-5 h-5" />;
    return <File className="w-5 h-5" />;
  };

  const fetchHomeworkHistory = async () => {
    if (!user) return;

    setLoadingHistory(true);
    try {
      const response = await fetch(`${BACKEND_URL}/homework/list/${user.id}`);
      if (response.ok) {
        const data = await response.json();
        setHomeworkHistory(data.homework_sessions || []);
      } else {
        console.error("Failed to fetch homework history");
      }
    } catch (error) {
      console.error("Error fetching homework history:", error);
    } finally {
      setLoadingHistory(false);
    }
  };

  const toggleHistory = () => {
    setShowHistory(!showHistory);
    if (!showHistory && homeworkHistory.length === 0) {
      fetchHomeworkHistory();
    }
  };

  const uploadHomework = async () => {
    if (!subject || !description || files.length === 0) {
      alert("Please fill in all fields and upload at least one file.");
      return;
    }

    if (!user) {
      alert("Please log in to upload homework.");
      return;
    }

    // Check if user needs to pay
    if (!isSubscriber) {
      setShowPaymentModal(true);
      return;
    }

    await processUpload();
  };

  const processUpload = async () => {
    setUploading(true);
    setUploadProgress(0);

    try {
      // Create FormData for real file upload
      const formData = new FormData();
      formData.append("user_id", user.id);
      formData.append("subject", subject);
      formData.append("description", description);

      // Add all files to FormData
      files.forEach((fileObj) => {
        formData.append("files", fileObj.file);
      });

      setUploadProgress(30);

      // Upload to backend using FormData
      const response = await fetch(`${BACKEND_URL}/homework/upload`, {
        method: "POST",
        body: formData, // Don't set Content-Type header, let browser set it with boundary
      });

      setUploadProgress(90);

      if (response.ok) {
        const result = await response.json();
        setUploadProgress(100);

        setTimeout(() => {
          alert(
            `✅ Homework uploaded successfully! Homework ID: ${result.homework_id}. You will receive help within 24-48 hours.`,
          );

          // Reset form
          setFiles([]);
          setSubject("");
          setDescription("");
          setUrgency("normal");
          setUploading(false);
          setUploadProgress(0);
        }, 500);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert(`❌ Upload failed: ${error.message}. Please try again.`);
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handlePayment = async () => {
    try {
      const price = urgencyLevels[urgency].price;

      // Create FormData for the payment endpoint
      const formData = new FormData();
      formData.append("user_id", user.id);
      formData.append("amount", (price * 100).toString()); // Convert to pence
      formData.append("currency", "gbp");
      formData.append("urgency", urgency);
      formData.append("subject", subject);

      const response = await fetch(
        `${BACKEND_URL}/payments/create-homework-payment`,
        {
          method: "POST",
          body: formData,
        },
      );

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.checkout_url) {
          window.location.href = data.checkout_url;
        } else {
          throw new Error(data.message || "Payment setup failed");
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Payment request failed");
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert(`Payment setup failed: ${error.message}. Please try again.`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 flex items-center justify-between">
            <div className="flex items-center">
              <Upload className="w-6 h-6 mr-2 text-blue-500" />📚 Homework
              Upload & Help
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleHistory}
              className="flex items-center"
            >
              <History className="w-4 h-4 mr-2" />
              {showHistory ? "Hide History" : "View History"}
            </Button>
          </CardTitle>
          <p className="text-gray-600">
            Upload your homework, assignments, or questions and get expert help
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Pricing Notice */}
          {!isSubscriber && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-800 mb-2">
                💰 Homework Help Pricing
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                {Object.entries(urgencyLevels).map(([key, level]) => (
                  <div key={key} className="text-center">
                    <Badge className={level.color}>{level.label}</Badge>
                    <p className="font-bold text-blue-800">£{level.price}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-blue-600 mt-2">
                💡 <strong>Save money!</strong> Subscribers get unlimited
                homework help included!
              </p>
            </div>
          )}

          {/* Subject Selection */}
          <div>
            <label
              htmlFor="subject"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Subject *
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select a subject...</option>
              {subjects.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description-&-questions"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Description & Questions *
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your homework, specific questions you need help with, what you're struggling with, deadline information, etc."
              rows={4}
              className="w-full"
              required
            />
          </div>

          {/* Urgency Level */}
          <div>
            <label
              htmlFor="urgency-level"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Urgency Level
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {Object.entries(urgencyLevels).map(([key, level]) => (
                <button
                  key={key}
                  onClick={() => setUrgency(key)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    urgency === key
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <div className="text-center">
                    <Badge className={level.color}>{level.label}</Badge>
                    {!isSubscriber && (
                      <p className="text-sm font-bold text-gray-800 mt-1">
                        £{level.price}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* File Upload */}
          <div>
            <label
              htmlFor="upload-files"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Upload Files * (Images, PDFs, Word docs)
            </label>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 cursor-pointer transition-colors"
            >
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-700 mb-2">
                Click to upload files
              </p>
              <p className="text-sm text-gray-500">
                Drag and drop or click to select files (Max 10MB each)
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Supported: JPG, PNG, PDF, Word documents
              </p>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.doc,.docx,.txt"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-700 mb-3">
                Uploaded Files ({files.length})
              </h3>
              <div className="space-y-2">
                {files.map((fileObj) => (
                  <div
                    key={fileObj.id}
                    className="flex items-center p-3 bg-gray-50 rounded-lg"
                  >
                    {fileObj.preview ? (
                      <img
                        src={fileObj.preview}
                        alt=""
                        className="w-12 h-12 object-cover rounded mr-3"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center mr-3">
                        {getFileIcon(fileObj.type)}
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">
                        {fileObj.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatFileSize(fileObj.size)}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFile(fileObj.id)}
                      className="p-1 text-red-500 hover:bg-red-100 rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upload Progress */}
          {uploading && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Uploading...
                </span>
                <span className="text-sm text-gray-500">{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="w-full" />
            </div>
          )}

          {/* Submit Button */}
          <Button
            onClick={uploadHomework}
            disabled={
              uploading || !subject || !description || files.length === 0
            }
            className="w-full text-lg py-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
          >
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                Uploading...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                {isSubscriber
                  ? "Upload Homework (FREE)"
                  : `Upload & Pay £${urgencyLevels[urgency].price}`}
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Homework History */}
      {showHistory && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <History className="w-5 h-5 mr-2" />
              Homework History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loadingHistory ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent" />
                <span className="ml-2">Loading homework history...</span>
              </div>
            ) : homeworkHistory.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>No homework uploaded yet.</p>
                <p className="text-sm">
                  Upload your first homework to get started!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {homeworkHistory.map((session, index) => (
                  <div
                    key={session.id || index}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {session.subject}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {session.description}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge
                          className={
                            session.status === "uploaded"
                              ? "bg-blue-100 text-blue-800"
                              : session.status === "reviewed"
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-800"
                          }
                        >
                          {session.status}
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1 flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(session.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    {session.files && session.files.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm text-gray-600 mb-2">
                          Files ({session.files.length}):
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {session.files.map((file, fileIndex) => (
                            <div
                              key={fileIndex}
                              className="flex items-center bg-gray-50 rounded px-2 py-1 text-xs"
                            >
                              {getFileIcon(file.type)}
                              <span className="ml-1 max-w-20 truncate">
                                {file.filename}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">💰 Payment Required</h3>
            <div className="mb-4">
              <p className="text-gray-600 mb-2">
                <strong>Subject:</strong> {subject}
              </p>
              <p className="text-gray-600 mb-2">
                <strong>Urgency:</strong> {urgencyLevels[urgency].label}
              </p>
              <p className="text-gray-600 mb-4">
                <strong>Price:</strong> £{urgencyLevels[urgency].price}
              </p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg mb-4">
              <p className="text-sm text-blue-700">
                💡 <strong>Tip:</strong> Subscribe for £4.99/month and get
                unlimited homework help + 20 worksheets!
              </p>
            </div>
            <div className="flex space-x-3">
              <Button
                onClick={() => setShowPaymentModal(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handlePayment}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                Pay £{urgencyLevels[urgency].price}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FixedHomeworkUpload;
