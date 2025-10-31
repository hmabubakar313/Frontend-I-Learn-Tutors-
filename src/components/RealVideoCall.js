import {
  MessageCircle,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Settings,
  Share,
  Users,
  Video,
  VideoOff,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

const RealVideoCall = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isCallActive, setIsCallActive] = useState(false);
  const [participants, setParticipants] = useState([]);

  useEffect(() => {
    // Initialize video call
    initializeVideoCall();

    return () => {
      // Cleanup
      endCall();
    };
  }, []);

  const initializeVideoCall = async () => {
    try {
      // Mock initialization
      console.log("Initializing video call...");
      toast({
        title: "Video Call Ready",
        description: "Your video call is ready to start.",
      });
    } catch (error) {
      console.error("Error initializing video call:", error);
      toast({
        title: "Video Call Error",
        description: "Failed to initialize video call.",
        variant: "destructive",
      });
    }
  };

  const startCall = () => {
    setIsCallActive(true);
    toast({
      title: "Call Started",
      description: "Your video call has started.",
    });
  };

  const endCall = () => {
    setIsCallActive(false);
    toast({
      title: "Call Ended",
      description: "Your video call has ended.",
    });
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    toast({
      title: isVideoOn ? "Video Off" : "Video On",
      description: `Video has been turned ${isVideoOn ? "off" : "on"}.`,
    });
  };

  const toggleAudio = () => {
    setIsAudioOn(!isAudioOn);
    toast({
      title: isAudioOn ? "Audio Off" : "Audio On",
      description: `Audio has been turned ${isAudioOn ? "off" : "on"}.`,
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Video className="w-6 h-6 text-blue-400" />
            <h1 className="text-xl font-semibold">Video Call</h1>
            {isCallActive && <Badge className="bg-green-500">Live</Badge>}
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-gray-300 border-gray-600">
              {participants.length} participant
              {participants.length !== 1 ? "s" : ""}
            </Badge>
          </div>
        </div>
      </div>

      {/* Video Area */}
      <div className="flex-1 p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-96">
          {/* Local Video */}
          <div className="relative bg-gray-800 rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              {isVideoOn ? (
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <span className="text-2xl font-bold">
                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                      </span>
                    </div>
                    <p className="text-white font-medium">
                      {user?.name || "You"}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <VideoOff className="w-16 h-16 text-gray-400 mb-4 mx-auto" />
                  <p className="text-gray-400">Video is off</p>
                </div>
              )}
            </div>
            <div className="absolute bottom-4 left-4">
              <Badge className="bg-black/50">
                You {!isAudioOn && "(Muted)"}
              </Badge>
            </div>
          </div>

          {/* Remote Video */}
          <div className="relative bg-gray-800 rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              {isCallActive ? (
                <div className="w-full h-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <span className="text-2xl font-bold">T</span>
                    </div>
                    <p className="text-white font-medium">Tutor</p>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <Users className="w-16 h-16 text-gray-400 mb-4 mx-auto" />
                  <p className="text-gray-400">Waiting for others to join...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-gray-800 p-6 border-t border-gray-700">
        <div className="flex items-center justify-center space-x-4">
          {/* Audio Toggle */}
          <Button
            onClick={toggleAudio}
            variant={isAudioOn ? "default" : "destructive"}
            size="lg"
            className="rounded-full w-14 h-14"
          >
            {isAudioOn ? (
              <Mic className="w-6 h-6" />
            ) : (
              <MicOff className="w-6 h-6" />
            )}
          </Button>

          {/* Video Toggle */}
          <Button
            onClick={toggleVideo}
            variant={isVideoOn ? "default" : "destructive"}
            size="lg"
            className="rounded-full w-14 h-14"
          >
            {isVideoOn ? (
              <Video className="w-6 h-6" />
            ) : (
              <VideoOff className="w-6 h-6" />
            )}
          </Button>

          {/* Call Control */}
          <Button
            onClick={isCallActive ? endCall : startCall}
            variant={isCallActive ? "destructive" : "default"}
            size="lg"
            className="rounded-full w-16 h-16"
          >
            {isCallActive ? (
              <PhoneOff className="w-8 h-8" />
            ) : (
              <Phone className="w-8 h-8" />
            )}
          </Button>

          {/* Settings */}
          <Button
            variant="outline"
            size="lg"
            className="rounded-full w-14 h-14 border-gray-600 text-gray-300 hover:text-white"
          >
            <Settings className="w-6 h-6" />
          </Button>

          {/* Chat */}
          <Button
            variant="outline"
            size="lg"
            className="rounded-full w-14 h-14 border-gray-600 text-gray-300 hover:text-white"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>

          {/* Share */}
          <Button
            variant="outline"
            size="lg"
            className="rounded-full w-14 h-14 border-gray-600 text-gray-300 hover:text-white"
          >
            <Share className="w-6 h-6" />
          </Button>
        </div>

        {/* Status */}
        <div className="text-center mt-4">
          <p className="text-gray-400 text-sm">
            {isCallActive ? "Call in progress" : "Ready to start call"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RealVideoCall;
