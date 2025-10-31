import {
  ChevronDown,
  ChevronUp,
  Clock,
  Expand,
  MessageCircle,
  Mic,
  MicOff,
  Minimize,
  Monitor,
  Paperclip,
  Phone,
  PhoneOff,
  Send,
  Settings,
  Users,
  Video,
  VideoOff,
  X,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const LiveSession = () => {
  const { sessionId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [sessionData, setSessionData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);

  const videoRef = useRef(null);
  const callTimer = useRef(null);
  const token = searchParams.get("token");

  useEffect(() => {
    // Simulate session connection
    const connectToSession = async () => {
      setIsConnecting(true);

      // Simulate loading session data
      setTimeout(() => {
        setSessionData({
          id: sessionId,
          tutor: {
            id: "tutor_1",
            name: "Dr. Sarah Johnson",
            subject: "Mathematics",
            avatar:
              "https://images.unsplash.com/photo-1494790108755-2616c560d6d2?w=150&h=150&fit=crop&crop=face",
          },
          student: {
            id: user?.id || "student_1",
            name: user?.name || "Student",
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || "student"}`,
          },
          subject: "Mathematics",
          startTime: new Date().toISOString(),
        });
        setIsConnected(true);
        setIsConnecting(false);

        toast({
          title: "Connected to Session",
          description: "You're now connected to the live tutoring session.",
        });
      }, 2000);
    };

    if (sessionId && token) {
      connectToSession();
    } else {
      toast({
        title: "Invalid Session",
        description: "Session link is invalid or expired.",
        variant: "destructive",
      });
      navigate("/");
    }
  }, [sessionId, token, user, navigate, toast]);

  useEffect(() => {
    if (isConnected) {
      callTimer.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (callTimer.current) {
        clearInterval(callTimer.current);
      }
    };
  }, [isConnected]);

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const endCall = () => {
    toast({
      title: "Session Ended",
      description: "The tutoring session has been ended.",
    });
    navigate(user?.user_type === "student" ? "/student" : "/tutor");
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    toast({
      title: isVideoOn ? "Camera Turned Off" : "Camera Turned On",
      description: isVideoOn
        ? "Your camera is now off"
        : "Your camera is now on",
    });
  };

  const toggleAudio = () => {
    setIsAudioOn(!isAudioOn);
    toast({
      title: isAudioOn ? "Microphone Muted" : "Microphone Unmuted",
      description: isAudioOn ? "You are now muted" : "You are now unmuted",
    });
  };

  const toggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing);
    toast({
      title: isScreenSharing
        ? "Screen Sharing Stopped"
        : "Screen Sharing Started",
      description: isScreenSharing
        ? "Screen sharing has been stopped"
        : "You are now sharing your screen",
    });
  };

  const sendChatMessage = () => {
    if (chatMessage.trim()) {
      const newMessage = {
        id: Date.now(),
        sender: user?.name || "You",
        senderId: user?.id || "current_user",
        message: chatMessage,
        timestamp: new Date().toISOString(),
      };
      setChatMessages((prev) => [...prev, newMessage]);
      setChatMessage("");

      // Simulate tutor response
      setTimeout(() => {
        setChatMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: sessionData?.tutor.name || "Tutor",
            senderId: sessionData?.tutor.id || "tutor",
            message: "Thanks for your question! Let me help you with that.",
            timestamp: new Date().toISOString(),
          },
        ]);
      }, 2000);
    }
  };

  if (isConnecting) {
    return (
      <div className="min-h-screen bg-blue-50 text-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h2 className="text-2xl font-semibold mb-2">Connecting to Session</h2>
          <p className="text-gray-400">
            Please wait while we connect you to your tutor...
          </p>
        </div>
      </div>
    );
  }

  if (!isConnected || !sessionData) {
    return (
      <div className="min-h-screen bg-blue-50 text-gray-800 flex items-center justify-center">
        <div className="text-center">
          <X className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Connection Failed</h2>
          <p className="text-gray-400 mb-4">Unable to connect to the session</p>
          <Button onClick={() => navigate("/")} variant="outline">
            Return to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${isFullscreen ? "fixed inset-0 z-50" : "min-h-screen"} bg-blue-50 text-gray-800`}
    >
      <div className="h-full flex flex-col">
        {/* Session Header */}
        <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <Avatar className="w-10 h-10">
              <AvatarImage src={sessionData.tutor.avatar} />
              <AvatarFallback>
                {sessionData.tutor.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium">{sessionData.subject} Session</div>
              <div className="text-sm text-gray-300">
                with {sessionData.tutor.name}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(callDuration)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm text-green-400">Connected</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="text-gray-800 hover:bg-blue-100"
            >
              {isFullscreen ? (
                <Minimize className="w-4 h-4" />
              ) : (
                <Expand className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex">
          {/* Video Area */}
          <div className={`${isChatOpen ? "flex-1" : "w-full"} relative`}>
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
              {/* Tutor Video */}
              <div className="relative bg-white flex items-center justify-center border-r border-gray-200">
                <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  {isScreenSharing ? (
                    <div className="text-center">
                      <Monitor className="w-16 h-16 mb-4 text-white" />
                      <p className="text-white">Screen Being Shared</p>
                    </div>
                  ) : (
                    <Avatar className="w-32 h-32">
                      <AvatarImage src={sessionData.tutor.avatar} />
                      <AvatarFallback className="text-4xl">
                        {sessionData.tutor.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge
                    variant="secondary"
                    className="bg-blue-100 text-blue-800"
                  >
                    {sessionData.tutor.name}
                  </Badge>
                </div>
              </div>

              {/* Student Video */}
              <div className="relative bg-white flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-green-600 to-blue-600 flex items-center justify-center">
                  {isVideoOn ? (
                    <Avatar className="w-32 h-32">
                      <AvatarImage src={sessionData.student.avatar} />
                      <AvatarFallback className="text-4xl">
                        {sessionData.student.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  ) : (
                    <div className="text-center">
                      <VideoOff className="w-16 h-16 mb-4 text-gray-400" />
                      <p className="text-gray-400">Camera is off</p>
                    </div>
                  )}
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge
                    variant="secondary"
                    className="bg-blue-100 text-blue-800"
                  >
                    {sessionData.student.name} {!isAudioOn && "(Muted)"}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Panel */}
          {isChatOpen && (
            <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Session Chat</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsChatOpen(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.senderId === user?.id ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs p-3 rounded-lg ${
                        msg.senderId === user?.id
                          ? "bg-blue-600 text-white"
                          : "bg-blue-100 text-gray-800"
                      }`}
                    >
                      <div className="text-xs opacity-75 mb-1">
                        {msg.sender}
                      </div>
                      <div className="text-sm">{msg.message}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && sendChatMessage()}
                    placeholder="Type a message..."
                    className="flex-1 bg-white border-gray-300 text-gray-800 placeholder-gray-500 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Button
                    size="sm"
                    onClick={sendChatMessage}
                    disabled={!chatMessage.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Call Controls */}
        <div className="p-6 bg-white border-t border-gray-200">
          <div className="flex items-center justify-center space-x-4">
            <Button
              variant={isAudioOn ? "default" : "destructive"}
              size="lg"
              onClick={toggleAudio}
              className="rounded-full w-14 h-14"
            >
              {isAudioOn ? (
                <Mic className="w-6 h-6" />
              ) : (
                <MicOff className="w-6 h-6" />
              )}
            </Button>

            <Button
              variant={isVideoOn ? "default" : "destructive"}
              size="lg"
              onClick={toggleVideo}
              className="rounded-full w-14 h-14"
            >
              {isVideoOn ? (
                <Video className="w-6 h-6" />
              ) : (
                <VideoOff className="w-6 h-6" />
              )}
            </Button>

            <Button
              variant={isScreenSharing ? "secondary" : "default"}
              size="lg"
              onClick={toggleScreenShare}
              className="rounded-full w-14 h-14"
            >
              <Monitor className="w-6 h-6" />
            </Button>

            <Button
              variant={isChatOpen ? "secondary" : "ghost"}
              size="lg"
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="rounded-full w-14 h-14 text-gray-800 hover:bg-blue-100"
            >
              <MessageCircle className="w-6 h-6" />
            </Button>

            <Button
              variant="destructive"
              size="lg"
              onClick={endCall}
              className="rounded-full w-14 h-14"
            >
              <PhoneOff className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveSession;
