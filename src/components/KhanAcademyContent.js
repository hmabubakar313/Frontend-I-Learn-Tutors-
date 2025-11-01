import {
  Award,
  BookOpen,
  Brain,
  Calculator,
  Clock,
  FlaskConical,
  Globe,
  Lightbulb,
  Play,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../hooks/use-toast";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";

const KhanAcademyContent = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedKeyStage, setSelectedKeyStage] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("mathematics");

  // UK Key Stages structure like Khan Academy
  const keyStages = [
    { id: "all", name: "All Levels", description: "Browse all content" },
    {
      id: "ks1",
      name: "Key Stage 1",
      description: "Ages 5-7 (Years 1-2)",
      grades: "Reception to Year 2",
    },
    {
      id: "ks2",
      name: "Key Stage 2",
      description: "Ages 7-11 (Years 3-6)",
      grades: "Years 3-6",
    },
    {
      id: "ks3",
      name: "Key Stage 3",
      description: "Ages 11-14 (Years 7-9)",
      grades: "Years 7-9",
    },
    {
      id: "ks4",
      name: "Key Stage 4",
      description: "Ages 14-16 (Years 10-11)",
      grades: "GCSE Years",
    },
    {
      id: "ks5",
      name: "Key Stage 5",
      description: "Ages 16-18 (Years 12-13)",
      grades: "A-Level Years",
    },
  ];

  // Khan Academy style subjects with UK curriculum
  const subjects = {
    mathematics: {
      name: "Mathematics",
      icon: <Calculator className="w-8 h-8" />,
      colour: "bg-blue-500",
      description: "Numbers, Algebra, Geometry, Statistics",
      keyStages: {
        ks1: [
          {
            id: "counting",
            title: "Counting and Numbers",
            lessons: 15,
            mastery: 85,
          },
          {
            id: "addition",
            title: "Addition and Subtraction",
            lessons: 20,
            mastery: 92,
          },
          {
            id: "shapes",
            title: "Shapes and Patterns",
            lessons: 12,
            mastery: 78,
          },
        ],
        ks2: [
          {
            id: "multiplication",
            title: "Multiplication and Division",
            lessons: 25,
            mastery: 88,
          },
          {
            id: "fractions",
            title: "Fractions and Decimals",
            lessons: 30,
            mastery: 75,
          },
          {
            id: "measurement",
            title: "Measurement and Data",
            lessons: 18,
            mastery: 82,
          },
        ],
        ks3: [
          {
            id: "algebra",
            title: "Algebra Foundations",
            lessons: 35,
            mastery: 70,
          },
          {
            id: "geometry",
            title: "Geometry and Measures",
            lessons: 28,
            mastery: 85,
          },
          {
            id: "statistics",
            title: "Statistics and Probability",
            lessons: 22,
            mastery: 90,
          },
        ],
        ks4: [
          {
            id: "quadratics",
            title: "Quadratic Equations",
            lessons: 40,
            mastery: 65,
          },
          {
            id: "trigonometry",
            title: "Trigonometry",
            lessons: 32,
            mastery: 78,
          },
          {
            id: "calculus-intro",
            title: "Introduction to Calculus",
            lessons: 25,
            mastery: 60,
          },
        ],
        ks5: [
          {
            id: "advanced-calculus",
            title: "Advanced Calculus",
            lessons: 45,
            mastery: 55,
          },
          {
            id: "further-maths",
            title: "Further Mathematics",
            lessons: 50,
            mastery: 48,
          },
          {
            id: "statistics-advanced",
            title: "Advanced Statistics",
            lessons: 35,
            mastery: 72,
          },
        ],
      },
    },
    english: {
      name: "English",
      icon: <BookOpen className="w-8 h-8" />,
      colour: "bg-green-500",
      description: "Reading, Writing, Literature, Grammar",
      keyStages: {
        ks1: [
          {
            id: "phonics",
            title: "Phonics and Reading",
            lessons: 25,
            mastery: 88,
          },
          {
            id: "writing",
            title: "Writing and Spelling",
            lessons: 20,
            mastery: 82,
          },
          {
            id: "stories",
            title: "Stories and Poems",
            lessons: 15,
            mastery: 90,
          },
        ],
        ks2: [
          {
            id: "grammar",
            title: "Grammar and Punctuation",
            lessons: 30,
            mastery: 75,
          },
          {
            id: "comprehension",
            title: "Reading Comprehension",
            lessons: 35,
            mastery: 80,
          },
          {
            id: "creative-writing",
            title: "Creative Writing",
            lessons: 25,
            mastery: 85,
          },
        ],
        ks3: [
          {
            id: "literature",
            title: "English Literature",
            lessons: 40,
            mastery: 70,
          },
          {
            id: "language",
            title: "English Language",
            lessons: 35,
            mastery: 78,
          },
          {
            id: "media",
            title: "Media and Non-Fiction",
            lessons: 20,
            mastery: 82,
          },
        ],
        ks4: [
          {
            id: "gcse-literature",
            title: "GCSE Literature",
            lessons: 50,
            mastery: 65,
          },
          {
            id: "gcse-language",
            title: "GCSE Language",
            lessons: 45,
            mastery: 70,
          },
          {
            id: "exam-prep",
            title: "Exam Preparation",
            lessons: 30,
            mastery: 68,
          },
        ],
        ks5: [
          {
            id: "a-level-literature",
            title: "A-Level Literature",
            lessons: 60,
            mastery: 55,
          },
          {
            id: "a-level-language",
            title: "A-Level Language",
            lessons: 55,
            mastery: 58,
          },
          {
            id: "university-prep",
            title: "University Preparation",
            lessons: 25,
            mastery: 62,
          },
        ],
      },
    },
    science: {
      name: "Science",
      icon: <FlaskConical className="w-8 h-8" />,
      colour: "bg-purple-500",
      description: "Physics, Chemistry, Biology",
      keyStages: {
        ks1: [
          {
            id: "plants-animals",
            title: "Plants and Animals",
            lessons: 18,
            mastery: 85,
          },
          {
            id: "materials",
            title: "Everyday Materials",
            lessons: 15,
            mastery: 88,
          },
          {
            id: "humans",
            title: "Humans and Health",
            lessons: 12,
            mastery: 92,
          },
        ],
        ks2: [
          {
            id: "living-things",
            title: "Living Things",
            lessons: 25,
            mastery: 80,
          },
          {
            id: "states-matter",
            title: "States of Matter",
            lessons: 20,
            mastery: 75,
          },
          {
            id: "forces",
            title: "Forces and Motion",
            lessons: 22,
            mastery: 78,
          },
        ],
        ks3: [
          {
            id: "biology",
            title: "Biology Foundations",
            lessons: 35,
            mastery: 72,
          },
          {
            id: "chemistry",
            title: "Chemistry Foundations",
            lessons: 32,
            mastery: 68,
          },
          {
            id: "physics",
            title: "Physics Foundations",
            lessons: 38,
            mastery: 75,
          },
        ],
        ks4: [
          {
            id: "gcse-biology",
            title: "GCSE Biology",
            lessons: 45,
            mastery: 65,
          },
          {
            id: "gcse-chemistry",
            title: "GCSE Chemistry",
            lessons: 42,
            mastery: 62,
          },
          {
            id: "gcse-physics",
            title: "GCSE Physics",
            lessons: 48,
            mastery: 60,
          },
        ],
        ks5: [
          {
            id: "a-level-biology",
            title: "A-Level Biology",
            lessons: 55,
            mastery: 50,
          },
          {
            id: "a-level-chemistry",
            title: "A-Level Chemistry",
            lessons: 52,
            mastery: 48,
          },
          {
            id: "a-level-physics",
            title: "A-Level Physics",
            lessons: 58,
            mastery: 45,
          },
        ],
      },
    },
    history: {
      name: "History",
      icon: <Globe className="w-8 h-8" />,
      colour: "bg-orange-500",
      description: "British History, World History, Historical Skills",
      keyStages: {
        ks1: [
          {
            id: "past-present",
            title: "Past and Present",
            lessons: 12,
            mastery: 88,
          },
          {
            id: "famous-people",
            title: "Famous People",
            lessons: 15,
            mastery: 85,
          },
          {
            id: "local-history",
            title: "Local History",
            lessons: 10,
            mastery: 90,
          },
        ],
        ks2: [
          {
            id: "british-history",
            title: "British History",
            lessons: 25,
            mastery: 78,
          },
          {
            id: "ancient-civilizations",
            title: "Ancient Civilizations",
            lessons: 22,
            mastery: 82,
          },
          {
            id: "timeline",
            title: "Timeline and Chronology",
            lessons: 18,
            mastery: 85,
          },
        ],
        ks3: [
          {
            id: "medieval",
            title: "Medieval Britain",
            lessons: 30,
            mastery: 75,
          },
          {
            id: "tudors",
            title: "Tudors and Stuarts",
            lessons: 28,
            mastery: 78,
          },
          {
            id: "industrial",
            title: "Industrial Revolution",
            lessons: 25,
            mastery: 80,
          },
        ],
        ks4: [
          {
            id: "gcse-history",
            title: "GCSE History",
            lessons: 45,
            mastery: 68,
          },
          { id: "world-wars", title: "World Wars", lessons: 35, mastery: 72 },
          {
            id: "modern-britain",
            title: "Modern Britain",
            lessons: 30,
            mastery: 70,
          },
        ],
        ks5: [
          {
            id: "a-level-history",
            title: "A-Level History",
            lessons: 55,
            mastery: 58,
          },
          {
            id: "historical-investigation",
            title: "Historical Investigation",
            lessons: 40,
            mastery: 55,
          },
          {
            id: "historiography",
            title: "Historiography",
            lessons: 25,
            mastery: 60,
          },
        ],
      },
    },
  };

  const getMasteryColor = (mastery) => {
    if (mastery >= 90) return "text-green-600 bg-green-100";
    if (mastery >= 75) return "text-blue-600 bg-blue-100";
    if (mastery >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const getMasteryIcon = (mastery) => {
    if (mastery >= 90) return <Trophy className="w-4 h-4" />;
    if (mastery >= 75) return <Star className="w-4 h-4" />;
    if (mastery >= 60) return <Target className="w-4 h-4" />;
    return <Clock className="w-4 h-4" />;
  };

  const handleStartLesson = (subjectId, topicId, topicTitle) => {
    toast({
      title: "🎓 Starting Lesson",
      description: `Beginning ${topicTitle}. Let's learn!`,
    });

    // Navigate to the interactive lesson
    navigate(`/student/lessons/${subjectId}/${topicId}`);
  };

  const handleGetTutor = (subjectName) => {
    toast({
      title: "👨‍🏫 Finding Tutor",
      description: `Looking for expert ${subjectName} tutors for you!`,
    });
    navigate("/student/find-tutors");
  };

  const filteredContent =
    selectedKeyStage === "all"
      ? Object.values(subjects[selectedSubject].keyStages).flat()
      : subjects[selectedSubject].keyStages[selectedKeyStage] || [];

  return (
    <div className="p-8 space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">
          Learn Anything, For Free, Forever
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          World-class education with UK curriculum. Practice at your own pace,
          get expert tutoring when you need it, and master subjects step by
          step.
        </p>
        <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            100,000+ Students
          </div>
          <div className="flex items-center">
            <Trophy className="w-4 h-4 mr-1" />
            500+ Expert Tutors
          </div>
          <div className="flex items-center">
            <Brain className="w-4 h-4 mr-1" />
            AI-Powered Learning
          </div>
        </div>
      </div>

      {/* Key Stage Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="w-5 h-5 mr-2" />
            Choose Your Learning Level
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {keyStages.map((stage) => (
              <Card
                key={stage.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedKeyStage === stage.id
                    ? "ring-2 ring-blue-500 bg-blue-50"
                    : ""
                }`}
                onClick={() => setSelectedKeyStage(stage.id)}
              >
                <CardContent className="p-4 text-center">
                  <h3 className="font-semibold text-sm">{stage.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {stage.description}
                  </p>
                  {stage.grades && (
                    <Badge variant="outline" className="mt-2 text-xs">
                      {stage.grades}
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Subject Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BookOpen className="w-5 h-5 mr-2" />
            Select Subject
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(subjects).map(([subjectId, subject]) => (
              <Card
                key={subjectId}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedSubject === subjectId
                    ? "ring-2 ring-blue-500 bg-blue-50"
                    : ""
                }`}
                onClick={() => setSelectedSubject(subjectId)}
              >
                <CardContent className="p-4 text-center">
                  <div
                    className={`${subject.colour} text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2`}
                  >
                    {subject.icon}
                  </div>
                  <h3 className="font-semibold">{subject.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {subject.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Learning Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Lightbulb className="w-5 h-5 mr-2" />
              {subjects[selectedSubject].name} -
              {selectedKeyStage === "all"
                ? " All Levels"
                : ` ${
                    keyStages.find((ks) => ks.id === selectedKeyStage)?.name
                  }`}
            </div>
            <Button
              onClick={() => handleGetTutor(subjects[selectedSubject].name)}
              className="bg-green-500 hover:bg-green-600"
              size="sm"
            >
              <Users className="w-4 h-4 mr-2" />
              Get Expert Tutor
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredContent.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredContent.map((topic) => (
                <Card
                  key={topic.id}
                  className="hover:shadow-xl transition-all duration-300"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg font-bold text-gray-900 mb-2">
                          {topic.title}
                        </CardTitle>

                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <div className="flex items-center">
                            <BookOpen className="w-4 h-4 mr-1" />
                            {topic.lessons} lessons
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />~
                            {Math.round(topic.lessons * 15)} mins
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium">
                              Mastery Progress
                            </span>
                            <div
                              className={`flex items-center px-2 py-1 rounded-full text-xs font-medium ${getMasteryColor(
                                topic.mastery,
                              )}`}
                            >
                              {getMasteryIcon(topic.mastery)}
                              <span className="ml-1">{topic.mastery}%</span>
                            </div>
                          </div>
                          <Progress value={topic.mastery} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <Button
                        className="w-full"
                        onClick={() =>
                          handleStartLesson(
                            selectedSubject,
                            topic.id,
                            topic.title,
                          )
                        }
                      >
                        <Play className="w-4 h-4 mr-2" />
                        {topic.mastery < 100
                          ? "Continue Learning"
                          : "Review Mastered"}
                      </Button>

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            toast({
                              title: "🧠 AI Assistant",
                              description: `Getting AI help for ${topic.title}`,
                            });
                            navigate("/student/ai-assistant");
                          }}
                        >
                          <Brain className="w-3 h-3 mr-1" />
                          AI Help
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            toast({
                              title: "📝 Practice Mode",
                              description: `Starting practice exercises for ${topic.title}`,
                            });
                            navigate("/student/practice");
                          }}
                        >
                          <Award className="w-3 h-3 mr-1" />
                          Practice
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No content available
              </h3>
              <p className="text-gray-600">
                {selectedKeyStage === "all"
                  ? "This subject is not available yet."
                  : `No ${
                      subjects[selectedSubject].name
                    } content available for ${
                      keyStages.find((ks) => ks.id === selectedKeyStage)?.name
                    }.`}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => navigate("/student/ai-assistant")}
        >
          <CardContent className="p-6 text-center">
            <Brain className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h3 className="font-semibold">AI Assistant</h3>
            <p className="text-sm text-gray-500">Get instant help</p>
          </CardContent>
        </Card>

        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => navigate("/student/find-tutors")}
        >
          <CardContent className="p-6 text-center">
            <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <h3 className="font-semibold">Expert Tutors</h3>
            <p className="text-sm text-gray-500">1-on-1 sessions</p>
          </CardContent>
        </Card>

        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => navigate("/student/practice")}
        >
          <CardContent className="p-6 text-center">
            <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <h3 className="font-semibold">Practice</h3>
            <p className="text-sm text-gray-500">Interactive exercises</p>
          </CardContent>
        </Card>

        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => navigate("/student/progress")}
        >
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <h3 className="font-semibold">Progress</h3>
            <p className="text-sm text-gray-500">Track your learning</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default KhanAcademyContent;
