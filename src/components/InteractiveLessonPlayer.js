import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock,
  Lightbulb,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Star,
  Target,
  Trophy,
  Users,
  Video,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "../hooks/use-toast";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";

const InteractiveLessonPlayer = () => {
  const { subjectId, topicId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [lessonComplete, setLessonComplete] = useState(false);
  const [mastery, setMastery] = useState(0);

  // Sample lesson content structure like Khan Academy
  const lessonContent = {
    mathematics: {
      quadratics: {
        title: "Quadratic Equations",
        description: "Learn to solve quadratic equations step by step",
        estimatedTime: "25-30 minutes",
        prerequisites: ["algebra", "linear-equations"],
        steps: [
          {
            type: "video",
            title: "Introduction to Quadratic Equations",
            content:
              "What makes an equation quadratic? Let's explore the general form ax² + bx + c = 0",
            videoUrl: "/videos/quadratics-intro",
            duration: "3:45",
            transcript:
              "A quadratic equation is any equation that can be written in the form ax² + bx + c = 0...",
          },
          {
            type: "explanation",
            title: "Understanding the Standard Form",
            content: (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">
                  Standard Form: ax² + bx + c = 0
                </h3>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p>
                    <strong>Where:</strong>
                  </p>
                  <ul className="list-disc ml-6 space-y-1">
                    <li>
                      <strong>a</strong> ≠ 0 (coefficient of x²)
                    </li>
                    <li>
                      <strong>b</strong> = coefficient of x
                    </li>
                    <li>
                      <strong>c</strong> = constant term
                    </li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Examples:</h4>
                  <div className="bg-gray-50 p-3 rounded">
                    <p>x² + 5x + 6 = 0 → a=1, b=5, c=6</p>
                    <p>2x² - 3x + 1 = 0 → a=2, b=-3, c=1</p>
                  </div>
                </div>
              </div>
            ),
          },
          {
            type: "practice",
            title: "Identify Coefficients",
            question:
              "In the equation 3x² - 7x + 2 = 0, what are the values of a, b, and c?",
            options: [
              { id: "a", text: "a = 3, b = -7, c = 2", correct: true },
              { id: "b", text: "a = 3, b = 7, c = 2", correct: false },
              { id: "c", text: "a = -3, b = 7, c = -2", correct: false },
              { id: "d", text: "a = 2, b = -7, c = 3", correct: false },
            ],
            hint: "Remember: a is the coefficient of x², b is the coefficient of x, and c is the constant term.",
            explanation:
              "In 3x² - 7x + 2 = 0: a = 3 (coefficient of x²), b = -7 (coefficient of x, note the negative sign), c = 2 (constant term).",
          },
          {
            type: "video",
            title: "Factoring Method",
            content: "Learn how to solve quadratics by factoring",
            videoUrl: "/videos/quadratics-factoring",
            duration: "5:20",
          },
          {
            type: "input",
            title: "Solve by Factoring",
            question: "Solve: x² + 5x + 6 = 0",
            correctAnswer: "x = -2, x = -3",
            hint: "Try to factor this as (x + ?)(x + ?) = 0. What two numbers multiply to 6 and add to 5?",
            explanation:
              "x² + 5x + 6 = (x + 2)(x + 3) = 0. Therefore x = -2 or x = -3.",
          },
          {
            type: "video",
            title: "Quadratic Formula",
            content: "The quadratic formula: x = (-b ± √(b² - 4ac)) / 2a",
            videoUrl: "/videos/quadratic-formula",
            duration: "6:15",
          },
          {
            type: "practice",
            title: "Apply the Quadratic Formula",
            question: "Use the quadratic formula to solve: 2x² + 3x - 2 = 0",
            options: [
              { id: "a", text: "x = 1/2, x = -2", correct: true },
              { id: "b", text: "x = -1/2, x = 2", correct: false },
              { id: "c", text: "x = 1, x = -2", correct: false },
              { id: "d", text: "x = -1, x = 2", correct: false },
            ],
            hint: "Use x = (-b ± √(b² - 4ac)) / 2a with a=2, b=3, c=-2",
            explanation:
              "Using the quadratic formula: x = (-3 ± √(9 + 16)) / 4 = (-3 ± 5) / 4. So x = 1/2 or x = -2.",
          },
          {
            type: "mastery",
            title: "Mastery Check",
            questions: [
              {
                question: "Solve: x² - 4x + 3 = 0",
                correctAnswer: "x = 1, x = 3",
                points: 25,
              },
              {
                question: "What is the discriminant of 2x² + 4x + 1 = 0?",
                correctAnswer: "8",
                points: 25,
              },
              {
                question: "Solve using the quadratic formula: x² + 2x - 8 = 0",
                correctAnswer: "x = 2, x = -4",
                points: 50,
              },
            ],
          },
        ],
      },
      algebra: {
        title: "Algebra Foundations",
        description: "Master the basics of algebraic thinking",
        estimatedTime: "20-25 minutes",
        steps: [
          {
            type: "video",
            title: "What is Algebra?",
            content: "Introduction to variables, expressions, and equations",
            videoUrl: "/videos/algebra-intro",
            duration: "4:10",
          },
          {
            type: "explanation",
            title: "Variables and Expressions",
            content: (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">
                  Understanding Variables
                </h3>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p>
                    A <strong>variable</strong> is a letter that represents an
                    unknown number.
                  </p>
                  <p className="mt-2">Common variables: x, y, z, a, b, c</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Examples of Expressions:</h4>
                  <div className="bg-gray-50 p-3 rounded space-y-1">
                    <p>3x + 5 (3 times x plus 5)</p>
                    <p>2y - 7 (2 times y minus 7)</p>
                    <p>x² + 4x + 1 (x squared plus 4x plus 1)</p>
                  </div>
                </div>
              </div>
            ),
          },
          {
            type: "practice",
            title: "Evaluate Expressions",
            question: "If x = 3, what is the value of 2x + 7?",
            options: [
              { id: "a", text: "13", correct: true },
              { id: "b", text: "10", correct: false },
              { id: "c", text: "17", correct: false },
              { id: "d", text: "9", correct: false },
            ],
            hint: "Substitute x = 3 into the expression: 2(3) + 7",
            explanation: "2x + 7 = 2(3) + 7 = 6 + 7 = 13",
          },
        ],
      },
    },
  };

  const currentLesson = lessonContent[subjectId]?.[topicId];
  const currentStepData = currentLesson?.steps[currentStep];
  const totalSteps = currentLesson?.steps.length || 0;
  const progress = totalSteps > 0 ? ((currentStep + 1) / totalSteps) * 100 : 0;

  const handleAnswer = (answerId, isCorrect) => {
    setAnswers({ ...answers, [currentStep]: { answerId, isCorrect } });

    if (isCorrect) {
      toast({
        title: "✅ Correct!",
        description: "Great job! You're mastering this concept.",
      });
      setTimeout(() => {
        if (currentStep < totalSteps - 1) {
          setCurrentStep(currentStep + 1);
          setShowHint(false);
        } else {
          setLessonComplete(true);
          setMastery(85);
        }
      }, 1500);
    } else {
      toast({
        title: "❌ Not quite right",
        description: "Try again! Check the hint if you need help.",
        variant: "destructive",
      });
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
      setShowHint(false);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setShowHint(false);
    }
  };

  const renderStepContent = () => {
    if (!currentStepData) return null;

    switch (currentStepData.type) {
      case "video":
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 rounded-lg aspect-video flex items-center justify-center text-blue-800 border border-blue-200">
              <div className="text-center space-y-4">
                <Video className="w-16 h-16 mx-auto opacity-50" />
                <div>
                  <h3 className="text-lg font-semibold">
                    {currentStepData.title}
                  </h3>
                  <p className="text-sm opacity-75">
                    {currentStepData.content}
                  </p>
                  <p className="text-xs opacity-50 mt-2">
                    Duration: {currentStepData.duration}
                  </p>
                </div>
                <Button
                  className="bg-white text-black hover:bg-gray-100"
                  onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                >
                  {isVideoPlaying ? (
                    <Pause className="w-4 h-4 mr-2" />
                  ) : (
                    <Play className="w-4 h-4 mr-2" />
                  )}
                  {isVideoPlaying ? "Pause" : "Play Video"}
                </Button>
              </div>
            </div>
            <div className="text-center">
              <Button
                onClick={handleNext}
                disabled={currentStep >= totalSteps - 1}
              >
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        );

      case "explanation":
        return (
          <div className="space-y-6">
            <div className="prose max-w-none">{currentStepData.content}</div>
            <div className="text-center">
              <Button
                onClick={handleNext}
                disabled={currentStep >= totalSteps - 1}
              >
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        );

      case "practice": {
        const hasAnswered = answers[currentStep];
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">
                {currentStepData.question}
              </h3>
              {currentStepData.options ? (
                <div className="space-y-3">
                  {currentStepData.options.map((option) => (
                    <Button
                      key={option.id}
                      variant={
                        hasAnswered?.answerId === option.id
                          ? option.correct
                            ? "default"
                            : "destructive"
                          : "outline"
                      }
                      className="w-full text-left justify-start p-4 h-auto"
                      onClick={() =>
                        !hasAnswered && handleAnswer(option.id, option.correct)
                      }
                      disabled={hasAnswered}
                    >
                      <div className="flex items-center">
                        {hasAnswered?.answerId === option.id &&
                          (option.correct ? (
                            <CheckCircle2 className="w-5 h-5 mr-3 text-green-600" />
                          ) : (
                            <XCircle className="w-5 h-5 mr-3 text-red-600" />
                          ))}
                        {option.text}
                      </div>
                    </Button>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Enter your answer..."
                    className="w-full p-3 border rounded-lg"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        const isCorrect =
                          e.target.value.toLowerCase().trim() ===
                          currentStepData.correctAnswer.toLowerCase().trim();
                        handleAnswer(e.target.value, isCorrect);
                      }
                    }}
                  />
                  <Button
                    onClick={() => {
                      const input = document.querySelector("input");
                      const isCorrect =
                        input.value.toLowerCase().trim() ===
                        currentStepData.correctAnswer.toLowerCase().trim();
                      handleAnswer(input.value, isCorrect);
                    }}
                  >
                    Submit Answer
                  </Button>
                </div>
              )}
            </div>

            {showHint && currentStepData.hint && (
              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <div className="flex items-start">
                  <Lightbulb className="w-5 h-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-yellow-800">Hint:</h4>
                    <p className="text-yellow-700">{currentStepData.hint}</p>
                  </div>
                </div>
              </div>
            )}

            {hasAnswered && currentStepData.explanation && (
              <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                <h4 className="font-medium text-green-800 mb-2">
                  Explanation:
                </h4>
                <p className="text-green-700">{currentStepData.explanation}</p>
              </div>
            )}

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setShowHint(!showHint)}
                disabled={hasAnswered}
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                {showHint ? "Hide Hint" : "Show Hint"}
              </Button>

              <div className="space-x-2">
                <Button
                  variant="outline"
                  onClick={() => navigate("/student/ai-assistant")}
                >
                  <Brain className="w-4 h-4 mr-2" />
                  Ask AI
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate("/student/find-tutors")}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Get Tutor
                </Button>
              </div>
            </div>
          </div>
        );
      }

      case "mastery":
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold">Mastery Check</h3>
              <p className="text-gray-600">
                Answer these questions to demonstrate your understanding
              </p>
            </div>

            {currentStepData.questions.map((q, index) => (
              <div key={index} className="bg-purple-50 p-6 rounded-lg">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-semibold">Question {index + 1}</h4>
                  <Badge variant="outline">{q.points} points</Badge>
                </div>
                <p className="mb-4">{q.question}</p>
                <input
                  type="text"
                  placeholder="Your answer..."
                  className="w-full p-3 border rounded-lg"
                />
              </div>
            ))}

            <div className="text-center">
              <Button
                onClick={() => {
                  setLessonComplete(true);
                  setMastery(92);
                  toast({
                    title: "🎉 Lesson Complete!",
                    description:
                      "You've mastered this topic with 92% accuracy!",
                  });
                }}
                className="bg-purple-600 hover:bg-purple-700"
                size="lg"
              >
                <Award className="w-4 h-4 mr-2" />
                Complete Lesson
              </Button>
            </div>
          </div>
        );

      default:
        return <div>Unknown step type</div>;
    }
  };

  if (lessonComplete) {
    return (
      <div className="p-8">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <Trophy className="w-20 h-20 text-yellow-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">Lesson Complete! 🎉</h1>
            <p className="text-lg text-gray-600 mb-6">
              You've successfully completed "{currentLesson?.title}"
            </p>

            <div className="bg-green-50 p-6 rounded-lg mb-6">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <Star className="w-6 h-6 text-yellow-500" />
                <span className="text-2xl font-bold">{mastery}%</span>
                <span className="text-lg">Mastery Achieved</span>
              </div>
              <Progress value={mastery} className="h-3" />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <p className="font-semibold">Time Spent</p>
                <p className="text-sm text-gray-600">
                  {currentLesson?.estimatedTime}
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <Target className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <p className="font-semibold">Steps Completed</p>
                <p className="text-sm text-gray-600">
                  {totalSteps} / {totalSteps}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                onClick={() => navigate("/student/learn")}
                className="w-full"
                size="lg"
              >
                Continue Learning
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setCurrentStep(0);
                    setAnswers({});
                    setLessonComplete(false);
                    setMastery(0);
                  }}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retry Lesson
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate("/student/find-tutors")}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Get Tutor
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!currentLesson) {
    return (
      <div className="p-8">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-4">Lesson Not Found</h1>
            <p className="text-gray-600 mb-6">
              The lesson you're looking for doesn't exist or isn't available
              yet.
            </p>
            <Button onClick={() => navigate("/student/learn")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Learning
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="outline"
              onClick={() => navigate("/student/learn")}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Learning
            </Button>
            <Badge variant="outline">
              Step {currentStep + 1} of {totalSteps}
            </Badge>
          </div>

          <h1 className="text-3xl font-bold mb-2">{currentLesson.title}</h1>
          <p className="text-gray-600 mb-4">{currentLesson.description}</p>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Progress</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Main Content */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              {currentStepData?.type === "video" && (
                <Video className="w-5 h-5 mr-2" />
              )}
              {currentStepData?.type === "practice" && (
                <PenTool className="w-5 h-5 mr-2" />
              )}
              {currentStepData?.type === "explanation" && (
                <BookOpen className="w-5 h-5 mr-2" />
              )}
              {currentStepData?.type === "mastery" && (
                <Trophy className="w-5 h-5 mr-2" />
              )}
              {currentStepData?.title}
            </CardTitle>
          </CardHeader>
          <CardContent>{renderStepContent()}</CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            <SkipBack className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={() => navigate("/student/ai-assistant")}
            >
              <Brain className="w-4 h-4 mr-2" />
              AI Help
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/student/find-tutors")}
            >
              <Users className="w-4 h-4 mr-2" />
              Get Expert Tutor
            </Button>
          </div>

          <Button onClick={handleNext} disabled={currentStep >= totalSteps - 1}>
            Next
            <SkipForward className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InteractiveLessonPlayer;
