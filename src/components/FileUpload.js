import {
  AlertCircle,
  CheckCircle,
  Download,
  FileText,
  Image,
  Loader2,
  Paperclip,
  Trash2,
  Upload,
  Video,
} from "lucide-react";
import { useCallback, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

const FileUpload = ({
  onFileUploaded,
  allowedTypes = ["pdf", "doc", "docx", "jpg", "png", "mp4"],
  maxSize = 10,
}) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const getFileIcon = (fileType) => {
    const type = fileType.toLowerCase();
    if (["jpg", "jpeg", "png", "gif", "webp"].includes(type)) {
      return <Image className="w-6 h-6 text-blue-500" />;
    }
    if (["mp4", "avi", "mov", "wmv"].includes(type)) {
      return <Video className="w-6 h-6 text-purple-500" />;
    }
    return <FileText className="w-6 h-6 text-gray-500" />;
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / k ** i).toFixed(2))} ${sizes[i]}`;
  };

  const validateFile = (file) => {
    const fileExtension = file.name.split(".").pop().toLowerCase();
    const fileSizeMB = file.size / (1024 * 1024);

    if (!allowedTypes.includes(fileExtension)) {
      return `File type .${fileExtension} is not allowed. Allowed types: ${allowedTypes.join(
        ", ",
      )}`;
    }

    if (fileSizeMB > maxSize) {
      return `File size (${formatFileSize(
        file.size,
      )}) exceeds maximum allowed size of ${maxSize}MB`;
    }

    return null;
  };

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", user.id);
    formData.append("userType", user.user_type);
    formData.append("uploadedAt", new Date().toISOString());

    try {
      // Convert file to base64 for storage (in production, use cloud storage)
      const base64 = await convertToBase64(file);

      const fileData = {
        id: Date.now().toString(),
        name: file.name,
        size: file.size,
        type: file.type,
        extension: file.name.split(".").pop().toLowerCase(),
        base64Data: base64,
        uploadedBy: user.id,
        uploadedAt: new Date().toISOString(),
        url: `data:${file.type};base64,${base64}`, // For demo purposes
      };

      await fetch(`${BACKEND_URL}/files/upload`, {
        method: "POST",
        body: formData,
      });

      return fileData;
    } catch {
      throw new Error("Failed to upload file");
    }
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64 = reader.result.split(",")[1];
        resolve(base64);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFiles = async (files) => {
    const fileArray = Array.from(files);
    const validFiles = [];
    const errors = [];

    // Validate each file
    fileArray.forEach((file) => {
      const error = validateFile(file);
      if (error) {
        errors.push(`${file.name}: ${error}`);
      } else {
        validFiles.push(file);
      }
    });

    // Show validation errors
    if (errors.length > 0) {
      toast({
        title: "File validation errors",
        description: errors.join("\n"),
        variant: "destructive",
      });
    }

    if (validFiles.length === 0) return;

    setUploading(true);

    try {
      const uploadPromises = validFiles.map((file) => uploadFile(file));
      const uploadedFileData = await Promise.all(uploadPromises);

      setUploadedFiles((prev) => [...prev, ...uploadedFileData]);

      toast({
        title: "Files uploaded successfully",
        description: `${uploadedFileData.length} file(s) uploaded`,
      });

      // Notify parent component
      if (onFileUploaded) {
        uploadedFileData.forEach(onFileUploaded);
      }
    } catch (error) {
      toast({
        title: "Upload failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer?.files?.[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, []);

  const handleFileInput = (e) => {
    if (e.target?.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const removeFile = (fileId) => {
    setUploadedFiles((prev) => prev.filter((file) => file.id !== fileId));
    toast({
      title: "File removed",
      description: "File has been removed successfully",
    });
  };

  const downloadFile = (file) => {
    // Create download link
    const link = document.createElement("a");
    link.href = file.url;
    link.download = file.name;
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card className="border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colours">
        <CardContent className="p-8">
          <div
            className={`text-center ${
              dragActive ? "bg-blue-50 border-blue-300" : ""
            } rounded-lg p-6 transition-colours`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <Upload className="w-8 h-8 text-blue-600" />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Upload Homework & Assignments
                </h3>
                <p className="text-gray-600 mb-4">
                  Drag and drop files here, or click to select files
                </p>

                <input
                  type="file"
                  multiple
                  onChange={handleFileInput}
                  className="hidden"
                  id="file-upload"
                  accept={allowedTypes.map((type) => `.${type}`).join(",")}
                />

                <Button
                  onClick={() => document.getElementById("file-upload").click()}
                  disabled={uploading}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Paperclip className="w-4 h-4 mr-2" />
                      Choose Files
                    </>
                  )}
                </Button>
              </div>

              <div className="text-sm text-gray-500">
                <p>Supported formats: {allowedTypes.join(", ")}</p>
                <p>Maximum file size: {maxSize}MB per file</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
              Uploaded Files ({uploadedFiles.length})
            </CardTitle>
            <CardDescription>
              Files ready for sharing with your tutor
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    {getFileIcon(file.extension)}
                    <div>
                      <div className="font-medium text-gray-900">
                        {file.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {formatFileSize(file.size)} • Uploaded{" "}
                        {new Date(file.uploadedAt).toLocaleDateString("en-GB")}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Badge variant="success" className="text-xs">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Uploaded
                    </Badge>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => downloadFile(file)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Download className="w-4 h-4" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(file.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Help Section */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-4 h-4 text-white" />
            </div>
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">File Sharing Tips:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Upload homework assignments for tutor review</li>
                <li>Share screenshots of problems you're stuck on</li>
                <li>Include any reference materials or notes</li>
                <li>
                  Files are securely stored and only visible to you and your
                  tutor
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FileUpload;
