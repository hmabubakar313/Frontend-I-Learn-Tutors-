import {
  Award,
  Brain,
  CheckCircle,
  CheckCircle2,
  Clock,
  CreditCard,
  Lock,
  Play,
  RefreshCw,
  Star,
  Target,
  TrendingUp,
  XCircle,
  Zap,
} from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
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
import { Progress } from "./ui/progress";

const PracticeExercises = () => {
  const { user } = useAuth();
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [filter, setFilter] = useState({
    subject: "all",
    difficulty: "all",
    keyStage: "all",
  });
  const [practiceExercises, setPracticeExercises] = useState([]);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [trialStatus, setTrialStatus] = useState(null);
  const [trialTimeLeft, setTrialTimeLeft] = useState(null);
  const [showTrialExpired, setShowTrialExpired] = useState(false);
  const { toast } = useToast();

  // Check trial status and calculate remaining time
  useEffect(() => {
    if (user && user.user_type === "student") {
      const checkTrialStatus = () => {
        const now = new Date();

        if (user.trial_expires) {
          const trialExpires = new Date(user.trial_expires);
          const timeRemaining = trialExpires - now;

          if (timeRemaining > 0) {
            setTrialStatus("active");
            setTrialTimeLeft(timeRemaining);
          } else {
            setTrialStatus("expired");
            setShowTrialExpired(true);
          }
        } else if (user.subscription_status === "active") {
          setTrialStatus("subscribed");
        } else {
          setTrialStatus("expired");
          setShowTrialExpired(true);
        }
      };

      checkTrialStatus();
      const interval = setInterval(checkTrialStatus, 60000);
      return () => clearInterval(interval);
    }
  }, [user]);

  // Check if user can access practice papers
  const canAccessPractice = () => {
    if (!user) return false;
    if (user.user_type !== "student") return true;

    return trialStatus === "active" || trialStatus === "subscribed";
  };

  // Format trial time remaining
  const formatTimeRemaining = (milliseconds) => {
    if (!milliseconds || milliseconds <= 0) return "Trial Expired";

    const days = Math.floor(milliseconds / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (milliseconds % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `${days}d ${hours}h remaining`;
    if (hours > 0) return `${hours}h ${minutes}m remaining`;
    return `${minutes}m remaining`;
  };

  // Generate comprehensive exercises
  const generateComprehensiveExercises = () => {
    return [
      {
        id: "math_basic_1",
        title: "Basic Arithmetic - Addition & Subtraction",
        subject: "Mathematics",
        keyStage: "Key Stage 1",
        difficulty: "Easy",
        description: "Practice basic addition and subtraction problems",
        duration: 15,
        questions: [
          {
            question: "What is 5 + 3?",
            options: ["6", "7", "8", "9"],
            correct: 2,
            explanation: "5 + 3 = 8",
          },
          {
            question: "What is 10 - 4?",
            options: ["5", "6", "7", "8"],
            correct: 1,
            explanation: "10 - 4 = 6",
          },
        ],
      },
      {
        id: "english_reading_1",
        title: "Reading Comprehension - Simple Stories",
        subject: "English",
        keyStage: "Key Stage 1",
        difficulty: "Easy",
        description: "Read short stories and answer questions",
        duration: 20,
        questions: [
          {
            question: "What is the main character's name in the story?",
            options: ["Tom", "Sam", "Ben", "Jim"],
            correct: 0,
            explanation: "The story mentions Tom as the main character",
          },
        ],
      },
      {
        id: "science_plants_1",
        title: "Plants and Animals - Basic Biology",
        subject: "Science",
        keyStage: "Key Stage 2",
        difficulty: "Medium",
        description: "Learn about plants and animals",
        duration: 25,
        questions: [
          {
            question: "What do plants need to grow?",
            options: [
              "Water only",
              "Sunlight only",
              "Water and sunlight",
              "Nothing",
            ],
            correct: 2,
            explanation:
              "Plants need both water and sunlight to grow through photosynthesis",
          },
        ],
      },
    ];
  };

  // Fetch practice exercises
  useEffect(() => {
    const fetchPracticeExercises = async () => {
      try {
        const exercises = generateComprehensiveExercises();
        setPracticeExercises(exercises);
      } catch (error) {
        console.error("Error fetching exercises:", error);
        toast({
          title: "Error",
          description: "Failed to load practice exercises",
          variant: "destructive",
        });
      }
    };

    fetchPracticeExercises();
  }, [toast]);

  const startExercise = (exercise) => {
    setSelectedExercise(exercise);
    setCurrentQuestion(0);
    setUserAnswers([]);
    setTimeLeft(exercise.duration * 60);
    setIsActive(true);
    setShowResults(false);
    setScore(0);
  };

  const selectAnswer = (answerIndex) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setUserAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < selectedExercise.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      finishExercise();
    }
  };

  const finishExercise = useCallback(() => {
    setIsActive(false);
    calculateScore();
    setShowResults(true);
  }, []);

  const calculateScore = useCallback(() => {
    if (selectedExercise && selectedExercise.questions) {
      const correct = selectedExercise.questions.filter(
        (q, index) => userAnswers[index] === q.correct,
      ).length;
      setScore(Math.round((correct / selectedExercise.questions.length) * 100));
    }
  }, [selectedExercise, userAnswers]);

  const resetExercise = () => {
    setSelectedExercise(null);
    setCurrentQuestion(0);
    setUserAnswers([]);
    setTimeLeft(0);
    setIsActive(false);
    setShowResults(false);
    setScore(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "text-green-600 bg-green-100";
      case "medium":
        return "text-yellow-600 bg-yellow-100";
      case "hard":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const filteredExercises = practiceExercises.filter((exercise) => {
    return (
      (filter.subject === "all" || exercise.subject === filter.subject) &&
      (filter.difficulty === "all" ||
        exercise.difficulty === filter.difficulty) &&
      (filter.keyStage === "all" || exercise.keyStage === filter.keyStage)
    );
  });

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((timeLeft) => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      finishExercise();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, finishExercise]);

  // If trial expired, show lock screen
  if (!canAccessPractice()) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardContent className="p-12 text-center">
            <Lock className="w-20 h-20 mx-auto text-red-500 mb-6" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Practice Papers Locked
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              {trialStatus === "expired"
                ? "Your 3-day free trial has ended. Upgrade to continue accessing practice papers."
                : "Please sign in to access practice papers."}
            </p>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Subscription Benefits:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                  Unlimited practice papers
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                  Free downloads (no £1.50 fee)
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                  24/7 AI tutor access
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                  Progress tracking & analytics
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                onClick={() =>
                  (window.location.href = "/student/subscriptions")
                }
                className="w-full bg-green-600 hover:bg-green-700 text-lg py-3"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Upgrade Now - From £4.99/month
              </Button>
              {!user && (
                <Button
                  variant="outline"
                  onClick={() => (window.location.href = "/auth")}
                  className="w-full"
                >
                  Sign In
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show exercise interface if one is selected
  if (selectedExercise && !showResults) {
    const currentQ = selectedExercise.questions[currentQuestion];

    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {selectedExercise.title}
          </h1>

          {/* Trial Status Display */}
          {user &&
            user.user_type === "student" &&
            trialStatus === "active" &&
            trialTimeLeft && (
              <div className="bg-orange-100 border border-orange-200 rounded-lg px-4 py-2 inline-block">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-orange-600" />
                  <span className="text-orange-800 font-medium">
                    Free Trial: {formatTimeRemaining(trialTimeLeft)}
                  </span>
                </div>
              </div>
            )}
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>
                Question {currentQuestion + 1} of{" "}
                {selectedExercise.questions.length}
              </CardTitle>
              <div className="flex items-center space-x-4">
                <Badge variant="outline">
                  <Clock className="w-3 h-3 mr-1" />
                  {formatTime(timeLeft)}
                </Badge>
                <Button variant="outline" size="sm" onClick={resetExercise}>
                  Exit
                </Button>
              </div>
            </div>
            <Progress
              value={
                (currentQuestion / selectedExercise.questions.length) * 100
              }
            />
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">{currentQ.question}</h3>

              <div className="grid gap-3">
                {currentQ.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={
                      userAnswers[currentQuestion] === index
                        ? "default"
                        : "outline"
                    }
                    className={`justify-start text-left h-auto p-4 transition-all duration-200 transform hover:scale-[1.02] ${
                      userAnswers[currentQuestion] === index
                        ? "bg-blue-500 text-white shadow-md ring-2 ring-blue-200"
                        : "hover:bg-blue-50 hover:border-blue-300 hover:shadow-sm"
                    }`}
                    onClick={() => selectAnswer(index)}
                  >
                    <div className="flex items-center w-full">
                      <div
                        className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-200 ${
                          userAnswers[currentQuestion] === index
                            ? "border-white bg-white transform scale-110"
                            : "border-gray-300"
                        }`}
                      >
                        {userAnswers[currentQuestion] === index && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                        )}
                      </div>
                      <span className="font-medium mr-3">
                        {String.fromCharCode(65 + index)}.
                      </span>
                      <span className="flex-1">{option}</span>
                    </div>
                  </Button>
                ))}
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() =>
                    setCurrentQuestion(Math.max(0, currentQuestion - 1))
                  }
                  disabled={currentQuestion === 0}
                >
                  Previous
                </Button>
                <Button
                  onClick={nextQuestion}
                  disabled={userAnswers[currentQuestion] === undefined}
                >
                  {currentQuestion === selectedExercise.questions.length - 1
                    ? "Finish"
                    : "Next"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show results if exercise is completed
  if (showResults && selectedExercise) {
    const correct = selectedExercise.questions.filter(
      (q, index) => userAnswers[index] === q.correct,
    ).length;
    const total = selectedExercise.questions.length;

    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Exercise Complete!</CardTitle>
            <CardDescription>{selectedExercise.title}</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="text-6xl font-bold text-green-600">{score}%</div>
            <p className="text-lg">
              You got {correct} out of {total} questions correct!
            </p>

            <div className="flex justify-center space-x-4">
              <Button onClick={() => startExercise(selectedExercise)}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
              <Button variant="outline" onClick={resetExercise}>
                Back to Exercises
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Main exercises list view
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Practice Exercises
        </h1>
        <p className="text-lg text-gray-600">
          Comprehensive practice across all subjects and levels
        </p>

        {/* Trial Status Display */}
        {user && user.user_type === "student" && (
          <div className="flex justify-center">
            {trialStatus === "active" && trialTimeLeft && (
              <div className="bg-orange-100 border border-orange-200 rounded-lg px-4 py-2">
                <div className="flex items-center justify-center space-x-2">
                  <Clock className="w-4 h-4 text-orange-600" />
                  <span className="text-orange-800 font-medium">
                    Free Trial: {formatTimeRemaining(trialTimeLeft)}
                  </span>
                </div>
              </div>
            )}
            {trialStatus === "subscribed" && (
              <div className="bg-green-100 border border-green-200 rounded-lg px-4 py-2">
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-green-800 font-medium">
                    Unlimited Access
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Exercises</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Subject</label>
              <select
                className="w-full p-2 border rounded-md"
                value={filter.subject}
                onChange={(e) =>
                  setFilter({ ...filter, subject: e.target.value })
                }
              >
                <option value="all">All Subjects</option>
                <option value="Mathematics">Mathematics</option>
                <option value="English">English</option>
                <option value="Science">Science</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Key Stage
              </label>
              <select
                className="w-full p-2 border rounded-md"
                value={filter.keyStage}
                onChange={(e) =>
                  setFilter({ ...filter, keyStage: e.target.value })
                }
              >
                <option value="all">All Key Stages</option>
                <option value="Key Stage 1">Key Stage 1</option>
                <option value="Key Stage 2">Key Stage 2</option>
                <option value="Key Stage 3">Key Stage 3</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Difficulty
              </label>
              <select
                className="w-full p-2 border rounded-md"
                value={filter.difficulty}
                onChange={(e) =>
                  setFilter({ ...filter, difficulty: e.target.value })
                }
              >
                <option value="all">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exercises Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExercises.map((exercise) => (
          <Card key={exercise.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{exercise.title}</CardTitle>
                <Badge className={getDifficultyColor(exercise.difficulty)}>
                  {exercise.difficulty}
                </Badge>
              </div>
              <CardDescription>
                {exercise.subject} • {exercise.keyStage}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                {exercise.description}
              </p>

              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-1" />
                  {exercise.duration} mins
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Brain className="w-4 h-4 mr-1" />
                  {exercise.questions.length} questions
                </div>
              </div>

              <Button
                className="w-full"
                onClick={() => startExercise(exercise)}
              >
                <Play className="w-4 h-4 mr-2" />
                Start Exercise
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredExercises.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <h3 className="text-lg font-semibold mb-2">No exercises found</h3>
            <p className="text-gray-600">
              Try adjusting your filters to see more exercises.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PracticeExercises;
