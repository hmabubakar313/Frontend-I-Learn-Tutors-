import {
  Award,
  BookOpen,
  CheckCircle,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Filter,
  Loader2,
  Play,
  Search,
  Star,
  Users,
  Video,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const OakWorksheetViewer = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedKeyStage, setSelectedKeyStage] = useState("");
  const [lessons, setLessons] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [loading, setLoading] = useState(false);
  const [generatingWorksheet, setGeneratingWorksheet] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchMode, setSearchMode] = useState(false);
  const [apiKeyUsed, setApiKeyUsed] = useState(false);

  const keyStages = [
    { id: "ks1", name: "Key Stage 1 (Ages 5-7)", description: "Years 1-2" },
    { id: "ks2", name: "Key Stage 2 (Ages 7-11)", description: "Years 3-6" },
    { id: "ks3", name: "Key Stage 3 (Ages 11-14)", description: "Years 7-9" },
    { id: "ks4", name: "Key Stage 4 (Ages 14-16)", description: "Years 10-11" },
  ];

  useEffect(() => {
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (selectedSubject && selectedKeyStage) {
      fetchLessons();
    }
  }, [selectedSubject, selectedKeyStage]);

  const fetchSubjects = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${BACKEND_URL}/oak-academy/subjects`);
      const data = await response.json();

      if (data.success) {
        setSubjects(data.subjects);
        setApiKeyUsed(data.api_key_used);
        if (data.subjects.length > 0) {
          setSelectedSubject(data.subjects[0].id);
        }
      }
    } catch (error) {
      console.error("Error fetching subjects:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLessons = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${BACKEND_URL}/oak-academy/lessons/${selectedSubject}/${selectedKeyStage}`,
      );
      const data = await response.json();

      if (data.success) {
        setLessons(data.lessons);
      }
    } catch (error) {
      console.error("Error fetching lessons:", error);
    } finally {
      setLoading(false);
    }
  };

  const searchLessons = async (query) => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        query: query,
        ...(selectedSubject && { subject: selectedSubject }),
        ...(selectedKeyStage && { key_stage: selectedKeyStage }),
      });

      const response = await fetch(
        `${BACKEND_URL}/oak-academy/search?${params}`,
      );
      const data = await response.json();

      if (data.success) {
        setSearchResults(data.lessons);
        setSearchMode(true);
      }
    } catch (error) {
      console.error("Error searching lessons:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLessonDetails = async (lessonId) => {
    try {
      const response = await fetch(
        `${BACKEND_URL}/oak-academy/lesson/${lessonId}`,
      );
      const data = await response.json();

      if (data.success) {
        setSelectedLesson(data.lesson);
      }
    } catch (error) {
      console.error("Error fetching lesson details:", error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      searchLessons(searchTerm);
    } else {
      setSearchMode(false);
      setSearchResults([]);
    }
  };

  const generateWorksheet = async (lesson) => {
    try {
      setGeneratingWorksheet(true);

      const response = await fetch(
        `${BACKEND_URL}/oak-academy/worksheet/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            lesson_id: lesson.id,
            subject: lesson.subject,
            key_stage: lesson.key_stage,
            user_id: user?.id,
          }),
        },
      );

      const data = await response.json();

      if (data.success) {
        // Create download link for the PDF
        const link = document.createElement("a");
        link.href = data.worksheet_pdf;
        link.download = `${lesson.title.replace(/[^a-z0-9]/gi, "_")}_worksheet.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Show success message
        alert("Worksheet generated successfully! Check your downloads folder.");
      } else {
        alert("Failed to generate worksheet. Please try again.");
      }
    } catch (error) {
      console.error("Error generating worksheet:", error);
      alert("An error occurred while generating the worksheet.");
    } finally {
      setGeneratingWorksheet(false);
    }
  };

  const filteredLessons = lessons.filter(
    (lesson) =>
      lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lesson.description.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const displayLessons = searchMode ? searchResults : filteredLessons;

  const getSubjectColor = (subjectId) => {
    const colors = {
      maths: "bg-blue-500",
      english: "bg-green-500",
      science: "bg-purple-500",
      history: "bg-orange-500",
      geography: "bg-teal-500",
      art: "bg-pink-500",
      music: "bg-indigo-500",
    };
    return colors[subjectId] || "bg-gray-500";
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🎓 Oak National Academy Worksheets
          </h1>
          <p className="text-gray-600">
            Access quality-assured educational content in partnership with Oak
            National Academy
          </p>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg inline-block">
            <p className="text-sm text-blue-800">
              ✨ <strong>I Learn Tutors Partnership:</strong> Premium worksheets
              with full branding and enhanced activities
            </p>
            {apiKeyUsed && (
              <div className="mt-2 flex items-center justify-center gap-2 text-green-700">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm">Live Oak Academy API Connected</span>
              </div>
            )}
          </div>
        </div>

        {/* Advanced Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Search Oak Academy Lessons
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="flex gap-2">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Search for lessons, topics, or subjects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Search className="w-4 h-4" />
                  )}
                </Button>
                {searchMode && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setSearchMode(false);
                      setSearchResults([]);
                      setSearchTerm("");
                    }}
                  >
                    Clear
                  </Button>
                )}
              </div>

              {searchMode && (
                <div className="flex items-center gap-2 text-sm text-blue-600">
                  <Star className="w-4 h-4" />
                  <span>Showing search results for "{searchTerm}"</span>
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Subject Selection */}
        {!searchMode && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Select Subject & Key Stage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a subject...</option>
                    {subjects.map((subject) => (
                      <option key={subject.id} value={subject.id}>
                        {subject.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Key Stage
                  </label>
                  <select
                    value={selectedKeyStage}
                    onChange={(e) => setSelectedKeyStage(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a key stage...</option>
                    {keyStages.map((keyStage) => (
                      <option key={keyStage.id} value={keyStage.id}>
                        {keyStage.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Subject Grid */}
              {subjects.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {subjects.map((subject) => (
                    <button
                      key={subject.id}
                      onClick={() => setSelectedSubject(subject.id)}
                      className={`p-3 rounded-lg text-center transition-all ${
                        selectedSubject === subject.id
                          ? "ring-2 ring-blue-500 bg-blue-50"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full ${getSubjectColor(subject.id)} mx-auto mb-2 flex items-center justify-center text-white text-sm font-bold`}
                      >
                        {subject.title.charAt(0)}
                      </div>
                      <div className="text-xs font-medium text-gray-900">
                        {subject.title}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            <span className="ml-2 text-gray-600">
              {searchMode ? "Searching lessons..." : "Loading lessons..."}
            </span>
          </div>
        )}

        {/* Lesson Details Modal */}
        {selectedLesson && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {selectedLesson.title}
                  </h2>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedLesson(null)}
                  >
                    ×
                  </Button>
                </div>

                <div className="space-y-4">
                  <p className="text-gray-600">{selectedLesson.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">
                        {selectedLesson.duration} minutes
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">
                        {selectedLesson.key_stage?.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{selectedLesson.subject}</Badge>
                    </div>
                  </div>

                  {selectedLesson.objectives &&
                    selectedLesson.objectives.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-2">
                          Learning Objectives:
                        </h4>
                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                          {selectedLesson.objectives.map((objective, index) => (
                            <li key={index}>{objective}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                  {selectedLesson.equipment &&
                    selectedLesson.equipment.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-2">
                          Equipment & Resources:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedLesson.equipment.map((item, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="text-xs"
                            >
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                  <div className="flex gap-2 pt-4 border-t">
                    <Button
                      onClick={() => generateWorksheet(selectedLesson)}
                      disabled={generatingWorksheet}
                      className="flex-1"
                    >
                      {generatingWorksheet ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Download className="w-4 h-4 mr-2" />
                      )}
                      Generate Worksheet
                    </Button>

                    {selectedLesson.video_url && (
                      <Button variant="outline">
                        <Video className="w-4 h-4 mr-2" />
                        Watch Video
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lessons Grid */}
        {displayLessons.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayLessons.map((lesson) => (
              <Card
                key={lesson.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg line-clamp-2">
                        {lesson.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="text-xs">
                          {lesson.key_stage?.toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {lesson.subject}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {lesson.description}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {lesson.duration || 45} min
                      </div>
                      {lesson.quiz_available && (
                        <div className="flex items-center gap-1">
                          <Award className="w-3 h-3" />
                          Quiz Available
                        </div>
                      )}
                    </div>

                    {lesson.unit_title && (
                      <div className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {lesson.unit_title}
                      </div>
                    )}

                    <div className="flex gap-2 pt-3">
                      <Button
                        onClick={() => generateWorksheet(lesson)}
                        disabled={generatingWorksheet}
                        className="flex-1"
                        size="sm"
                      >
                        {generatingWorksheet ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <Download className="w-4 h-4 mr-2" />
                        )}
                        Generate
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => fetchLessonDetails(lesson.id)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>

                      {lesson.video_url && (
                        <Button variant="outline" size="sm">
                          <Play className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading &&
          ((searchMode && searchResults.length === 0) ||
            (!searchMode &&
              selectedSubject &&
              selectedKeyStage &&
              filteredLessons.length === 0)) && (
            <Card className="text-center py-12">
              <CardContent>
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {searchMode ? "No Search Results" : "No Lessons Found"}
                </h3>
                <p className="text-gray-600 mb-6">
                  {searchMode
                    ? `No lessons found matching "${searchTerm}". Try different keywords or clear your search.`
                    : "No lessons available for the selected subject and key stage."}
                </p>
                <Button
                  onClick={() => {
                    if (searchMode) {
                      setSearchMode(false);
                      setSearchResults([]);
                      setSearchTerm("");
                    }
                  }}
                  variant="outline"
                >
                  {searchMode ? "Clear Search" : "Try Different Selection"}
                </Button>
              </CardContent>
            </Card>
          )}

        {/* Getting Started */}
        {!searchMode && (!selectedSubject || !selectedKeyStage) && (
          <Card className="text-center py-12">
            <CardContent>
              <div className="max-w-md mx-auto">
                <BookOpen className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Oak National Academy Partnership
                </h3>
                <p className="text-gray-600 mb-6">
                  Access thousands of high-quality lessons and generate
                  professional worksheets with I Learn Tutors branding.
                </p>
                <div className="bg-blue-50 p-4 rounded-lg text-left">
                  <h4 className="font-semibold text-blue-900 mb-2">
                    Enhanced Features:
                  </h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>✓ Advanced search across all lessons</li>
                    <li>✓ Detailed lesson previews</li>
                    <li>✓ Quality-assured educational content</li>
                    <li>✓ Professional worksheet generation</li>
                    <li>✓ I Learn Tutors branding and copyright</li>
                    <li>✓ Live API integration with Oak Academy</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Footer Partnership Info */}
        <div className="mt-12 text-center">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Educational Partnership
            </h3>
            <p className="text-gray-600 mb-4">
              Content provided through our partnership with Oak National
              Academy, enhanced with I Learn Tutors' premium features and
              branding.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
              <span>© 2024 I Learn Tutors</span>
              <span>•</span>
              <span>In Partnership with Oak National Academy</span>
              <span>•</span>
              <span>Live API Integration</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OakWorksheetViewer;
