import {
  Brain,
  CheckCircle,
  Clock,
  Download,
  FileText,
  Search,
} from "lucide-react";
import React, { useEffect, useState } from "react";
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

const StudyMaterialsNew = () => {
  const { toast } = useToast();
  const [selectedSubject, setSelectedSubject] = useState("Mathematics");
  const [selectedKeyStage, setSelectedKeyStage] = useState("Key Stage 3");
  const [selectedMaterialType, setSelectedMaterialType] = useState("all");
  const [materials, setMaterials] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [userProgress, setUserProgress] = useState({});

  const keyStages = [
    "Key Stage 1",
    "Key Stage 2",
    "Key Stage 3",
    "Key Stage 4",
    "A-Levels",
  ];

  const materialTypes = [
    { id: "all", name: "All Materials", icon: "📚" },
    { id: "worksheet", name: "Worksheets", icon: "📝" },
    { id: "practice_paper", name: "Practice Papers", icon: "📋" },
    { id: "interactive", name: "Interactive", icon: "🎮" },
  ];

  const coreSubjects = [
    { id: "Mathematics", name: "Mathematics", icon: "🔢", colour: "blue" },
    {
      id: "English Literature",
      name: "English Literature",
      icon: "📖",
      colour: "purple",
    },
    {
      id: "English Language",
      name: "English Language",
      icon: "✍️",
      colour: "indigo",
    },
    { id: "Science", name: "Science", icon: "🔬", colour: "green" },
    { id: "Biology", name: "Biology", icon: "🧬", colour: "emerald" },
    { id: "Chemistry", name: "Chemistry", icon: "⚗️", colour: "yellow" },
    { id: "Physics", name: "Physics", icon: "⚡", colour: "orange" },
    { id: "History", name: "History", icon: "🏛️", colour: "amber" },
    { id: "Geography", name: "Geography", icon: "🌍", colour: "teal" },
    { id: "French", name: "French", icon: "🇫🇷", colour: "blue" },
    {
      id: "Computer Science",
      name: "Computer Science",
      icon: "💻",
      colour: "slate",
    },
    {
      id: "Business Studies",
      name: "Business Studies",
      icon: "💼",
      colour: "gray",
    },
  ];

  // Mock data for British curriculum materials
  const britishCurriculumMaterials = {
    Mathematics: {
      "Key Stage 3": [
        {
          id: "math_ks3_1",
          title: "Number and Algebra Foundation",
          description: "Essential number skills and algebraic concepts",
          type: "worksheet",
          difficulty: "Beginner",
          topics: ["Number", "Algebra", "Fractions"],
          timeLimit: "45 minutes",
          examBoard: "AQA",
        },
        {
          id: "math_ks3_2",
          title: "Geometry and Measures",
          description: "Shape, space and measures problems",
          type: "practice_paper",
          difficulty: "Intermediate",
          topics: ["Geometry", "Measures", "Area", "Volume"],
          timeLimit: "60 minutes",
          examBoard: "Edexcel",
        },
      ],
    },
    "English Literature": {
      "Key Stage 3": [
        {
          id: "eng_lit_ks3_1",
          title: "Shakespeare Analysis",
          description: "Understanding themes and language in Shakespeare",
          type: "worksheet",
          difficulty: "Intermediate",
          topics: ["Shakespeare", "Language", "Themes"],
          timeLimit: "50 minutes",
          examBoard: "OCR",
        },
      ],
    },
    Science: {
      "Key Stage 3": [
        {
          id: "sci_ks3_1",
          title: "Cell Biology Basics",
          description: "Introduction to cell structure and function",
          type: "interactive",
          difficulty: "Beginner",
          topics: ["Cells", "Biology", "Microscopy"],
          timeLimit: "40 minutes",
          examBoard: "AQA",
        },
      ],
    },
  };

  // Mock study session templates
  const studySessionTemplates = {
    Mathematics: {
      beginner: { duration: "30 minutes", focus: "Basic concepts" },
      intermediate: { duration: "45 minutes", focus: "Problem solving" },
      advanced: { duration: "60 minutes", focus: "Complex applications" },
    },
    "English Literature": {
      beginner: { duration: "35 minutes", focus: "Text analysis" },
      intermediate: { duration: "50 minutes", focus: "Critical thinking" },
      advanced: { duration: "65 minutes", focus: "Essay writing" },
    },
    Science: {
      beginner: { duration: "40 minutes", focus: "Practical experiments" },
      intermediate: { duration: "55 minutes", focus: "Theory application" },
      advanced: { duration: "70 minutes", focus: "Research methods" },
    },
  };

  useEffect(() => {
    loadMaterials();
  }, [selectedSubject, selectedKeyStage, selectedMaterialType, searchTerm]);

  const loadMaterials = () => {
    const subjectMaterials = britishCurriculumMaterials[selectedSubject];
    if (!subjectMaterials || !subjectMaterials[selectedKeyStage]) {
      setMaterials([]);
      return;
    }

    let filtered = subjectMaterials[selectedKeyStage];

    // Filter by material type
    if (selectedMaterialType !== "all") {
      filtered = filtered.filter(
        (material) => material.type === selectedMaterialType,
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (material) =>
          material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          material.description
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          material.topics.some((topic) =>
            topic.toLowerCase().includes(searchTerm.toLowerCase()),
          ),
      );
    }

    setMaterials(filtered);
  };

  const startAISession = (subject, keyStage, material) => {
    const sessionTemplate = studySessionTemplates[subject];
    if (!sessionTemplate) {
      toast({
        title: "🤖 AI Tutor Starting",
        description: `Creating personalised study session for ${subject}`,
      });
      return;
    }

    const difficultyLevel =
      keyStage.includes("1") || keyStage.includes("2")
        ? "beginner"
        : keyStage.includes("3")
          ? "intermediate"
          : "advanced";

    const session = sessionTemplate[difficultyLevel];

    toast({
      title: "🎓 AI Study Session Started",
      description: `${session.duration} session on ${material?.title || "General Topics"}`,
    });
  };

  const downloadMaterial = (material) => {
    toast({
      title: "📥 Download Started",
      description: `Downloading ${material.title}...`,
    });
    // Simulate download
    setTimeout(() => {
      toast({
        title: "✅ Download Complete",
        description: `${material.title} saved to your device`,
      });
    }, 2000);
  };

  const markComplete = (materialId) => {
    setUserProgress((prev) => ({
      ...prev,
      [materialId]: { completed: true, completedAt: new Date() },
    }));

    toast({
      title: "🎉 Material Completed!",
      description: "Great job! Keep up the excellent work.",
    });
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800 border-green-300";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "Advanced":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "worksheet":
        return "📝";
      case "practice_paper":
        return "📋";
      case "interactive":
        return "🎮";
      default:
        return "📚";
    }
  };
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          British Curriculum Study Materials
        </h1>
        <p className="text-lg text-gray-600">
          Complete worksheets, practice papers and interactive materials for all
          Key Stages
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search materials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Key Stage Filter */}
            <select
              value={selectedKeyStage}
              onChange={(e) => setSelectedKeyStage(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              {keyStages.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>

            {/* Material Type Filter */}
            <select
              value={selectedMaterialType}
              onChange={(e) => setSelectedMaterialType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              {materialTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.icon} {type.name}
                </option>
              ))}
            </select>

            {/* AI Session Button */}
            <Button
              onClick={() =>
                startAISession(selectedSubject, selectedKeyStage, null)
              }
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Brain className="w-4 h-4 mr-2" />
              Start AI Session
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Subject Selection */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {coreSubjects.map((subject) => (
          <Card
            key={subject.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedSubject === subject.id
                ? `ring-2 ring-${subject.colour}-500 bg-${subject.colour}-50`
                : ""
            }`}
            onClick={() => setSelectedSubject(subject.id)}
          >
            <CardContent className="p-4 text-center">
              <div className="text-3xl mb-2">{subject.icon}</div>
              <h3 className="font-semibold text-sm">{subject.name}</h3>
              {britishCurriculumMaterials[subject.id] && (
                <Badge variant="outline" className="mt-2 text-xs">
                  {
                    Object.values(britishCurriculumMaterials[subject.id]).flat()
                      .length
                  }{" "}
                  Materials
                </Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Materials Grid */}
      {materials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((material) => (
            <Card
              key={material.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">
                      {getTypeIcon(material.type)}
                    </span>
                    <Badge className={getDifficultyColor(material.difficulty)}>
                      {material.difficulty}
                    </Badge>
                  </div>
                  {userProgress[material.id]?.completed && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                </div>
                <CardTitle className="text-lg">{material.title}</CardTitle>
                <CardDescription className="text-sm">
                  {material.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Topics */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Topics Covered:</h4>
                  <div className="flex flex-wrap gap-1">
                    {material.topics.map((topic, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Material Info */}
                <div className="flex items-center justify-between text-sm text-gray-600">
                  {material.timeLimit && (
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {material.timeLimit}
                    </div>
                  )}
                  {material.examBoard && (
                    <Badge variant="outline" className="text-xs">
                      {material.examBoard}
                    </Badge>
                  )}
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      onClick={() => downloadMaterial(material)}
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                    <Button
                      onClick={() =>
                        startAISession(
                          selectedSubject,
                          selectedKeyStage,
                          material,
                        )
                      }
                      size="sm"
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      <Brain className="w-4 h-4 mr-1" />
                      AI Help
                    </Button>
                  </div>

                  {!userProgress[material.id]?.completed && (
                    <Button
                      onClick={() => markComplete(material.id)}
                      variant="outline"
                      size="sm"
                      className="w-full border-green-300 hover:bg-green-50"
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Mark Complete
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-medium mb-2">No Materials Found</h3>
            <p className="text-gray-600 mb-4">
              No study materials available for {selectedSubject} at{" "}
              {selectedKeyStage} level.
            </p>
            <Button
              onClick={() => {
                setSelectedKeyStage("Key Stage 3");
                setSelectedMaterialType("all");
                setSearchTerm("");
              }}
              variant="outline"
            >
              Reset Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">
                {
                  Object.values(britishCurriculumMaterials)
                    .flat()
                    .flatMap((stage) => Object.values(stage)).length
                }
              </div>
              <div className="text-sm text-gray-600">Total Materials</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">
                {
                  Object.keys(userProgress).filter(
                    (id) => userProgress[id].completed,
                  ).length
                }
              </div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">
                {coreSubjects.length}
              </div>
              <div className="text-sm text-gray-600">Subjects Available</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">
                {keyStages.length}
              </div>
              <div className="text-sm text-gray-600">Key Stages</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudyMaterialsNew;
