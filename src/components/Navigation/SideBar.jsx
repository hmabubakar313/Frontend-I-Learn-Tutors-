import { Eye, LogOut, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { BACKEND_URL } from "../../services/api";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { menuItems } from "./SidebarMenus";

const SideBar = ({ user, toast }) => {
  const [_uploadingPhoto, setUploadingPhoto] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Handle profile picture upload
  const handleProfilePictureUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid File Type",
        description: "Please select an image file.",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please select an image smaller than 5MB.",
        variant: "destructive",
      });
      return;
    }

    setUploadingPhoto(true);

    try {
      // Convert to base64 for immediate display
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64Image = e.target.result;

        try {
          // Save to backend
          const response = await fetch(
            `${BACKEND_URL}/auth/update-profile-picture`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("authToken")}`,
              },
              body: JSON.stringify({
                user_id: user?.id,
                profile_picture: base64Image,
              }),
            },
          );

          if (response.ok) {
            // Update user context immediately
            const updatedUser = { ...user, profile_picture: base64Image };
            localStorage.setItem(
              "ilearnttutors_user",
              JSON.stringify(updatedUser),
            );

            toast({
              title: "Photo Updated",
              description:
                "Your profile picture has been updated successfully!",
            });

            // Force re-render
            window.location.reload();
          } else {
            throw new Error("Failed to upload");
          }
        } catch (error) {
          console.error("Upload error:", error);
          toast({
            title: "Upload Failed",
            description: "Failed to update profile picture. Please try again.",
            variant: "destructive",
          });
        }
      };

      reader.readAsDataURL(file);
    } catch (error) {
      console.error("File reading error:", error);
      toast({
        title: "Upload Error",
        description: "Failed to process image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploadingPhoto(false);
    }
  };

  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 shadow-2xl border-r border-slate-700">
      {/* Professional Header */}
      <div className="p-6 border-b border-slate-700 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
        <div className="flex items-center space-x-3">
          <img
            src="/ilearn-tutors-logo.png"
            alt="I Learn Tutors"
            className="w-8 h-8 object-contain bg-white rounded-md p-1 shadow-sm"
            onError={(e) => {
              e.target.src = "/ilearn-tutors-logo.svg";
              e.target.onerror = null;
            }}
          />
          <div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent">
              I Learn Tutors
            </span>
            <p className="text-xs text-slate-400">
              Envision Transforming Entrepreneurs
            </p>
          </div>
        </div>
      </div>

      {/* Professional Profile Section */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Avatar className="w-14 h-14 border-2 border-blue-500 shadow-lg">
              <AvatarImage
                src={
                  user?.profile_picture ||
                  `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`
                }
                alt={`${user?.name}'s profile`}
              />
              <AvatarFallback className="bg-blue-500 text-white font-bold text-lg">
                {user?.name?.charAt(0)?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <label className="absolute -bottom-1 -right-1 bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center cursor-pointer hover:bg-blue-600 transition-colors">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleProfilePictureUpload}
              />
              <Eye className="w-3 h-3" />
            </label>
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-semibold text-white text-lg">{user?.name}</h3>
              {(user?.subscription_status === "active" || user?.isPremium) && (
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 font-medium">
                  👑 Premium Member
                </Badge>
              )}
            </div>
            <div className="text-sm text-slate-400">
              {user?.subscription_status === "trial" ? (
                <span className="text-green-400 font-medium">
                  🎯 Trial Active
                </span>
              ) : user?.subscription_status === "active" ? (
                <span className="text-purple-400 font-medium">
                  ✨ Premium Access
                </span>
              ) : (
                <span className="text-orange-400 font-medium">📚 Student</span>
              )}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {user?.keyStage || "Academic Level: All"}
            </div>
          </div>
        </div>
      </div>

      {/* Professional Navigation with Categories */}
      <nav className="p-4 space-y-6 overflow-y-auto flex-1">
        {/* Core Learning Section */}
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">
            Core Learning
          </h3>
          <div className="space-y-1">
            {menuItems
              .filter((item) => item.category === "core")
              .map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`group flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    location.pathname === item.path
                      ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white shadow-lg border border-blue-500/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  <div
                    className={`${
                      location.pathname === item.path
                        ? "text-blue-400"
                        : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <span className="ml-3 flex-1">{item.name}</span>
                  {item.badge && (
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        item.badgeColor || "bg-green-500"
                      } text-white shadow-sm`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
          </div>
        </div>

        {/* Worksheets & Materials Section */}
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">
            Study Materials
          </h3>
          <div className="space-y-1">
            {menuItems
              .filter((item) => item.category === "materials")
              .map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`group flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    location.pathname === item.path
                      ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white shadow-lg border border-blue-500/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  <div
                    className={`${
                      location.pathname === item.path
                        ? "text-blue-400"
                        : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <span className="ml-3 flex-1">{item.name}</span>
                  {item.badge && (
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        item.badgeColor || "bg-green-500"
                      } text-white shadow-sm`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
          </div>
        </div>

        {/* Live Sessions Section */}
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">
            Live Tutoring
          </h3>
          <div className="space-y-1">
            {menuItems
              .filter((item) => item.category === "sessions")
              .map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`group flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    location.pathname === item.path
                      ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white shadow-lg border border-blue-500/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  <div
                    className={`${
                      location.pathname === item.path
                        ? "text-blue-400"
                        : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <span className="ml-3 flex-1">{item.name}</span>
                  {item.badge && (
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        item.badgeColor || "bg-green-500"
                      } text-white shadow-sm`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
          </div>
        </div>

        {/* Student Tools Section */}
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">
            Student Tools
          </h3>
          <div className="space-y-1">
            {menuItems
              .filter((item) => item.category === "tools")
              .map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`group flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    location.pathname === item.path
                      ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white shadow-lg border border-blue-500/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  <div
                    className={`${
                      location.pathname === item.path
                        ? "text-blue-400"
                        : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <span className="ml-3 flex-1">{item.name}</span>
                  {item.badge && (
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        item.badgeColor || "bg-green-500"
                      } text-white shadow-sm`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
          </div>
        </div>

        {/* Account Section */}
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">
            Account & Billing
          </h3>
          <div className="space-y-1">
            {menuItems
              .filter((item) => item.category === "account")
              .map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`group flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    location.pathname === item.path
                      ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white shadow-lg border border-blue-500/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  <div
                    className={`${
                      location.pathname === item.path
                        ? "text-blue-400"
                        : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <span className="ml-3 flex-1">{item.name}</span>
                  {item.badge && (
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        item.badgeColor || "bg-green-500"
                      } text-white shadow-sm`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
          </div>
        </div>
      </nav>

      {/* Quick AI Chat Button */}
      <div className="px-4 mb-4">
        <button
          onClick={() => setShowAIChat(true)}
          className="w-full flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 shadow-lg"
        >
          <MessageCircle className="w-5 h-5 text-white" />
          <span className="ml-3 flex-1">Quick AI Chat</span>
          <span className="text-xs px-2 py-1 rounded-full font-semibold bg-white/20 text-white shadow-sm">
            Live
          </span>
        </button>
      </div>

      {/* Premium Footer */}
      <div className="p-4 border-t border-slate-700">
        {user?.status === "trial" && (
          <div className="mb-4 p-4 bg-gradient-to-br from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-xl">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-lg">🎉</span>
              <p className="text-sm font-bold text-green-400">Trial Active!</p>
            </div>
            <p className="text-xs text-slate-300">All features unlocked</p>
          </div>
        )}
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700/50 rounded-xl"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Sign Out
        </Button>
      </div>
    </div>
  );
};

export default SideBar;
