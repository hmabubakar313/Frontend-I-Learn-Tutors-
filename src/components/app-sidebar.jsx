import { SignOutButton, UserButton } from "@clerk/clerk-react";
import {
  Bell,
  BookOpen,
  Brain,
  Calendar,
  Camera,
  ChevronDown,
  Clock,
  CreditCard,
  Crown,
  Globe,
  GraduationCap,
  Heart,
  Home,
  ImageIcon,
  LogOut,
  MessageCircle,
  MessageSquare,
  PenTool,
  Printer,
  Settings,
  Star,
  Target,
  Upload,
  Users,
  Video,
  Volume2,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "./ui/sidebar";

const navigationItems = [
  {
    title: "Dashboard",
    icon: Home,
    url: "/student",
    badge: null,
    category: "main",
  },
  {
    title: "Learning Hub",
    icon: GraduationCap,
    category: "learning",
    items: [
      {
        title: "Assignment Help",
        icon: BookOpen,
        url: "/student/assignment-help",
        badge: { text: "AI Powered", color: "bg-purple-500" },
      },
      {
        title: "AI Tutor Chat",
        icon: Brain,
        url: "/student/ai-tutor",
        badge: { text: "FREE", color: "bg-green-500" },
      },
      {
        title: "Interactive Lessons",
        icon: Target,
        url: "/student/learn",
        badge: { text: "NEW", color: "bg-blue-500" },
      },
    ],
  },
  {
    title: "Study Materials",
    icon: BookOpen,
    category: "materials",
    items: [
      {
        title: "Little Learners",
        icon: Heart,
        url: "/student/printables",
        badge: { text: "FREE", color: "bg-green-500" },
      },
      {
        title: "Worksheets",
        icon: Printer,
        url: "/student/visual-learning",
        badge: { text: "Premium", color: "bg-purple-500" },
      },
      {
        title: "Visual Learning",
        icon: ImageIcon,
        url: "/student/visual-learning",
        badge: { text: "NEW", color: "bg-emerald-500" },
      },
      {
        title: "Language Worksheets",
        icon: Globe,
        url: "/student/language-worksheets",
      },
      {
        title: "Practice Exercises",
        icon: PenTool,
        url: "/student/practice",
      },
      {
        title: "Study Materials",
        icon: BookOpen,
        url: "/student/study-materials",
      },
    ],
  },
  {
    title: "Live Tutoring",
    icon: Video,
    category: "tutoring",
    items: [
      {
        title: "Live Video Call",
        icon: Video,
        url: "/student/video-complete",
        badge: { text: "Live", color: "bg-red-500" },
      },
      {
        title: "Book Sessions",
        icon: Calendar,
        url: "/student/booking",
        badge: { text: "Book Now", color: "bg-blue-500" },
      },
      {
        title: "My Sessions",
        icon: Clock,
        url: "/student/sessions",
      },
      {
        title: "Find Tutors",
        icon: Users,
        url: "/student/find-tutors",
      },
      {
        title: "Request Live Tutor",
        icon: Video,
        url: "/student/request-live",
      },
    ],
  },
  {
    title: "Student Tools",
    icon: Settings,
    category: "tools",
    items: [
      {
        title: "Homework Upload",
        icon: Upload,
        url: "/student/homework",
      },
      {
        title: "Messages",
        icon: MessageSquare,
        url: "/student/messages",
      },
      {
        title: "Audio Setup",
        icon: Volume2,
        url: "/student/audio-setup",
        badge: { text: "Setup", color: "bg-purple-500" },
      },
      {
        title: "Calendar",
        icon: Calendar,
        url: "/student/calendar",
      },
    ],
  },
];

export function AppSidebar() {
  const { user, logout, hasPremiumAccess, isTrialExpired } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);
  const { toast } = useToast();

  const handleProfilePictureUpload = async (event) => {
    const file = event.target.files?.[0];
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

  const handleLogout = () => {
    logout();
    navigate("/");
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  const handleNavigation = (url) => {
    navigate(url);
  };

  if (!user) {
    return null;
  }

  return (
    <Sidebar variant="inset" className="border-r-0">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="flex aspect-square size-13 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-sidebar-primary-foreground shadow-lg">
            <img
              src="/ilearn-tutors-logo.png"
              alt="I Learn Tutors"
              className="w-12 h-12 object-contain bg-white rounded-md p-1 shadow-sm"
              onError={(e) => {
                e.target.src = "/ilearn-tutors-logo.svg";
                e.target.onerror = null;
              }}
            />{" "}
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              I Learn Tutors
            </span>
            <span className="truncate text-xs text-muted-foreground">
              Transforming Education
            </span>
          </div>
        </div>

        {/* User Profile Section */}
        <div className="px-4 py-5 border-t border-slate-200">
          <div className="w-full justify-start gap-3 px-3 flex hover:bg-slate-100 rounded-xl">
            <div style={{ width: 56, height: 56, minWidth: 56, minHeight: 56 }}>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: {
                      width: "56px",
                      height: "56px",
                    },
                    avatarImage: {
                      width: "56px",
                      height: "56px",
                    },
                  },
                }}
              />
            </div>{" "}
            <div className="flex flex-col flex-1 text-left">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm truncate">
                  {user?.fullName || "Loading..."}
                </p>
                {hasPremiumAccess && (
                  <Crown className="size-4 text-yellow-500" />
                )}
              </div>
              <div className="mt-1">
                {!isTrialExpired ? (
                  <Badge
                    variant="secondary"
                    className="text-xs bg-green-100 text-green-700 border-green-200"
                  >
                    <Zap className="size-3 mr-1" />
                    Trial Active
                  </Badge>
                ) : hasPremiumAccess ? (
                  <Badge
                    variant="secondary"
                    className="text-xs bg-purple-100 text-purple-700 border-purple-200"
                  >
                    <Crown className="size-3 mr-1" />
                    Premium
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-xs">
                    Student
                  </Badge>
                )}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {user?.keyStage || "All Levels"}
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarMenu>
            {/* Main Dashboard Link */}
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                tooltip="Dashboard"
                isActive={location.pathname === "/student"}
              >
                <button
                  onClick={() => handleNavigation("/student")}
                  className="font-medium w-full"
                >
                  <Home className="size-5" />
                  <span>Dashboard</span>
                </button>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {/* Navigation Sections */}
            {navigationItems
              .filter((item) => item.category !== "main")
              .map((section) => (
                <Collapsible
                  key={section.title}
                  defaultOpen
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton
                        tooltip={section.title}
                        className="font-medium"
                      >
                        <section.icon className="size-5" />
                        <span>{section.title}</span>
                        <ChevronDown className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {section.items?.map((item) => (
                          <SidebarMenuSubItem key={item.title}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={location.pathname === item.url}
                            >
                              <button
                                onClick={() => handleNavigation(item.url)}
                                className="flex items-center justify-between w-full"
                              >
                                <div className="flex items-center gap-2">
                                  <item.icon className="size-4" />
                                  <span>{item.title}</span>
                                </div>
                                {item.badge && (
                                  <Badge
                                    variant="secondary"
                                    className={`text-xs text-white ${item.badge.color}`}
                                  >
                                    {item.badge.text}
                                  </Badge>
                                )}
                              </button>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              ))}
          </SidebarMenu>
        </SidebarGroup>

        {/* Quick Actions */}
        <SidebarGroup>
          <SidebarGroupLabel>Quick Actions</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  className="bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600"
                >
                  <button
                    onClick={() => setShowAIChat(true)}
                    className="w-full"
                  >
                    <MessageCircle className="size-5" />
                    <span>Quick AI Chat</span>
                    <Badge
                      variant="secondary"
                      className="bg-white/20 text-white text-xs"
                    >
                      Live
                    </Badge>
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        {/* Account & Billing */}
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="font-medium">
                  <CreditCard className="size-5" />
                  <span>Account & Billing</span>
                  <ChevronDown className="ml-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" className="w-64">
                <DropdownMenuItem
                  onClick={() => handleNavigation("/student/subscriptions")}
                >
                  <CreditCard className="size-4 mr-2" />
                  Subscription Plans
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleNavigation("/student/payments")}
                >
                  <CreditCard className="size-4 mr-2" />
                  Payment History
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleNavigation("/student/donate")}
                >
                  <Heart className="size-4 mr-2" />
                  Support Education
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
