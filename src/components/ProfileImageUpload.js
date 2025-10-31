import {
  AlertCircle,
  Camera,
  Check,
  Edit,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { BACKEND_URL } from "../services/api";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const ProfileImageUpload = ({
  onProfileUpdate = null,
  showTitle = true,
  size = "large",
}) => {
  const { user, updateUser } = useAuth();
  const [profileImage, setProfileImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [previewImage, setPreviewImage] = useState(null);
  const [hasProfilePicture, setHasProfilePicture] = useState(false);
  const fileInputRef = useRef(null);

  // Size configurations
  const sizeConfigs = {
    small: { avatar: "w-12 h-12", upload: "w-12 h-12", text: "text-xs" },
    medium: { avatar: "w-20 h-20", upload: "w-20 h-20", text: "text-sm" },
    large: { avatar: "w-32 h-32", upload: "w-32 h-32", text: "text-base" },
    xlarge: { avatar: "w-48 h-48", upload: "w-48 h-48", text: "text-lg" },
  };

  const config = sizeConfigs[size] || sizeConfigs.large;

  useEffect(() => {
    if (user && user.id) {
      fetchCurrentProfileImage();
    }
  }, [user]);

  const fetchCurrentProfileImage = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/profile/image/${user.id}`);
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setHasProfilePicture(data.has_profile_picture);
          if (data.has_profile_picture && data.image_url) {
            setProfileImage(data.image_url);
          }
        }
      }
    } catch (error) {
      console.error("Error fetching profile image:", error);
    }
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file) => {
    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file (JPEG, PNG, GIF)");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("Image file too large. Please choose a file smaller than 5MB.");
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewImage(e.target.result);
    };
    reader.readAsDataURL(file);

    // Upload file
    uploadImage(file);
  };

  const uploadImage = async (file) => {
    setUploading(true);
    setUploadProgress(0);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append("files", file);
      formData.append("user_id", user.id);

      setUploadProgress(30);

      const response = await fetch(`${BACKEND_URL}/profile/upload-image`, {
        method: "POST",
        body: formData,
      });

      setUploadProgress(90);

      if (response.ok) {
        const result = await response.json();
        setUploadProgress(100);

        setTimeout(() => {
          setProfileImage(result.image_url);
          setHasProfilePicture(true);
          setPreviewImage(null);
          setUploading(false);
          setUploadProgress(0);

          // Update user context with new profile picture
          if (updateUser) {
            updateUser({
              ...user,
              profile_picture_url: result.image_url,
            });
          }

          // Call callback if provided
          if (onProfileUpdate) {
            onProfileUpdate(result.image_url);
          }

          alert("Profile picture updated successfully!");
        }, 500);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert(`Upload failed: ${error.message}. Please try again.`);
      setPreviewImage(null);
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const deleteProfileImage = async () => {
    if (
      !window.confirm("Are you sure you want to remove your profile picture?")
    ) {
      return;
    }

    try {
      const response = await fetch(`${BACKEND_URL}/profile/image/${user.id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setProfileImage(null);
        setHasProfilePicture(false);
        setPreviewImage(null);

        // Update user context
        if (updateUser) {
          updateUser({
            ...user,
            profile_picture_url: null,
          });
        }

        // Call callback if provided
        if (onProfileUpdate) {
          onProfileUpdate(null);
        }

        alert("Profile picture removed successfully!");
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Delete failed");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert(`Delete failed: ${error.message}. Please try again.`);
    }
  };

  const openFileSelector = () => {
    fileInputRef.current?.click();
  };

  const getDisplayImage = () => {
    if (previewImage) return previewImage;
    if (profileImage) return profileImage;
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || user?.id || "user"}`;
  };

  const getDisplayName = () => {
    if (user?.name) {
      return user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase();
    }
    return user?.email?.[0]?.toUpperCase() || "U";
  };

  return (
    <div className="profile-image-upload">
      {showTitle && (
        <CardHeader className="text-center">
          <CardTitle className="text-xl font-bold text-gray-900 flex items-center justify-center">
            <User className="w-5 h-5 mr-2" />
            Profile Picture
          </CardTitle>
          <p className="text-gray-600 text-sm">
            Upload a profile picture to personalize your account
          </p>
        </CardHeader>
      )}

      <CardContent className="space-y-4">
        {/* Current Profile Picture Display */}
        <div className="flex justify-center">
          <div className="relative">
            <Avatar className={`${config.avatar} border-2 border-gray-200`}>
              <AvatarImage
                src={getDisplayImage()}
                alt="Profile picture"
                className="object-cover"
              />
              <AvatarFallback
                className={`${config.text} font-bold bg-blue-100 text-blue-600`}
              >
                {getDisplayName()}
              </AvatarFallback>
            </Avatar>

            {/* Upload Progress Overlay */}
            {uploading && (
              <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                <div className="text-white text-xs font-bold">
                  {uploadProgress}%
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Upload Area */}
        <div
          className={`border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-400 transition-colors ${uploading ? "opacity-50 pointer-events-none" : ""}`}
          onClick={openFileSelector}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />

          <div className="space-y-2">
            <Camera className="w-8 h-8 mx-auto text-gray-400" />
            <p className="text-gray-600">
              <strong>Click to upload</strong> or drag and drop
            </p>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
          </div>
        </div>

        {/* Upload Progress */}
        {uploading && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Uploading...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            onClick={openFileSelector}
            disabled={uploading}
            variant="outline"
            className="flex-1"
          >
            <Upload className="w-4 h-4 mr-2" />
            {hasProfilePicture ? "Change Picture" : "Upload Picture"}
          </Button>

          {hasProfilePicture && (
            <Button
              onClick={deleteProfileImage}
              disabled={uploading}
              variant="outline"
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Tips */}
        <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-700">
          <h4 className="font-semibold mb-1">
            Tips for a great profile picture:
          </h4>
          <ul className="text-xs space-y-1">
            <li>• Use a clear, well-lit photo of your face</li>
            <li>• Square images work best (1:1 ratio)</li>
            <li>• Smile and look professional</li>
            <li>• Avoid group photos or pictures with text</li>
          </ul>
        </div>
      </CardContent>
    </div>
  );
};

export default ProfileImageUpload;
