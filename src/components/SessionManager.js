import {
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  MessageSquare,
  Phone,
  Play,
  User,
  Video,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import VideoCall from "./VideoCall";

const SessionManager = ({ userType = "student" }) => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [showVideoCall, setShowVideoCall] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const endpoint =
        userType === "student"
          ? `/students/${user.id}/upcoming-sessions`
          : `/tutors/${user.id}/sessions`;

      const response = await fetch(`${BACKEND_URL}${endpoint}`);

      if (response.ok) {
        const sessionData = await response.json();
        setSessions(sessionData);
      } else {
        // Show empty state when no sessions or API fails
        setSessions([]);
      }
    } catch (error) {
      console.error("Error fetching sessions:", error);
      toast({
        title: "Error",
        description: "Unable to load sessions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const joinSession = (session) => {
    setActiveSession(session);
    setShowVideoCall(true);

    toast({
      title: "Joining Session",
      description: `Connecting to ${session.subject} session...`,
    });
  };

  const endSession = () => {
    setShowVideoCall(false);
    setActiveSession(null);

    toast({
      title: "Session Ended",
      description: "You have left the video session.",
    });
  };

  const getSessionStatus = (session) => {
    const now = new Date();
    const sessionDate = new Date(session.scheduled_date);
    const timeDiff = sessionDate.getTime() - now.getTime();
    const minutesUntil = Math.floor(timeDiff / (1000 * 60));

    if (minutesUntil < -30) {
      return { status: "past", label: "Completed", colour: "bg-gray-500" };
    } else if (minutesUntil <= 0 && minutesUntil > -30) {
      return { status: "live", label: "Live Now", colour: "bg-green-500" };
    } else if (minutesUntil <= 15) {
      return {
        status: "starting-soon",
        label: "Starting Soon",
        colour: "bg-orange-500",
      };
    } else {
      return { status: "scheduled", label: "Scheduled", colour: "bg-blue-500" };
    }
  };

  const canJoinSession = (session) => {
    const sessionStatus = getSessionStatus(session);
    return (
      sessionStatus.status === "live" ||
      sessionStatus.status === "starting-soon"
    );
  };

  if (showVideoCall && activeSession) {
    return (
      <VideoCall
        sessionId={activeSession.id}
        participantType={userType}
        onCallEnd={endSession}
      />
    );
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {userType === "student" ? "My Sessions" : "Teaching Sessions"}
        </h1>
        <p className="text-gray-600">
          {userType === "student"
            ? "Join your scheduled tutoring sessions"
            : "Manage your tutoring sessions with students"}
        </p>
      </div>

      {sessions.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              No Sessions Scheduled
            </h3>
            <p className="text-gray-500 mb-6">
              {userType === "student"
                ? "You don't have any upcoming sessions. Book a session to get started!"
                : "You don't have any scheduled sessions with students yet."}
            </p>
            <Button>
              {userType === "student" ? "Book a Session" : "View Availability"}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {sessions.map((session) => {
            const sessionStatus = getSessionStatus(session);
            const canJoin = canJoinSession(session);

            return (
              <Card
                key={session.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">
                          {session.subject}
                        </CardTitle>
                        <div className="flex items-center gap-4 mt-1">
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <User className="w-4 h-4" />
                            {userType === "student"
                              ? `with ${session.tutor_name}`
                              : `with ${session.student_name}`}
                          </div>
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <Clock className="w-4 h-4" />
                            {session.duration_minutes} minutes
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <Badge
                        className={`${sessionStatus.colour} text-white mb-2`}
                      >
                        {sessionStatus.label}
                      </Badge>
                      <div className="text-sm text-gray-600">
                        {new Date(session.scheduled_date).toLocaleDateString(
                          "en-GB",
                          {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </div>
                      <div className="text-lg font-semibold">
                        {new Date(session.scheduled_date).toLocaleTimeString(
                          "en-GB",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-gray-600">Confirmed</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Video className="w-4 h-4 text-blue-600" />
                        <span className="text-sm text-gray-600">
                          Video Call
                        </span>
                      </div>
                      {session.session_link && (
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-orange-600" />
                          <span className="text-sm text-gray-600">
                            Session Link Ready
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <Button variant="outline" size="sm">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Message
                      </Button>

                      {canJoin ? (
                        <Button
                          onClick={() => joinSession(session)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Video className="w-4 h-4 mr-2" />
                          Join Session
                        </Button>
                      ) : sessionStatus.status === "past" ? (
                        <Button variant="outline" disabled>
                          <CheckCircle2 className="w-4 h-4 mr-2" />
                          Completed
                        </Button>
                      ) : (
                        <Button variant="outline" disabled>
                          <Clock className="w-4 h-4 mr-2" />
                          Starts in{" "}
                          {Math.floor(
                            (new Date(session.scheduled_date) - new Date()) /
                              (1000 * 60),
                          )}{" "}
                          min
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SessionManager;
