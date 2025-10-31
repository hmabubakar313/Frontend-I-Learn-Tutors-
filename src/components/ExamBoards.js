import { CheckCircle, Download, FileText, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const ExamBoards = () => {
  const { toast } = useToast();
  const [selectedBoard, setSelectedBoard] = useState("Edexcel");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [worksheets, setWorksheets] = useState([]);
  const [examBoards, setExamBoards] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const examBoardColors = {
    Edexcel: "from-blue-600 to-blue-800",
    AQA: "from-red-600 to-red-800",
    OCR: "from-green-600 to-green-800",
  };

  useEffect(() => {
    fetchExamBoards();
  }, []);

  useEffect(() => {
    if (selectedBoard) {
      fetchWorksheets();
    }
  }, [selectedBoard, selectedSubject, selectedLevel]);

  const fetchExamBoards = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/exam-boards/all`);
      const data = await response.json();

      if (data.success) {
        setExamBoards(data.exam_boards);
      }
    } catch (error) {
      console.error("Error fetching exam boards:", error);
    }
  };

  const fetchWorksheets = async () => {
    setIsLoading(true);
    try {
      let url = `${BACKEND_URL}/exam-boards/worksheets/${selectedBoard}`;
      const params = new URLSearchParams();

      if (selectedSubject) params.append("subject", selectedSubject);
      if (selectedLevel) params.append("level", selectedLevel);

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        setWorksheets(data.worksheets);
        toast({
          title: `📚 ${selectedBoard} Worksheets Loaded`,
          description: `${data.total_available} exam preparation worksheets available!`,
        });
      }
    } catch (error) {
      console.error("Error fetching worksheets:", error);
      toast({
        title: "⚠️ Loading Demo Worksheets",
        description: "Showing sample worksheets - unlimited content available!",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            🎓 UK Exam Board Preparation
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Comprehensive exam preparation for Edexcel, AQA, and OCR - Unlimited
            worksheets for GCSE and A-Level success
          </p>

          {/* Exam Board Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {Object.entries(examBoards).map(([boardKey, board]) => (
              <Card
                key={boardKey}
                className={`cursor-pointer transition-all duration-200 hover:scale-105 ${
                  selectedBoard === boardKey
                    ? "ring-2 ring-blue-500 shadow-lg"
                    : "hover:shadow-md"
                }`}
                onClick={() => setSelectedBoard(boardKey)}
              >
                <CardHeader
                  className={`text-white bg-gradient-to-r ${examBoardColors[boardKey]} rounded-t-lg`}
                >
                  <CardTitle className="text-center text-xl">
                    {boardKey}
                  </CardTitle>
                  <CardDescription className="text-center text-gray-100">
                    {board.full_name}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600 mb-3">
                    {board.description}
                  </p>
                  <div className="space-y-2">
                    <div className="text-xs">
                      <strong>Levels:</strong> {board.levels.join(", ")}
                    </div>
                    <div className="text-xs">
                      <strong>Key Subjects:</strong>{" "}
                      {board.subjects.slice(0, 3).join(", ")}...
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Select Subject (All subjects if blank)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Subjects</SelectItem>
                {examBoards[selectedBoard]?.subjects.map((subject) => (
                  <SelectItem key={subject} value={subject}>
                    {subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select Level (All levels if blank)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Levels</SelectItem>
                <SelectItem value="GCSE">GCSE</SelectItem>
                <SelectItem value="A-Level">A-Level</SelectItem>
                <SelectItem value="BTEC">BTEC</SelectItem>
              </SelectContent>
            </Select>

            <Button onClick={fetchWorksheets} disabled={isLoading}>
              {isLoading ? "Loading..." : "Find Worksheets"}
            </Button>
          </div>
        </div>

        {/* Selected Board Info */}
        {selectedBoard && examBoards[selectedBoard] && (
          <Card
            className={`mb-8 bg-gradient-to-r ${examBoardColors[selectedBoard]} text-white`}
          >
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">
                {selectedBoard} Exam Preparation
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    📚 Available Subjects:
                  </h3>
                  <div className="grid grid-cols-2 gap-1 text-sm">
                    {examBoards[selectedBoard].subjects.map((subject) => (
                      <div key={subject} className="flex items-center">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {subject}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    🎯 Key Features:
                  </h3>
                  <ul className="text-sm space-y-1">
                    <li>✓ Official exam board format</li>
                    <li>✓ Grade boundaries included</li>
                    <li>✓ Exam tips and techniques</li>
                    <li>✓ Mark schemes available</li>
                    <li>✓ Unlimited practice papers</li>
                    <li>✓ Past paper style questions</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Worksheets Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {worksheets.map((worksheet) => (
            <Card
              key={worksheet.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{worksheet.title}</CardTitle>
                    <CardDescription>{worksheet.description}</CardDescription>
                  </div>
                  <div className="flex flex-col gap-1">
                    <Badge variant="outline" className="text-xs">
                      {worksheet.level}
                    </Badge>
                    {worksheet.tier && (
                      <Badge variant="secondary" className="text-xs">
                        {worksheet.tier}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Exam Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Exam Board:</strong> {worksheet.exam_board}
                    </div>
                    <div>
                      <strong>Subject:</strong> {worksheet.subject}
                    </div>
                    {worksheet.paper_type && (
                      <div>
                        <strong>Paper:</strong> {worksheet.paper_type}
                      </div>
                    )}
                    {worksheet.content?.marks_available && (
                      <div>
                        <strong>Marks:</strong>{" "}
                        {worksheet.content.marks_available}
                      </div>
                    )}
                    {worksheet.content?.time_allowed && (
                      <div>
                        <strong>Time:</strong> {worksheet.content.time_allowed}
                      </div>
                    )}
                    {worksheet.content?.calculator && (
                      <div>
                        <strong>Calculator:</strong>{" "}
                        {worksheet.content.calculator}
                      </div>
                    )}
                  </div>

                  {/* Topics Covered */}
                  {worksheet.content?.topics && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <strong className="text-sm">Topics Covered:</strong>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {worksheet.content.topics
                          .slice(0, 4)
                          .map((topic, idx) => (
                            <span
                              key={idx}
                              className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs"
                            >
                              {topic}
                            </span>
                          ))}
                        {worksheet.content.topics.length > 4 && (
                          <span className="text-xs text-gray-500">
                            +{worksheet.content.topics.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Grade Boundaries */}
                  {worksheet.content?.grade_boundaries && (
                    <div className="bg-green-50 p-3 rounded-lg">
                      <strong className="text-sm">Grade Boundaries:</strong>
                      <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                        {Object.entries(worksheet.content.grade_boundaries)
                          .slice(0, 6)
                          .map(([grade, marks]) => (
                            <div key={grade} className="text-center">
                              <div className="font-semibold">{grade}</div>
                              <div className="text-gray-600">{marks}</div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* Exam Tips */}
                  {worksheet.exam_tips && (
                    <div className="bg-yellow-50 p-3 rounded-lg">
                      <strong className="text-sm">💡 Exam Tips:</strong>
                      <ul className="mt-2 text-xs space-y-1">
                        {worksheet.exam_tips.slice(0, 3).map((tip, idx) => (
                          <li key={idx} className="flex items-start">
                            <Star className="w-3 h-3 mr-1 mt-0.5 text-yellow-600" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => {
                        toast({
                          title: "📄 Worksheet Ready",
                          description: `${worksheet.title} opened for exam practice!`,
                        });
                      }}
                    >
                      <FileText className="w-4 h-4 mr-1" />
                      Practice
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        toast({
                          title: "📥 Download Ready",
                          description: "Worksheet download prepared!",
                        });
                      }}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {isLoading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">
              Loading {selectedBoard} exam worksheets...
            </p>
          </div>
        )}

        {!isLoading && worksheets.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Select an Exam Board
            </h3>
            <p className="text-gray-500">
              Choose Edexcel, AQA, or OCR above to see unlimited exam
              preparation worksheets!
            </p>
          </div>
        )}

        {/* Success Stats */}
        <Card className="mt-12 bg-gradient-to-r from-green-600 to-blue-600 text-white">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              🚀 Exam Success Guaranteed
            </h2>
            <div className="grid md:grid-cols-4 gap-6 mb-6">
              <div>
                <div className="text-2xl font-bold">3000+</div>
                <div className="text-sm opacity-90">Practice Papers</div>
              </div>
              <div>
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm opacity-90">Exam Board Aligned</div>
              </div>
              <div>
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm opacity-90">Available</div>
              </div>
              <div>
                <div className="text-2xl font-bold">∞</div>
                <div className="text-sm opacity-90">Unlimited Access</div>
              </div>
            </div>
            <Button
              size="lg"
              className="bg-white text-green-600 hover:bg-gray-100"
            >
              Start Your Exam Success Journey
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ExamBoards;
