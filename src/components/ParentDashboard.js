import {
  Bell,
  BookOpen,
  Brain,
  Calendar,
  Clock,
  CreditCard,
  DollarSign,
  Home,
  LogOut,
  MessageCircle,
  Settings,
  Shield,
  Star,
  TrendingUp,
  User,
  Users,
  Video,
} from "lucide-react";
import React, { useState } from "react";
import {
  Link,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { mockStudents } from "../data/mock";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Progress } from "./ui/progress";

const ParentDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname.split("/").pop() || "dashboard";

  const sidebarItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <Home className="w-5 h-5" />,
      path: "/parent",
    },
    {
      id: "children",
      label: "My Children",
      icon: <Users className="w-5 h-5" />,
      path: "/parent/children",
    },
    {
      id: "progress",
      label: "Progress Reports",
      icon: <TrendingUp className="w-5 h-5" />,
      path: "/parent/progress",
    },
    {
      id: "tutors",
      label: "Tutors",
      icon: <User className="w-5 h-5" />,
      path: "/parent/tutors",
    },
    {
      id: "sessions",
      label: "Sessions",
      icon: <Video className="w-5 h-5" />,
      path: "/parent/sessions",
    },
    {
      id: "messages",
      label: "Messages",
      icon: <MessageCircle className="w-5 h-5" />,
      path: "/parent/messages",
    },
    {
      id: "payments",
      label: "Payments",
      icon: <CreditCard className="w-5 h-5" />,
      path: "/parent/payments",
    },
    {
      id: "settings",
      label: "Settings",
      icon: <Settings className="w-5 h-5" />,
      path: "/parent/settings",
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg border-r">
        <div className="p-6 border-b">
          <div className="flex items-center space-x-3">
            <img
              src="/ilearn-tutors-logo.svg"
              alt="I Learn Tutors"
              className="w-8 h-8 object-contain"
            />
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              I Learn Tutors
            </span>
          </div>
        </div>

        <div className="p-4 border-b">
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarImage
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`}
              />
              <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium text-gray-900">{user?.name}</div>
              <div className="text-sm text-gray-500">Parent Account</div>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2 flex-1">
          {sidebarItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colours duration-200 ${
                currentPath === item.id ||
                (currentPath === "" && item.id === "dashboard")
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start text-gray-600 hover:text-gray-900"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<ParentDashboardHome />} />
          <Route path="/children" element={<MyChildren />} />
          <Route path="/progress" element={<ProgressReports />} />
          <Route path="/tutors" element={<Tutors />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/settings" element={<ParentSettings />} />
        </Routes>
      </div>
    </div>
  );
};

// Parent Dashboard Home Component
const ParentDashboardHome = () => {
  const { user } = useAuth();

  // Get children data from mock (in real app, this would be from user.children)
  const children = mockStudents
    .filter((student) => user?.children?.includes(student.id) || true)
    .slice(0, 2);

  const stats = [
    {
      title: "Active Children",
      value: children.length.toString(),
      icon: <Users className="w-6 h-6" />,
      colour: "blue",
    },
    {
      title: "This Month Sessions",
      value: "12",
      icon: <Video className="w-6 h-6" />,
      colour: "green",
    },
    {
      title: "Total Spent",
      value: "£450",
      icon: <DollarSign className="w-6 h-6" />,
      colour: "purple",
    },
    {
      title: "Average Progress",
      value: "85%",
      icon: <TrendingUp className="w-6 h-6" />,
      colour: "orange",
    },
  ];

  const recentActivity = [
    {
      child: "Emma Watson",
      activity: "Completed Mathematics session",
      time: "2 hours ago",
      type: "session",
    },
    {
      child: "James Potter",
      activity: "Submitted homework assignment",
      time: "1 day ago",
      type: "homework",
    },
    {
      child: "Emma Watson",
      activity: "Received progress report",
      time: "2 days ago",
      type: "report",
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name?.split(" ")[0]}! 👋
        </h1>
        <p className="text-gray-600">
          Here's how your children are progressing with their studies
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <div
                className={`w-8 h-8 rounded-full bg-${stat.colour}-100 flex items-center justify-center text-${stat.colour}-600`}
              >
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Children Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
              Children's Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {children.map((child, index) => (
                <div key={index}>
                  <div className="flex items-center space-x-4 mb-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${child.name}`}
                      />
                      <AvatarFallback>{child.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">
                        {child.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {child.keyStage}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {child.subjects.slice(0, 2).map((subject, subIndex) => (
                      <div key={subIndex} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{subject}</span>
                          <span className="text-gray-500">
                            {child.progressData?.[subject.toLowerCase()]
                              ?.completed || 75}
                            %
                          </span>
                        </div>
                        <Progress
                          value={
                            child.progressData?.[subject.toLowerCase()]
                              ?.completed || 75
                          }
                          className="h-2"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Sessions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-blue-600" />
              Upcoming Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {children
                .flatMap((child) => child.upcomingSessions?.slice(0, 3) || [])
                .map((session, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium">{session.subject}</div>
                        <div className="text-sm text-gray-500">
                          with {session.tutor}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{session.time}</div>
                      <div className="text-sm text-gray-500">
                        {session.date}
                      </div>
                    </div>
                  </div>
                ))}
              {(!children[0]?.upcomingSessions ||
                children[0].upcomingSessions.length === 0) && (
                <p className="text-gray-500 text-center py-4">
                  No upcoming sessions
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Bell className="w-5 h-5 mr-2 text-purple-600" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.type === "session"
                      ? "bg-green-100"
                      : activity.type === "homework"
                        ? "bg-blue-100"
                        : "bg-purple-100"
                  }`}
                >
                  {activity.type === "session" ? (
                    <Video className="w-4 h-4 text-green-600" />
                  ) : activity.type === "homework" ? (
                    <BookOpen className="w-4 h-4 text-blue-600" />
                  ) : (
                    <TrendingUp className="w-4 h-4 text-purple-600" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium">{activity.child}</div>
                  <div className="text-sm text-gray-600">
                    {activity.activity}
                  </div>
                </div>
                <div className="text-sm text-gray-500">{activity.time}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Placeholder components for other routes
const MyChildren = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">My Children</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {mockStudents.slice(0, 2).map((child, index) => (
        <Card key={index} className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${child.name}`}
                />
                <AvatarFallback>{child.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-xl">{child.name}</CardTitle>
                <CardDescription>
                  Age {child.age} • {child.keyStage}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">
                  Subjects
                </div>
                <div className="flex flex-wrap gap-1">
                  {child.subjects.map((subject, subIndex) => (
                    <Badge
                      key={subIndex}
                      variant="secondary"
                      className="text-xs"
                    >
                      {subject}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">
                  Overall Progress
                </div>
                <Progress value={75} className="h-2" />
                <div className="text-sm text-gray-500 mt-1">75% Complete</div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
);

const ProgressReports = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">Progress Reports</h1>
    <Card>
      <CardContent className="p-8">
        <div className="text-center">
          <TrendingUp className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Detailed Progress Reports
          </h3>
          <p className="text-gray-600">
            View comprehensive progress reports for your children
          </p>
        </div>
      </CardContent>
    </Card>
  </div>
);

const Tutors = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">Our Tutors</h1>
    <Card>
      <CardContent className="p-8">
        <div className="text-center">
          <User className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            I Learn Tutors Expert Tutors
          </h3>
          <p className="text-gray-600">
            Meet our qualified tutors working with your children
          </p>
        </div>
      </CardContent>
    </Card>
  </div>
);

const Sessions = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">Sessions</h1>
    <Card>
      <CardContent className="p-8">
        <div className="text-center">
          <Video className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Tutoring Sessions
          </h3>
          <p className="text-gray-600">
            Monitor and manage your children's tutoring sessions
          </p>
        </div>
      </CardContent>
    </Card>
  </div>
);

const Messages = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">Messages</h1>
    <Card>
      <CardContent className="p-8">
        <div className="text-center">
          <MessageCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Communication
          </h3>
          <p className="text-gray-600">
            Stay in touch with tutors and monitor communications
          </p>
        </div>
      </CardContent>
    </Card>
  </div>
);

const Payments = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">
      Payments & Billing
    </h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-gray-600">This Month</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">£450</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-gray-600">Last Month</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">£380</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-gray-600">Total Spent</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">£2,840</div>
        </CardContent>
      </Card>
    </div>
  </div>
);

const ParentSettings = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">Account Settings</h1>
    <Card>
      <CardContent className="p-8">
        <div className="text-center">
          <Settings className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Parent Account Settings
          </h3>
          <p className="text-gray-600">
            Manage your account preferences and privacy settings
          </p>
        </div>
      </CardContent>
    </Card>
  </div>
);

export default ParentDashboard;
