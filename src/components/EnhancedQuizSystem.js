import {
  AlertTriangle,
  Award,
  BookOpen,
  Brain,
  CheckCircle,
  Clock,
  History,
  Play,
  RotateCcw,
  Star,
  Target,
  TrendingUp,
  Trophy,
  XCircle,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";

const EnhancedQuizSystem = () => {
  const { user } = useAuth();

  // State management
  const [availableSubjects, setAvailableSubjects] = useState([]);
  const [availableKeyStages, setAvailableKeyStages] = useState([]);
  const [availableTopics, setAvailableTopics] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedKeyStage, setSelectedKeyStage] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizComplete, setQuizComplete] = useState(false);
  const [quizResult, setQuizResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [quizHistory, setQuizHistory] = useState([]);
  const [userStats, setUserStats] = useState(null);

  const isSubscriber =
    user?.subscription_tier && user?.subscription_tier !== "free";

  // Load data on component mount
  useEffect(() => {
    fetchAvailableSubjects();
    if (user?.id) {
      fetchUserStats();
    }
  }, [user]); // Added user dependency

  useEffect(() => {
    if (selectedSubject) {
      fetchAvailableKeyStages();
    }
  }, [selectedSubject]); // Added selectedSubject dependency

  useEffect(() => {
    if (selectedSubject && selectedKeyStage) {
      fetchAvailableTopics();
    }
  }, [selectedSubject, selectedKeyStage]); // Added dependencies

  // Timer effect
  useEffect(() => {
    let timer;
    if (currentQuiz && timeLeft > 0 && !quizComplete) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && currentQuiz && !quizComplete) {
      handleTimeUp();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, currentQuiz, quizComplete]);

  const fetchAvailableSubjects = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/quizzes/subjects`);
      if (response.ok) {
        const data = await response.json();
        setAvailableSubjects(data.subjects || []);
        if (data.subjects && data.subjects.length > 0) {
          setSelectedSubject(data.subjects[0].name);
        }
      }
    } catch (error) {
      console.error("Failed to fetch subjects:", error);
    }
  };

  const fetchAvailableKeyStages = async () => {
    if (!selectedSubject) return;

    try {
      const response = await fetch(
        `${BACKEND_URL}/quizzes/key-stages/${encodeURIComponent(
          selectedSubject,
        )}`,
      );
      if (response.ok) {
        const data = await response.json();
        setAvailableKeyStages(data.key_stages || []);
        if (data.key_stages && data.key_stages.length > 0) {
          setSelectedKeyStage(data.key_stages[0].stage);
        }
      }
    } catch (error) {
      console.error("Failed to fetch key stages:", error);
    }
  };

  const fetchAvailableTopics = async () => {
    if (!selectedSubject || !selectedKeyStage) return;

    try {
      const response = await fetch(
        `${BACKEND_URL}/quizzes/${encodeURIComponent(
          selectedSubject,
        )}/${selectedKeyStage}/topics`,
      );
      if (response.ok) {
        const data = await response.json();
        setAvailableTopics(data.topics || []);
        setSelectedTopic(""); // Reset topic selection
      }
    } catch (error) {
      console.error("Failed to fetch topics:", error);
    }
  };

  const fetchUserStats = async () => {
    if (!user?.id) return;

    try {
      const response = await fetch(`${BACKEND_URL}/quizzes/stats/${user.id}`);
      if (response.ok) {
        const data = await response.json();
        setUserStats(data);
      }
    } catch (error) {
      console.error("Failed to fetch user stats:", error);
    }
  };

  const fetchQuizHistory = async () => {
    if (!user?.id) return;

    try {
      const response = await fetch(`${BACKEND_URL}/quizzes/results/${user.id}`);
      if (response.ok) {
        const data = await response.json();
        setQuizHistory(data.quiz_results || []);
      }
    } catch (error) {
      console.error("Failed to fetch quiz history:", error);
    }
  };

  const startQuiz = async () => {
    if (!selectedSubject || !selectedKeyStage) {
      alert("Please select a subject and key stage first.");
      return;
    }

    // Check subscription limits (simplified for demo)
    if (!isSubscriber) {
      const freeQuizzesToday = parseInt(
        localStorage.getItem("freeQuizzesToday") || "0",
        10,
      );
      if (freeQuizzesToday >= 2) {
        setShowPaymentModal(true);
        return;
      }
    }

    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/quizzes/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user?.id || "anonymous",
          subject: selectedSubject,
          key_stage: selectedKeyStage,
          topic: selectedTopic || null,
          num_questions: 10,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setCurrentQuiz(data);
          setCurrentQuestionIndex(0);
          setUserAnswers([]);
          setSelectedAnswer(null);
          setQuizComplete(false);
          setQuizResult(null);
          setTimeLeft(data.time_limit || 600);

          // Track free usage
          if (!isSubscriber) {
            const current = parseInt(
              localStorage.getItem("freeQuizzesToday") || "0",
              10,
            );
            localStorage.setItem("freeQuizzesToday", (current + 1).toString());
          }
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to generate quiz");
      }
    } catch (error) {
      console.error("Quiz generation error:", error);
      alert(`Failed to generate quiz: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const selectAnswer = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const nextQuestion = () => {
    // Save current answer
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = selectedAnswer;
    setUserAnswers(newAnswers);
    setSelectedAnswer(null);

    if (currentQuestionIndex < currentQuiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz(newAnswers);
    }
  };

  const handleTimeUp = () => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = selectedAnswer;
    finishQuiz(newAnswers);
  };

  const finishQuiz = async (answers) => {
    setLoading(true);
    try {
      // Get correct answers from original questions (they weren't sent to frontend)
      const correctAnswers = currentQuiz.questions.map((_, index) => index % 4); // Placeholder - will be calculated by backend

      const response = await fetch(`${BACKEND_URL}/quizzes/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quiz_id: currentQuiz.quiz_id,
          user_id: user?.id || "anonymous",
          answers: answers,
          correct_answers: correctAnswers,
        }),
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setQuizResult(result);
          setQuizComplete(true);
          // Refresh user stats
          fetchUserStats();
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to submit quiz");
      }
    } catch (error) {
      console.error("Quiz submission error:", error);
      // Still show local results even if submission fails
      const localResult = calculateLocalResults(answers);
      setQuizResult(localResult);
      setQuizComplete(true);
    } finally {
      setLoading(false);
    }
  };

  const calculateLocalResults = (answers) => {
    // Fallback local calculation if backend fails
    const correct = answers.filter(
      (answer, index) => answer === index % 4,
    ).length;
    const percentage = (correct / currentQuiz.questions.length) * 100;

    let grade = "E";
    if (percentage >= 90) grade = "A*";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 50) grade = "D";

    return {
      score: `${correct}/${currentQuiz.questions.length}`,
      percentage: Math.round(percentage),
      grade: grade,
      correct_count: correct,
      total_questions: currentQuiz.questions.length,
      feedback: percentage >= 60 ? "Good work!" : "Keep practicing!",
    };
  };

  const resetQuiz = () => {
    setCurrentQuiz(null);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setSelectedAnswer(null);
    setQuizComplete(false);
    setQuizResult(null);
    setTimeLeft(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case "A*":
        return "text-purple-600";
      case "A":
        return "text-green-600";
      case "B":
        return "text-blue-600";
      case "C":
        return "text-yellow-600";
      case "D":
        return "text-orange-600";
      case "E":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const toggleHistory = async () => {
    setShowHistory(!showHistory);
    if (!showHistory && quizHistory.length === 0) {
      await fetchQuizHistory();
    }
  };

  // Quiz Results View
  if (quizComplete && quizResult) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardHeader className="text-center">
            <div className="mb-4">
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${
                  quizResult.percentage >= 70 ? "bg-green-100" : "bg-orange-100"
                }`}
              >
                {quizResult.percentage >= 70 ? (
                  <Trophy className="w-8 h-8 text-green-600" />
                ) : (
                  <Award className="w-8 h-8 text-orange-600" />
                )}
              </div>
            </div>
            <CardTitle className="text-3xl font-bold">Quiz Complete!</CardTitle>
            <p className="text-gray-600">
              {selectedSubject} • {selectedKeyStage}{" "}
              {selectedTopic && `• ${selectedTopic}`}
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Score Display */}
            <div className="text-center">
              <div className="text-6xl font-bold mb-2">
                <span className={getGradeColor(quizResult.grade)}>
                  {quizResult.grade}
                </span>
              </div>
              <div className="text-2xl font-semibold text-gray-800 mb-2">
                {quizResult.score} ({quizResult.percentage}%)
              </div>
              <p className="text-gray-600">{quizResult.feedback}</p>
            </div>

            {/* Detailed Results */}
            {quizResult.detailed_results && (
              <div>
                <h3 className="text-lg font-semibold mb-3">
                  Review Your Answers
                </h3>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {quizResult.detailed_results.map((result, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border-l-4 ${
                        result.is_correct
                          ? "border-green-500 bg-green-50"
                          : "border-red-500 bg-red-50"
                      }`}
                    >
                      <div className="flex items-start space-x-2">
                        {result.is_correct ? (
                          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <p className="font-medium text-gray-800">
                            {index + 1}. {result.question}
                          </p>
                          {!result.is_correct && (
                            <div className="mt-2 text-sm">
                              <p className="text-red-700">
                                Your answer:{" "}
                                {result.user_answer !== null
                                  ? result.options[result.user_answer]
                                  : "No answer"}
                              </p>
                              <p className="text-green-700">
                                Correct answer:{" "}
                                {result.options[result.correct_answer]}
                              </p>
                              <p className="text-gray-600 mt-1">
                                💡 {result.explanation}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <Button onClick={resetQuiz} variant="outline" className="flex-1">
                <RotateCcw className="w-4 h-4 mr-2" />
                Take Another Quiz
              </Button>
              <Button
                onClick={() => {
                  window.location.href = "/student";
                }}
                className="flex-1"
              >
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Active Quiz View
  if (currentQuiz && !quizComplete) {
    const question = currentQuiz.questions[currentQuestionIndex];
    const progress =
      ((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100;

    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">
                  {selectedSubject} Quiz
                </CardTitle>
                <p className="text-gray-600">
                  Question {currentQuestionIndex + 1} of{" "}
                  {currentQuiz.questions.length}
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center text-orange-600 mb-1">
                  <Clock className="w-4 h-4 mr-1" />
                  <span className="font-mono font-bold">
                    {formatTime(timeLeft)}
                  </span>
                </div>
                <div className="text-sm text-gray-500">Time remaining</div>
              </div>
            </div>
            <Progress value={progress} className="mt-4" />
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                {question.question}
              </h2>

              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => selectAnswer(index)}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 transform hover:scale-[1.02] ${
                      selectedAnswer === index
                        ? "border-blue-500 bg-blue-50 shadow-md ring-2 ring-blue-200"
                        : "border-gray-200 hover:border-blue-300 hover:bg-gray-50 hover:shadow-sm"
                    }`}
                  >
                    <div className="flex items-center">
                      <div
                        className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-200 ${
                          selectedAnswer === index
                            ? "border-blue-500 bg-blue-500 transform scale-110"
                            : "border-gray-300"
                        }`}
                      >
                        {selectedAnswer === index && (
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        )}
                      </div>
                      <span
                        className={`text-gray-800 font-medium ${
                          selectedAnswer === index ? "text-blue-800" : ""
                        }`}
                      >
                        {option}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between">
              <div className="text-sm text-gray-500">
                💡 Choose the best answer for each question
              </div>
              <Button
                onClick={nextQuestion}
                disabled={selectedAnswer === null}
                className="min-w-32"
              >
                {currentQuestionIndex < currentQuiz.questions.length - 1
                  ? "Next Question"
                  : "Finish Quiz"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Quiz Setup View
  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header with Stats */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <Brain className="w-8 h-8 mr-3 text-blue-500" />📚 British
              Curriculum Quizzes
            </h1>
            <p className="text-gray-600 mt-1">
              Test your knowledge across all Key Stages with curriculum-aligned
              questions
            </p>
          </div>
          <Button
            variant="outline"
            onClick={toggleHistory}
            className="flex items-center"
          >
            <History className="w-4 h-4 mr-2" />
            {showHistory ? "Hide History" : "Quiz History"}
          </Button>
        </div>

        {/* User Stats */}
        {userStats && userStats.total_quizzes > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Quizzes</p>
                    <p className="text-2xl font-bold">
                      {userStats.total_quizzes}
                    </p>
                  </div>
                  <Target className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Average Score</p>
                    <p className="text-2xl font-bold">
                      {userStats.average_score}%
                    </p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Best Subject</p>
                    <p className="text-lg font-bold">
                      {userStats.best_subject || "N/A"}
                    </p>
                  </div>
                  <Star className="w-8 h-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Account Type</p>
                    <p className="text-lg font-bold">
                      {isSubscriber ? "Premium" : "Free"}
                    </p>
                  </div>
                  <Zap className="w-8 h-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Quiz History */}
      {showHistory && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <History className="w-5 h-5 mr-2" />
              Quiz History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {quizHistory.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>No quiz history yet.</p>
                <p className="text-sm">Take your first quiz to get started!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {quizHistory.slice(0, 10).map((quiz, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                  >
                    <div>
                      <h4 className="font-semibold">
                        {quiz.subject} - {quiz.key_stage}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {quiz.topic || "Mixed Topics"}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge
                        className={getGradeColor(quiz.grade)
                          .replace("text-", "bg-")
                          .replace("-600", "-100")}
                      >
                        {quiz.grade}
                      </Badge>
                      <p className="text-sm text-gray-500">
                        {quiz.percentage}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Quiz Setup */}
      <Card>
        <CardContent className="p-6 space-y-6">
          {/* Subscription Status */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-800">
                  {isSubscriber
                    ? `${user?.subscription_tier?.toUpperCase()} Account`
                    : "Free Account"}
                </h3>
                <p className="text-sm text-gray-600">
                  {isSubscriber
                    ? "Unlimited quizzes available"
                    : "2 free quizzes per day"}
                </p>
              </div>
              {!isSubscriber && <Badge variant="warning">Limited Access</Badge>}
            </div>
          </div>

          {/* Subject Selection */}
          <div>
            <label
              htmlFor="choose-subject"
              className="block text-lg font-semibold text-gray-800 mb-3"
            >
              📚 Choose Subject
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {availableSubjects.map((subject) => (
                <button
                  key={subject.name}
                  onClick={() => setSelectedSubject(subject.name)}
                  className={`p-4 rounded-lg border-2 transition-all text-center ${
                    selectedSubject === subject.name
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <div className="text-3xl mb-2">{subject.icon}</div>
                  <span className="font-medium text-sm">{subject.name}</span>
                  <p className="text-xs text-gray-500 mt-1">
                    {subject.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Key Stage Selection */}
          {availableKeyStages.length > 0 && (
            <div>
              <label
                htmlFor="key-stage"
                className="block text-lg font-semibold text-gray-800 mb-3"
              >
                🎓 Key Stage
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {availableKeyStages.map((ks) => (
                  <button
                    key={ks.stage}
                    onClick={() => setSelectedKeyStage(ks.stage)}
                    className={`p-3 rounded-lg border-2 transition-all text-center ${
                      selectedKeyStage === ks.stage
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 hover:border-green-300"
                    }`}
                  >
                    <div className="font-bold">{ks.stage}</div>
                    <div className="text-xs text-gray-600">Ages {ks.ages}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Topic Selection */}
          {availableTopics.length > 0 && (
            <div>
              <label
                htmlFor="topic"
                className="block text-lg font-semibold text-gray-800 mb-3"
              >
                📖 Topic (Optional)
              </label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg text-gray-800"
              >
                <option value="">All Topics (Mixed Quiz)</option>
                {availableTopics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Quiz Info */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">
              📋 Quiz Information:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <ul className="space-y-1">
                <li>• 10 questions per quiz</li>
                <li>• 10 minute time limit</li>
                <li>• Multiple choice format</li>
              </ul>
              <ul className="space-y-1">
                <li>• Immediate detailed feedback</li>
                <li>• British curriculum aligned</li>
                <li>• Graded A* to E scale</li>
              </ul>
            </div>
          </div>

          {/* Start Quiz Button */}
          <Button
            onClick={startQuiz}
            disabled={loading || !selectedSubject || !selectedKeyStage}
            className="w-full text-lg py-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                Generating Quiz...
              </>
            ) : (
              <>
                <Play className="w-5 h-5 mr-2" />
                Start {selectedSubject} {selectedKeyStage} Quiz
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="text-center mb-4">
              <AlertTriangle className="w-12 h-12 text-orange-500 mx-auto mb-3" />
              <h3 className="text-xl font-bold">🔒 Daily Quiz Limit Reached</h3>
            </div>
            <p className="text-gray-600 mb-4 text-center">
              You've used your 2 free quizzes today!
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-blue-800 mb-2">
                💰 Upgrade Benefits:
              </h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>✅ Unlimited quizzes daily</li>
                <li>✅ All Key Stages & subjects</li>
                <li>✅ Detailed progress tracking</li>
                <li>✅ AI homework help</li>
                <li>✅ Video call support</li>
              </ul>
              <p className="text-xs text-blue-600 mt-2">
                Starting at just £4.99/month!
              </p>
            </div>
            <div className="flex space-x-3">
              <Button
                onClick={() => setShowPaymentModal(false)}
                variant="outline"
                className="flex-1"
              >
                Maybe Later
              </Button>
              <Button
                onClick={() => {
                  window.location.href = "/subscription";
                }}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                Upgrade Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedQuizSystem;
