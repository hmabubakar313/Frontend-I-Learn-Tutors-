import {
  BookOpen,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Search,
  Star,
  Users,
  Video,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "../hooks/use-toast";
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
import { Input } from "./ui/input";
import { Label } from "./ui/label";

const FindTutors = () => {
  const { toast } = useToast();
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");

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

  const levels = ["GCSE", "A-Level", "University", "Primary", "Secondary"];

  useEffect(() => {
    fetchTutors();
  }, []);

  const fetchTutors = async () => {
    try {
      setLoading(true);
      // Mock data for now
      const mockTutors = [
        {
          id: "tutor_1",
          name: "Sarah Johnson",
          avatar: null,
          subjects: ["Mathematics", "Physics"],
          levels: ["GCSE", "A-Level"],
          rating: 4.9,
          reviews_count: 127,
          hourly_rate: 25,
          location: "London",
          experience_years: 8,
          qualifications: ["BSc Mathematics", "PGCE"],
          bio: "Experienced mathematics tutor with a passion for helping students achieve their goals.",
          availability: "Available",
          response_time: "< 1 hour",
        },
        {
          id: "tutor_2",
          name: "Michael Chen",
          avatar: null,
          subjects: ["Physics", "Chemistry"],
          levels: ["GCSE", "A-Level", "University"],
          rating: 4.8,
          reviews_count: 89,
          hourly_rate: 30,
          location: "Manchester",
          experience_years: 6,
          qualifications: ["PhD Physics", "MSc Chemistry"],
          bio: "Physics and Chemistry specialist with university teaching experience.",
          availability: "Available",
          response_time: "< 2 hours",
        },
      ];

      setTutors(mockTutors);
    } catch (error) {
      console.error("Error fetching tutors:", error);
      toast({
        title: "Error loading tutors",
        description: "Unable to load tutors. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredTutors = tutors.filter((tutor) => {
    const matchesSearch =
      tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutor.subjects.some((subject) =>
        subject.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    const matchesSubject =
      !selectedSubject || tutor.subjects.includes(selectedSubject);
    const matchesLevel = !selectedLevel || tutor.levels.includes(selectedLevel);
    return matchesSearch && matchesSubject && matchesLevel;
  });

  const handleContactTutor = (tutor) => {
    toast({
      title: "Contact Tutor",
      description: `Contacting ${tutor.name}...`,
    });
  };

  const handleBookSession = (tutor) => {
    toast({
      title: "Book Session",
      description: `Booking session with ${tutor.name}...`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center text-2xl">
            <Users className="w-6 h-6 mr-3 text-blue-600" />
            Find Tutors
          </CardTitle>
          <CardDescription>
            Discover qualified tutors for your subjects
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search Tutors</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="search"
                  placeholder="Search by name or subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <select
                id="subject"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Subjects</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="level">Level</Label>
              <select
                id="level"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Levels</option>
                {levels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tutors List */}
      <Card>
        <CardHeader>
          <CardTitle>Available Tutors</CardTitle>
          <CardDescription>
            {filteredTutors.length} tutor
            {filteredTutors.length !== 1 ? "s" : ""} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
          ) : filteredTutors.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>No tutors found</p>
              <p className="text-sm">Try adjusting your search criteria</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredTutors.map((tutor) => (
                <div
                  key={tutor.id}
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start space-x-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage
                        src={
                          tutor.avatar ||
                          `https://api.dicebear.com/7.x/avataaars/svg?seed=${tutor.name}`
                        }
                        alt={tutor.name}
                      />
                      <AvatarFallback className="bg-blue-500 text-white text-lg">
                        {tutor.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold">
                            {tutor.name}
                          </h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="ml-1 text-sm font-medium">
                                {tutor.rating}
                              </span>
                              <span className="ml-1 text-sm text-gray-500">
                                ({tutor.reviews_count} reviews)
                              </span>
                            </div>
                            <Badge
                              variant="outline"
                              className="text-green-600 border-green-600"
                            >
                              {tutor.availability}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">
                            £{tutor.hourly_rate}
                          </div>
                          <div className="text-sm text-gray-500">per hour</div>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-3">{tutor.bio}</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">
                            Subjects
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {tutor.subjects.map((subject) => (
                              <Badge key={subject} variant="secondary">
                                {subject}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">
                            Levels
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {tutor.levels.map((level) => (
                              <Badge key={level} variant="outline">
                                {level}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-6 text-sm text-gray-500 mb-4">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {tutor.location}
                        </div>
                        <div className="flex items-center">
                          <BookOpen className="w-4 h-4 mr-1" />
                          {tutor.experience_years} years experience
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          Responds {tutor.response_time}
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Button
                          onClick={() => handleContactTutor(tutor)}
                          variant="outline"
                          className="flex-1"
                        >
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                        <Button
                          onClick={() => handleBookSession(tutor)}
                          className="flex-1 bg-blue-600 hover:bg-blue-700"
                        >
                          <Video className="w-4 h-4 mr-2" />
                          Book Session
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FindTutors;
