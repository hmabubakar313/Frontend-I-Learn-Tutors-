import { Calendar, ChevronLeft, ChevronRight, Video } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useToast } from "../hooks/use-toast";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import PageLayout from "@/app-layout/PageLayout";

const CalendarBooking = ({
  selectedTutor = null,
  onBookingComplete = null,
}) => {
  const { toast } = useToast();
  const location = useLocation();

  // Get pre-selected tutor from navigation state
  const navigationState = location.state;
  const preSelectedTutor = navigationState?.selectedTutor || selectedTutor;

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [sessionType, setSessionType] = useState("regular");
  const [duration, setDuration] = useState(60);
  const [availableTutors, setAvailableTutors] = useState([]);
  const [selectedTutorId, setSelectedTutorId] = useState(
    preSelectedTutor?.id || "",
  );
  const [availableSlots, setAvailableSlots] = useState([]);
  const [bookingLoading, setBookingLoading] = useState(false);

  // Add Rouma Begum and other tutors to the available tutors list
  const defaultTutors = [
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      subjects: ["Mathematics", "Further Mathematics"],
      rating: 4.9,
      hourlyRate: 45,
      experience: "8 years",
      status: "online",
    },
    {
      id: "2",
      name: "Prof. Michael Chen",
      subjects: ["Physics", "Chemistry"],
      rating: 4.8,
      hourlyRate: 50,
      experience: "12 years",
      status: "online",
    },
    {
      id: "3",
      name: "Rouma Begum",
      subjects: ["English Language", "English Literature", "Science"],
      rating: 4.7,
      hourlyRate: 45,
      experience: "9 years",
      status: "online",
    },
  ];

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
    "Arabic",
    "Computer Science",
    "Art",
    "Music",
  ];

  const sessionTypes = [
    {
      id: "trial",
      name: "Trial Session (30 min - £5)",
      duration: 30,
      price: 5,
    },
    {
      id: "regular",
      name: "Regular Session (60 min)",
      duration: 60,
      price: 45,
    },
    {
      id: "extended",
      name: "Extended Session (90 min)",
      duration: 90,
      price: 65,
    },
  ];

  // Generate available time slots for the selected date
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 20; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, "0")}:${minute
          .toString()
          .padStart(2, "0")}`;
        slots.push({
          time: timeString,
          available: Math.random() > 0.3, // 70% availability
        });
      }
    }
    return slots;
  };

  useEffect(() => {
    setAvailableTutors(defaultTutors);
    if (selectedDate) {
      setAvailableSlots(generateTimeSlots());
    }
  }, [selectedDate]);

  useEffect(() => {
    const selectedSessionType = sessionTypes.find(
      (type) => type.id === sessionType,
    );
    if (selectedSessionType) {
      setDuration(selectedSessionType.duration);
    }
  }, [sessionType]);

  const handleBookSession = async () => {
    if (
      !selectedDate ||
      !selectedTime ||
      !selectedSubject ||
      !selectedTutorId
    ) {
      toast({
        title: "Missing Information",
        description: "Please select date, time, subject, and tutor",
        variant: "destructive",
      });
      return;
    }

    try {
      setBookingLoading(true);

      // Simulate booking process
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast({
        title: "Session Booked Successfully! 🎉",
        description: `Your ${selectedSubject} session is scheduled for ${selectedDate.toLocaleDateString()} at ${selectedTime}`,
        variant: "default",
      });

      // Reset form
      setSelectedDate(null);
      setSelectedTime("");
      setSelectedSubject("");

      if (onBookingComplete) {
        onBookingComplete({
          tutor: availableTutors.find((t) => t.id === selectedTutorId),
          subject: selectedSubject,
          date: selectedDate,
          time: selectedTime,
          type: sessionType,
        });
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast({
        title: "Booking Failed",
        description: "Something went wrong while booking",
        variant: "destructive",
      });
    } finally {
      setBookingLoading(false);
    }
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-10"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        day,
      );
      const isToday = date.getTime() === today.getTime();
      const isSelected =
        selectedDate && date.getTime() === selectedDate.getTime();
      const isPast = date < today;

      days.push(
        <button
          key={day}
          onClick={() => !isPast && setSelectedDate(date)}
          disabled={isPast}
          className={`h-10 w-10 rounded-lg text-sm font-medium transition-colours ${
            isPast
              ? "text-gray-300 cursor-not-allowed"
              : isSelected
                ? "bg-blue-600 text-white"
                : isToday
                  ? "bg-blue-100 text-blue-800 border border-blue-300"
                  : "hover:bg-blue-50 text-gray-700"
          }`}
        >
          {day}
        </button>,
      );
    }

    return (
      <div className="grid grid-cols-7 gap-1">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
          <div
            key={day}
            className="h-10 flex items-center justify-center text-sm font-medium text-gray-500"
          >
            {day}
          </div>
        ))}
        {days}
      </div>
    );
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const selectedSessionType = sessionTypes.find((st) => st.id === sessionType);

  return (
    <PageLayout title="Calendar Booking">
      <Card className="bg-white border border-gray-200 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-6 w-6 text-blue-600" />
            Calendar Booking
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Calendar Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">
                  {currentDate.toLocaleDateString("en-GB", {
                    month: "long",
                    year: "numeric",
                  })}
                </h3>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateMonth(-1)}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateMonth(1)}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              {renderCalendar()}
            </div>

            {/* Booking Form */}
            <div className="space-y-6">
              {/* Tutor Selection */}
              {!selectedTutor && (
                <div>
                  <label
                    htmlFor="select-tutor"
                    className="block text-sm font-medium mb-2"
                  >
                    Select Tutor
                  </label>
                  <select
                    value={selectedTutorId}
                    onChange={(e) => setSelectedTutorId(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Choose a tutor...</option>
                    {availableTutors.map((tutor) => (
                      <option key={tutor.id} value={tutor.id}>
                        {tutor.name} - {tutor.subjects?.join(", ")} (£
                        {tutor.hourlyRate}/hr)
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Subject Selection */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium mb-2"
                >
                  Subject
                </label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select subject...</option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              {/* Session Type */}
              <div>
                <label
                  htmlFor="session-type"
                  className="block text-sm font-medium mb-2"
                >
                  Session Type
                </label>
                <div className="space-y-2">
                  {sessionTypes.map((type) => (
                    <label key={type.id} className="flex items-center">
                      <input
                        type="radio"
                        name="sessionType"
                        value={type.id}
                        checked={sessionType === type.id}
                        onChange={(e) => setSessionType(e.target.value)}
                        className="mr-3"
                      />
                      <span className="text-sm">
                        {type.name}
                        {type.price && (
                          <span className="text-green-600 ml-1">
                            £{type.price}
                          </span>
                        )}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Available Times */}
              {selectedDate && selectedTutorId && (
                <div>
                  <label
                    htmlFor="available-times"
                    className="block text-sm font-medium mb-2"
                  >
                    Available Times
                  </label>
                  <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
                    {availableSlots.map((slot) => (
                      <button
                        key={slot.time}
                        onClick={() => setSelectedTime(slot.time)}
                        disabled={!slot.available}
                        className={`p-2 text-sm rounded-lg border transition-colours ${
                          !slot.available
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : selectedTime === slot.time
                              ? "bg-blue-600 text-white border-blue-600"
                              : "border-gray-300 hover:border-blue-300 hover:bg-blue-50"
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Booking Summary */}
              {selectedDate &&
                selectedTime &&
                selectedSubject &&
                selectedTutorId && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Booking Summary</h4>
                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="font-medium">Date:</span>{" "}
                        {selectedDate.toLocaleDateString()}
                      </p>
                      <p>
                        <span className="font-medium">Time:</span>{" "}
                        {selectedTime}
                      </p>
                      <p>
                        <span className="font-medium">Subject:</span>{" "}
                        {selectedSubject}
                      </p>
                      <p>
                        <span className="font-medium">Duration:</span>{" "}
                        {duration} minutes
                      </p>
                      {selectedSessionType?.price && (
                        <p>
                          <span className="font-medium">Price:</span> £
                          {selectedSessionType.price}
                        </p>
                      )}
                    </div>
                  </div>
                )}

              {/* Book Button */}
              <Button
                onClick={handleBookSession}
                disabled={
                  !selectedDate ||
                  !selectedTime ||
                  !selectedSubject ||
                  !selectedTutorId ||
                  bookingLoading
                }
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {bookingLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                    Booking...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Video className="h-4 w-4" />
                    Book Video Session
                  </div>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </PageLayout>
  );
};

export default CalendarBooking;
