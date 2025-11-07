import {
  CheckCircle,
  Clock,
  Loader2,
  MessageCircle,
  Video,
  XCircle,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import api from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import PageLayout from "@/app-layout/PageLayout";
import { Box } from "@mui/material";

const LiveTutoringRequest = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isRequesting, setIsRequesting] = useState(false);
  const [requestData, setRequestData] = useState({
    subject: "",
    message: "",
  });
  const [userRequests, setUserRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  const subjects = [
    "Mathematics",
    "English Literature",
    "English Language",
    "Physics",
    "Chemistry",
    "Biology",
    "History",
    "Geography",
    "French",
    "Spanish",
  ];

  useEffect(() => {
    if (user?.userType === "student") {
      fetchUserRequests();
    }
  }, [user]);

  const fetchUserRequests = async () => {
    try {
      setLoading(true);
      const response = await api.liveRequests.getByStudent(user.id);
      setUserRequests(response.requests || response || []);
    } catch (error) {
      console.error("Error fetching user requests:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestLiveTutoring = async () => {
    if (!requestData.subject) {
      toast({
        title: "Please select a subject",
        description: "Choose the subject you need help with",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsRequesting(true);

      await api.liveRequests.create(user.id, requestData);

      toast({
        title: "Live tutoring requested!",
        description:
          "Our I Learn Tutors tutors have been notified. You'll hear back soon!",
      });

      // Reset form
      setRequestData({ subject: "", message: "" });

      // Refresh requests
      fetchUserRequests();
    } catch (error) {
      console.error("Error requesting live tutoring:", error);
      toast({
        title: "Request failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsRequesting(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        );
      case "accepted":
        return (
          <Badge variant="success" className="bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Accepted
          </Badge>
        );
      case "declined":
        return (
          <Badge variant="destructive">
            <XCircle className="w-3 h-3 mr-1" />
            Declined
          </Badge>
        );
      case "expired":
        return (
          <Badge variant="outline" className="text-gray-500">
            <Clock className="w-3 h-3 mr-1" />
            Expired
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <PageLayout
      title={
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Zap className="w-6 h-6 mr-3 text-blue-600" />
          Request Live Tutoring
        </Box>
      }
    >
      {/* Request Live Tutoring */}
      <Card className="border-blue-200 shadow-lg mb-4">
        {/* <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
          <CardTitle className="flex items-center text-2xl">
            <Zap className="w-6 h-6 mr-3 text-blue-600" />
            Request Live Tutoring
          </CardTitle>
          <CardDescription className="text-base">
            Get instant help from our qualified I Learn Tutors tutors
          </CardDescription>
        </CardHeader> */}
        <CardContent className="p-6">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject *</Label>
                <select
                  id="subject"
                  value={requestData.subject}
                  onChange={(e) =>
                    setRequestData({ ...requestData, subject: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a subject...</option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">What do you need help with?</Label>
                <Input
                  id="message"
                  value={requestData.message}
                  onChange={(e) =>
                    setRequestData({ ...requestData, message: e.target.value })
                  }
                  placeholder="e.g., Quadratic equations, Essay writing..."
                  className="w-full"
                />
              </div>
            </div>

            <div className="flex justify-center">
              <Button
                onClick={handleRequestLiveTutoring}
                disabled={isRequesting}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                {isRequesting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Requesting...
                  </>
                ) : (
                  <>
                    <Video className="w-5 h-5 mr-2" />
                    Request Live Tutor
                  </>
                )}
              </Button>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <div className="text-sm text-blue-800">
                  <p className="font-medium mb-1">How it works:</p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Submit your live tutoring request</li>
                    <li>
                      Available I Learn Tutors tutors will be notified instantly
                    </li>
                    <li>A qualified tutor will accept your request</li>
                    <li>
                      You'll receive a live session link to start immediately
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* User's Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Your Live Tutoring Requests</CardTitle>
          <CardDescription>
            Track your recent live tutoring requests
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
          ) : userRequests.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Video className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>No live tutoring requests yet</p>
              <p className="text-sm">Submit your first request above!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {userRequests.map((request) => (
                <div
                  key={request.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-lg">
                          {request.subject}
                        </h3>
                        {getStatusBadge(request.status)}
                      </div>

                      {request.message && (
                        <p className="text-gray-600 mb-2">
                          "{request.message}"
                        </p>
                      )}

                      <div className="text-sm text-gray-500">
                        <p>Requested: {formatTime(request.requested_at)}</p>
                        {request.tutor_name && (
                          <p className="text-green-600 font-medium mt-1">
                            Accepted by: {request.tutor_name} (
                            {request.tutor_center_role})
                          </p>
                        )}
                      </div>
                    </div>

                    {request.status === "accepted" && request.session_link && (
                      <div className="flex flex-col space-y-2 ml-4">
                        <Button
                          onClick={() => {
                            // Extract session ID from the session link
                            const sessionMatch =
                              request.session_link.match(/\/session\/([^?]+)/);
                            if (sessionMatch) {
                              const sessionId = sessionMatch[1];
                              const tokenMatch =
                                request.session_link.match(/token=([^&]+)/);
                              const token = tokenMatch ? tokenMatch[1] : "";
                              navigate(`/session/${sessionId}?token=${token}`);
                            } else {
                              toast({
                                title: "Invalid Session Link",
                                description:
                                  "Unable to join session. Please contact support.",
                                variant: "destructive",
                              });
                            }
                          }}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Video className="w-4 h-4 mr-2" />
                          Join Session
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </PageLayout>
  );
};

export default LiveTutoringRequest;
