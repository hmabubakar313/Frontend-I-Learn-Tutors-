import { Calendar, ChevronLeft, ChevronRight, Clock, Eye } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const FooterCalendar = ({ userType = "student" }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [sessions, setSessions] = useState([]);
  const [_selectedSession, setSelectedSession] = useState(null);
  const [_loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSessions();
  }, [currentDate]);

  const fetchSessions = async () => {
    setLoading(true);
    try {
      const startDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        1,
      );
      const endDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        0,
      );

      // Fetch sessions for the current month
      const sessionPromises = [];
      for (
        let d = new Date(startDate);
        d <= endDate;
        d.setDate(d.getDate() + 1)
      ) {
        const dateStr = d.toISOString().split("T")[0];
        sessionPromises.push(
          fetch(`${BACKEND_URL}/sessions/date/${dateStr}`)
            .then((res) => (res.ok ? res.json() : { sessions: [] }))
            .catch(() => ({ sessions: [] })),
        );
      }

      const allSessions = await Promise.all(sessionPromises);
      const flatSessions = allSessions.flatMap((data) => data.sessions || []);

      // Filter sessions based on user type
      const userSessions = flatSessions.filter((session) => {
        if (userType === "student") {
          return session.student_id === user?.id;
        } else if (userType === "tutor") {
          return session.tutor_id === user?.id;
        }
        return false;
      });

      setSessions(userSessions);
    } catch (error) {
      console.error("Error fetching sessions:", error);
      // Show empty state when no sessions or error
      setSessions([]);
    } finally {
      setLoading(false);
    }
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const getSessionsForDay = (date) => {
    if (!date) return [];
    const dateStr = date.toISOString().split("T")[0];
    return sessions.filter(
      (session) => session.scheduled_date.split("T")[0] === dateStr,
    );
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const handleSessionClick = (session) => {
    setSelectedSession(session);
    toast({
      title: "Session Details",
      description: `${session.subject} session ${
        userType === "student"
          ? `with ${session.tutor_name}`
          : `with ${session.student_name}`
      }`,
    });
  };

  const days = getDaysInMonth(currentDate);
  const today = new Date();

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <Card className="w-full border-t-2 border-blue-500">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            {userType === "student"
              ? "My Sessions Calendar"
              : "Teaching Schedule"}
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth(-1)}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-lg font-semibold min-w-[120px] text-center">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth(1)}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-1 mb-4">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div
              key={day}
              className="text-center text-sm font-medium text-gray-500 p-2"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => {
            const dayStions = day ? getSessionsForDay(day) : [];
            const isToday =
              day &&
              day.getDate() === today.getDate() &&
              day.getMonth() === today.getMonth() &&
              day.getFullYear() === today.getFullYear();

            return (
              <button
                key={index}
                className={`
                  min-h-[80px] p-1 border rounded-lg relative
                  ${
                    day
                      ? "bg-white hover:bg-gray-50 cursor-pointer"
                      : "bg-gray-50"
                  }
                  ${isToday ? "border-blue-500 bg-blue-50" : "border-gray-200"}
                  ${dayStions.length > 0 ? "border-green-300 bg-green-50" : ""}
                `}
                onClick={() => {
                  if (dayStions.length > 0) {
                    handleSessionClick(dayStions[0]);
                  }
                }}
              >
                {day && (
                  <>
                    <div
                      className={`text-sm font-medium ${
                        isToday ? "text-blue-700" : "text-gray-900"
                      }`}
                    >
                      {day.getDate()}
                    </div>
                    {dayStions.length > 0 && (
                      <div className="space-y-1 mt-1">
                        {dayStions.slice(0, 2).map((session, idx) => (
                          <button
                            key={idx}
                            className="text-xs p-1 rounded bg-blue-500 text-white truncate cursor-pointer hover:bg-blue-600"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSessionClick(session);
                            }}
                          >
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {session.time}
                            </div>
                            <div className="truncate">{session.subject}</div>
                          </button>
                        ))}
                        {dayStions.length > 2 && (
                          <div className="text-xs text-center text-gray-600">
                            +{dayStions.length - 2} more
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 mt-4 pt-4 border-t">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-50 border border-blue-500 rounded"></div>
            <span className="text-sm text-gray-600">Today</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-50 border border-green-300 rounded"></div>
            <span className="text-sm text-gray-600">Has Sessions</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-sm text-gray-600">Session Time</span>
          </div>
        </div>

        {/* Quick Session Summary */}
        {sessions.length > 0 && (
          <div className="mt-4 pt-4 border-t">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">
              Upcoming Sessions (
              {
                sessions.filter((s) => new Date(s.scheduled_date) >= today)
                  .length
              }
              )
            </h4>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {sessions
                .filter((s) => new Date(s.scheduled_date) >= today)
                .slice(0, 3)
                .map((session) => (
                  <button
                    key={session.id}
                    className="flex items-center justify-between p-2 bg-gray-50 rounded cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSessionClick(session)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">
                          {new Date(
                            session.scheduled_date,
                          ).toLocaleDateString()}
                        </span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {session.subject}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">
                        {session.time}
                      </span>
                      <Eye className="w-4 h-4 text-gray-400" />
                    </div>
                  </button>
                ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FooterCalendar;
