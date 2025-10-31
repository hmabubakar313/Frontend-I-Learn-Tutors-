import {
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  ExternalLink,
  Loader2,
  MessageCircle,
  User,
  Video,
  XCircle,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import api from "../services/api";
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

const MySessions = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (user?.id) {
      fetchSessions();
    }
  }, [user]);

  const fetchSessions = async () => {
    try {
      setLoading(true);
      const mockSessions = [
        {
          id: "session_1",
          tutor_name: "Sarah Johnson",
          tutor_avatar: null,
          subject: "Mathematics",
          topic: "Quadratic Equations",
          scheduled_at: new Date(
            Date.now() + 24 * 60 * 60 * 1000,
          ).toISOString(),
          duration: 60,
          status: "scheduled",
          session_link: "/video-complete?session=session_1",
          notes:
            "Focus on solving quadratic equations using the quadratic formula",
        },
      ];

      setSessions(mockSessions);
    } catch (error) {
      console.error("Error fetching sessions:", error);
      toast({
        title: "Error loading sessions",
        description: "Unable to load your sessions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "scheduled":
        return (
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            <Clock className="w-3 h-3 mr-1" />
            Scheduled
          </Badge>
        );
      case "completed":
        return (
          <Badge variant="success" className="bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completed
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const formatDateTime = (timestamp) => {
    const date = new Date(timestamp);
    return {
      date: date.toLocaleDateString("en-GB"),
      time: date.toLocaleTimeString("en-GB"),
    };
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center text-2xl">
            <Calendar className="w-6 h-6 mr-3 text-blue-600" />
            My Sessions
          </CardTitle>
          <CardDescription>
            View and manage your tutoring sessions
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
          ) : sessions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>No sessions found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {sessions.map((session) => {
                const dateTime = formatDateTime(session.scheduled_at);

                return (
                  <div
                    key={session.id}
                    className="border border-gray-200 rounded-lg p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">
                          {session.subject}
                        </h3>
                        <p className="text-gray-600">{session.topic}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="text-sm text-gray-600">
                            {dateTime.date}
                          </span>
                          <span className="text-sm text-gray-600">
                            {dateTime.time}
                          </span>
                        </div>
                        {getStatusBadge(session.status)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default MySessions;
