import {
  AlertCircle,
  BookOpen,
  Brain,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Lightbulb,
  Play,
  Send,
  Star,
  Target,
  ThumbsDown,
  ThumbsUp,
  Users,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const TeachingAIAssistant = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("mathematics");
  const [teachingMode, setTeachingMode] = useState("step-by-step");
  const [expandedSteps, setExpandedSteps] = useState({});
  const messagesEndRef = useRef(null);
  const { user } = useAuth();
  const { toast } = useToast();

  const subjects = [
    {
      id: "mathematics",
      name: "Mathematics",
      icon: <Calculator className="w-4 h-4" />,
    },
    { id: "physics", name: "Physics", icon: <Target className="w-4 h-4" /> },
    {
      id: "chemistry",
      name: "Chemistry",
      icon: <AlertCircle className="w-4 h-4" />,
    },
    { id: "english", name: "English", icon: <BookOpen className="w-4 h-4" /> },
    { id: "biology", name: "Biology", icon: <Star className="w-4 h-4" /> },
  ];

  const teachingModes = [
    {
      id: "step-by-step",
      name: "Step-by-Step Teaching",
      description: "Detailed explanation with working",
    },
    {
      id: "guided",
      name: "Guided Discovery",
      description: "Learn through questions and hints",
    },
    {
      id: "practice",
      name: "Practice Mode",
      description: "Work through similar problems",
    },
  ];

  const sampleQuestions = {
    mathematics: [
      "Solve: 2x + 5 = 13",
      "Find the area of a circle with radius 7cm",
      "Solve the quadratic equation: x² + 5x + 6 = 0",
      "Calculate: 3/4 + 2/5",
      "What is the gradient of the line passing through (2,3) and (5,9)?",
      "Factorize: x² - 9",
      "Convert 45° to radians",
    ],
    physics: [
      "Calculate the force needed to accelerate a 5kg object at 2m/s²",
      "A ball is thrown upward with velocity 20m/s. How high does it go?",
      "What is the resistance of a wire with voltage 12V and current 3A?",
      "Calculate the kinetic energy of a 2kg object moving at 5m/s",
    ],
    chemistry: [
      "Balance the equation: Na + Cl₂ → NaCl",
      "Calculate the molecular mass of H₂SO₄",
      "How many moles are in 36g of water (H₂O)?",
      "What happens when acid reacts with metal?",
    ],
    english: [
      "Identify the metaphor in: 'Life is a journey'",
      "What is the difference between simile and metaphor?",
      "Explain the theme of friendship in this text",
      "How do you write a persuasive essay?",
    ],
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    // Welcome message
    setMessages([
      {
        id: 1,
        type: "ai",
        content: `👋 Hi ${user?.name?.split(" ")[0]}! I'm your AI Teaching Assistant. 

I'm here to help you learn by explaining concepts step-by-step, just like a real teacher would. Instead of just giving you answers, I'll show you HOW to solve problems and WHY each step works.

**What makes me special:**
✅ Step-by-step working for maths problems
✅ Clear explanations for each step
✅ Practice similar problems
✅ Available 24/7 for FREE

What would you like to learn today? You can ask me any question or try one of the examples below!`,
        timestamp: new Date(),
        subject: selectedSubject,
        mode: teachingMode,
      },
    ]);
  }, [user, selectedSubject, teachingMode]);

  const generateTeachingResponse = async (question, subject, mode) => {
    // Simulate AI teaching response based on the question
    const responses = {
      mathematics: {
        "solve: 2x + 5 = 13": {
          type: "step-by-step",
          title: "Solving Linear Equation: 2x + 5 = 13",
          explanation:
            "Let me teach you how to solve this step-by-step, just like I would in a classroom:",
          steps: [
            {
              step: 1,
              title: "Write down the equation",
              working: "2x + 5 = 13",
              explanation:
                "We start with the given equation. Our goal is to isolate x (get x by itself on one side).",
            },
            {
              step: 2,
              title: "Subtract 5 from both sides",
              working: "2x + 5 - 5 = 13 - 5\n2x = 8",
              explanation:
                "We subtract 5 from both sides to eliminate the +5 on the left side. Remember: whatever we do to one side, we must do to the other side to keep the equation balanced.",
            },
            {
              step: 3,
              title: "Divide both sides by 2",
              working: "2x ÷ 2 = 8 ÷ 2\nx = 4",
              explanation:
                "Now we divide both sides by 2 to isolate x. This gives us our final answer.",
            },
            {
              step: 4,
              title: "Check our answer",
              working:
                "Substitute x = 4 back into original equation:\n2(4) + 5 = 8 + 5 = 13 ✓",
              explanation:
                "Always check your answer by substituting it back into the original equation. Since we get 13, our answer is correct!",
            },
          ],
          practice: [
            "Now try: 3x + 7 = 22",
            "Challenge: 5x - 8 = 17",
            "Extension: 2x + 3 = x + 10",
          ],
        },
        "find the area of a circle with radius 7cm": {
          type: "step-by-step",
          title: "Finding the Area of a Circle",
          explanation:
            "Let me show you how to calculate the area of a circle step-by-step:",
          steps: [
            {
              step: 1,
              title: "Identify what we know",
              working: "Radius (r) = 7cm",
              explanation:
                "The radius is the distance from the center to the edge of the circle. This is given as 7cm.",
            },
            {
              step: 2,
              title: "Recall the formula",
              working: "Area = πr²",
              explanation:
                "The formula for the area of a circle is π × radius². The π (pi) is approximately 3.14159, and r² means radius × radius.",
            },
            {
              step: 3,
              title: "Substitute the values",
              working: "Area = π × 7²\nArea = π × 49",
              explanation:
                "We substitute r = 7 into the formula. Remember that 7² = 7 × 7 = 49.",
            },
            {
              step: 4,
              title: "Calculate the final answer",
              working:
                "Area = π × 49\nArea = 49π cm²\nArea ≈ 49 × 3.14159 ≈ 153.94 cm²",
              explanation:
                "We can leave the answer as 49π cm² (exact) or calculate the decimal approximation as 153.94 cm².",
            },
          ],
          practice: [
            "Try: Find the area of a circle with radius 5cm",
            "Challenge: Find the area of a circle with diameter 10cm",
            "Real-world: A pizza has radius 15cm. What's its area?",
          ],
        },
      },
      physics: {
        "calculate the force needed to accelerate a 5kg object at 2m/s²": {
          type: "step-by-step",
          title: "Calculating Force using Newton's Second Law",
          explanation:
            "Let me teach you how to use Newton's Second Law to find force:",
          steps: [
            {
              step: 1,
              title: "Identify the given information",
              working:
                "Mass (m) = 5 kg\nAcceleration (a) = 2 m/s²\nForce (F) = ?",
              explanation:
                "First, let's write down what we know and what we need to find. This helps organise our solution.",
            },
            {
              step: 2,
              title: "State Newton's Second Law",
              working: "F = ma",
              explanation:
                "Newton's Second Law states that Force equals Mass times Acceleration. This is one of the most important equations in physics!",
            },
            {
              step: 3,
              title: "Substitute the values",
              working: "F = ma\nF = 5 kg × 2 m/s²",
              explanation:
                "We substitute the known values into the formula. Make sure the units are correct: kg for mass and m/s² for acceleration.",
            },
            {
              step: 4,
              title: "Calculate and include units",
              working: "F = 5 × 2 = 10 N",
              explanation:
                "The answer is 10 Newtons (N). Remember: kg⋅m/s² = N (Newton). Always include units in physics!",
            },
          ],
          practice: [
            "Try: What force is needed to accelerate a 3kg object at 4m/s²?",
            "Challenge: A 1000kg car accelerates at 1.5m/s². Find the force.",
            "Think: Why do heavier objects need more force to accelerate?",
          ],
        },
      },
    };

    const questionKey = question.toLowerCase().trim();
    const subjectResponses = responses[subject] || {};
    const response = subjectResponses[questionKey];

    if (response) {
      return response;
    } else {
      // Default teaching response
      return {
        type: "explanation",
        title: `Understanding: ${question}`,
        explanation: `Great question! Let me help you understand this concept step by step.

**Teaching Approach:**
I would start by breaking this down into smaller, manageable parts and explain each step clearly.

**For ${subject.charAt(0).toUpperCase() + subject.slice(1)}:**
1. First, I'd identify what type of problem this is
2. Then recall the relevant formulas or concepts
3. Show you the step-by-step working
4. Explain WHY each step works
5. Give you similar practice problems

Unfortunately, I don't have a detailed step-by-step solution for this specific question yet, but I'm learning! 

**What you can do:**
- Try rephrasing your question
- Ask a more specific question
- Use one of the sample questions below
- Ask your teacher or get a live tutor for complex problems

Would you like to try a different question or get a Real time tutor for detailed help?`,
        practice: sampleQuestions[subject] || [],
      };
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: "user",
      content: inputMessage,
      timestamp: new Date(),
      subject: selectedSubject,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const teachingResponse = await generateTeachingResponse(
        inputMessage,
        selectedSubject,
        teachingMode,
      );

      const aiMessage = {
        id: Date.now() + 1,
        type: "ai",
        content: teachingResponse,
        timestamp: new Date(),
        subject: selectedSubject,
        mode: teachingMode,
      };

      setMessages((prev) => [...prev, aiMessage]);

      toast({
        title: "🤖 AI Teacher Response",
        description: "Step-by-step explanation ready!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const toggleStepExpansion = (messageId, stepIndex) => {
    const key = `${messageId}-${stepIndex}`;
    setExpandedSteps((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Working copied to clipboard",
    });
  };

  const handleSampleQuestion = (question) => {
    setInputMessage(question);
  };

  const renderMessage = (message) => {
    if (message.type === "user") {
      return (
        <div key={message.id} className="flex justify-end mb-4">
          <div className="bg-blue-500 text-white rounded-lg px-4 py-2 max-w-xs lg:max-w-md">
            <p className="text-sm">{message.content}</p>
            <p className="text-xs opacity-75 mt-1">
              {message.timestamp.toLocaleTimeString()}
            </p>
          </div>
        </div>
      );
    }

    // AI message
    return (
      <div key={message.id} className="flex justify-start mb-6">
        <div className="bg-white border rounded-lg shadow-sm p-4 max-w-full lg:max-w-4xl">
          <div className="flex items-center mb-3">
            <div className="bg-purple-100 p-2 rounded-full mr-3">
              <Brain className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">
                AI Teaching Assistant
              </p>
              <p className="text-xs text-gray-500">
                {message.subject} • {message.mode} •{" "}
                {message.timestamp.toLocaleTimeString()}
              </p>
            </div>
          </div>

          {typeof message.content === "string" ? (
            <div className="prose prose-sm max-w-none">
              {message.content.split("\n").map((line, index) => (
                <p key={index} className="mb-2">
                  {line}
                </p>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {/* Title */}
              {message.content.title && (
                <h3 className="text-lg font-bold text-gray-900 border-b pb-2">
                  {message.content.title}
                </h3>
              )}

              {/* Explanation */}
              {message.content.explanation && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="prose prose-sm max-w-none text-gray-700">
                    {message.content.explanation
                      .split("\n")
                      .map((line, index) => (
                        <p key={index} className="mb-2">
                          {line}
                        </p>
                      ))}
                  </div>
                </div>
              )}

              {/* Step-by-step solution */}
              {message.content.steps && (
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900 flex items-center">
                    <Target className="w-4 h-4 mr-2" />
                    Step-by-Step Solution:
                  </h4>
                  {message.content.steps.map((step, index) => {
                    const isExpanded = expandedSteps[`${message.id}-${index}`];
                    return (
                      <div key={index} className="border rounded-lg">
                        <button
                          className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50"
                          onClick={() => toggleStepExpansion(message.id, index)}
                        >
                          <div className="flex items-center">
                            <div className="bg-green-100 text-green-700 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                              {step.step}
                            </div>
                            <span className="font-medium">{step.title}</span>
                          </div>
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="px-4 pb-4 border-t bg-gray-50">
                            <div className="mt-3 space-y-3">
                              <div className="bg-blue-50 text-blue-800 p-3 rounded font-mono text-sm">
                                <div className="flex justify-between items-start mb-2">
                                  <span className="text-xs text-gray-400">
                                    Working:
                                  </span>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() =>
                                      copyToClipboard(step.working)
                                    }
                                  >
                                    <Copy className="w-3 h-3" />
                                  </Button>
                                </div>
                                <pre className="whitespace-pre-wrap">
                                  {step.working}
                                </pre>
                              </div>
                              <div className="bg-yellow-50 border border-yellow-200 p-3 rounded">
                                <div className="flex items-start">
                                  <Lightbulb className="w-4 h-4 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                                  <p className="text-sm text-yellow-800">
                                    {step.explanation}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Practice questions */}
              {message.content.practice &&
                message.content.practice.length > 0 && (
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-3 flex items-center">
                      <Target className="w-4 h-4 mr-2" />
                      Practice Questions:
                    </h4>
                    <div className="space-y-2">
                      {message.content.practice.map((question, index) => (
                        <button
                          key={index}
                          className="block w-full text-left p-3 bg-white border border-purple-200 rounded hover:bg-purple-50 text-sm"
                          onClick={() =>
                            handleSampleQuestion(
                              question.replace(
                                /^(Try: |Challenge: |Extension: |Real-world: |Think: )/,
                                "",
                              ),
                            )
                          }
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              {/* Feedback buttons */}
              <div className="flex items-center justify-between pt-3 border-t">
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <ThumbsUp className="w-3 h-3 mr-1" />
                    Helpful
                  </Button>
                  <Button size="sm" variant="outline">
                    <ThumbsDown className="w-3 h-3 mr-1" />
                    Not Clear
                  </Button>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open("/student/find-tutors", "_blank")}
                >
                  <Users className="w-3 h-3 mr-1" />
                  Get Real time Tutor
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          AI Teaching Assistant
        </h1>
        <p className="text-gray-600">
          Learn step-by-step with detailed explanations, just like having a
          personal teacher available 24/7!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Subject</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="space-y-2">
                {subjects.map((subject) => (
                  <button
                    key={subject.id}
                    onClick={() => setSelectedSubject(subject.id)}
                    className={`w-full flex items-center p-2 rounded text-sm ${
                      selectedSubject === subject.id
                        ? "bg-blue-100 text-blue-700 border border-blue-300"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {subject.icon}
                    <span className="ml-2">{subject.name}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Teaching Mode</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="space-y-2">
                {teachingModes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setTeachingMode(mode.id)}
                    className={`w-full text-left p-2 rounded text-sm ${
                      teachingMode === mode.id
                        ? "bg-purple-100 text-purple-700 border border-purple-300"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="font-medium">{mode.name}</div>
                    <div className="text-xs text-gray-500">
                      {mode.description}
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Sample Questions</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="space-y-2">
                {(sampleQuestions[selectedSubject] || [])
                  .slice(0, 4)
                  .map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleSampleQuestion(question)}
                      className="w-full text-left p-2 text-xs bg-gray-50 hover:bg-gray-100 rounded border"
                    >
                      {question}
                    </button>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="flex-shrink-0">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <Brain className="w-5 h-5 mr-2 text-purple-600" />
                  Teaching Chat
                </CardTitle>
                <div className="flex space-x-2">
                  <Badge variant="outline">{selectedSubject}</Badge>
                  <Badge variant="outline">{teachingMode}</Badge>
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(renderMessage)}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg px-4 py-2">
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600"></div>
                        <span className="text-sm text-gray-600">
                          AI is thinking and preparing your lesson...
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t p-4">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder={`Ask me any ${selectedSubject} question...`}
                    className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    disabled={isLoading}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isLoading}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  💡 Tip: Ask specific questions like "Solve: 2x + 5 = 13" for
                  detailed step-by-step explanations!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TeachingAIAssistant;
