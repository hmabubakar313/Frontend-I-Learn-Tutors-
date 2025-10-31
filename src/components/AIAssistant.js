import { useUser } from "@clerk/clerk-react";
import {
  Atom,
  BookOpen,
  Brain,
  Calculator,
  Clock,
  Globe,
  Lightbulb,
  Microscope,
  Music,
  Palette,
  PenTool,
  Send,
  Sparkles,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";

const AIAssistant = () => {
  const { user } = useUser();
  const { toast } = useToast();
  const [selectedSubject, setSelectedSubject] = useState("General");
  const [selectedKeyStage, setSelectedKeyStage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "1",
      type: "ai",
      content:
        "🌟 Hello! I'm your 24/7 AI Learning Assistant - ALWAYS AVAILABLE! I can help you with ALL subjects across the complete British and international curriculum:\n\n📚 **Key Stage 1 (Ages 5-7):** Reading, Writing, Maths, Science basics\n📚 **Key Stage 2 (Ages 7-11):** Core subjects, Times tables, History, Geography\n📚 **Key Stage 3 (Ages 11-14):** Advanced subjects, Religious Studies, Languages\n📚 **Key Stage 4 (Ages 14-16):** GCSE preparation, All subjects\n📚 **A-Levels (Ages 16-18):** University preparation, Specialist subjects\n\n🎯 **Available 24/7 for:** Mathematics, English Literature, English Language, Sciences (Biology, Chemistry, Physics), History, Geography, Religious Studies, Modern Languages (French, Spanish, German), Art, Music, Computing, and MORE!\n\n💡 Just tell me what you need help with - I'm here anytime, anywhere!",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const keyStages = [
    "Key Stage 1 (Ages 5-7)",
    "Key Stage 2 (Ages 7-11)",
    "Key Stage 3 (Ages 11-14)",
    "Key Stage 4 (Ages 14-16)",
    "A-Levels (Ages 16-18)",
  ];

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      type: "user",
      content: inputMessage,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    try {
      // Use the real GPT-4 AI tutor endpoint
      const response = await fetch(`${BACKEND_URL}/ai-tutor`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user?.id || "demo_student",
          message: inputMessage,
          subject: selectedSubject,
          key_stage: selectedKeyStage,
          help_type: "learning",
        }),
      });

      const data = await response.json();

      if (data.success && data.response) {
        const aiMessage = {
          id: (Date.now() + 1).toString(),
          type: "ai",
          content: data.response,
          timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, aiMessage]);

        toast({
          title: "✅ Live ChatGPT-4 Response",
          description: `Real AI assistance for ${selectedSubject} - Powered by OpenAI GPT-4!`,
        });
      } else {
        throw new Error(data.error || "AI service unavailable");
      }
    } catch (error) {
      console.error("AI API Error:", error);

      // Show connection error but provide helpful info
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: `🚨 **ChatGPT-4 Connection Issue**

I'm having trouble connecting to the live ChatGPT-4 service right now. This could be due to:

• High demand on OpenAI servers
• Network connectivity issues  
• API rate limits

**What you can do:**
✅ Try asking your question again in a moment
✅ Check your internet connection
✅ Contact support if the issue persists

**Meanwhile, here's immediate help for ${selectedSubject}:**

${generateIntelligentResponse(inputMessage, selectedSubject)}

🔄 **Please try again** - ChatGPT-4 will be back online shortly!`,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const generateFallbackResponse = (subject, message) => {
    return `🎯 **${subject.toUpperCase()} HELP - ALWAYS AVAILABLE!**
  
I'm ready to help you with ${subject}! While I process your specific question about "${message}", here's some immediate support:

**🌟 ${subject} Learning Tips:**
• Break down complex concepts into smaller parts
• Practice regularly with varied examples
• Connect new learning to what you already know
• Ask questions when you're unsure
• Apply knowledge to real-world situations

**📚 How I Can Help:**
✓ Step-by-step explanations
✓ Practice questions and exercises  
✓ Homework assistance
✓ Exam preparation
✓ Study strategies
✓ Confidence building

**🚀 Available 24/7 for:**
- Detailed concept explanations
- Problem-solving guidance
- Study planning and tips
- Exam preparation strategies
- Homework help and support

What specific aspect of ${subject} would you like me to explain in more detail? I'm here anytime you need help! 🌟`;
  };
  const generateIntelligentResponse = (input, subject) => {
    const lowerInput = input.toLowerCase();

    // Subject-specific responses
    if (
      subject === "History" ||
      lowerInput.includes("history") ||
      lowerInput.includes("war") ||
      lowerInput.includes("battle") ||
      lowerInput.includes("empire") ||
      lowerInput.includes("revolution")
    ) {
      if (
        lowerInput.includes("world war") ||
        lowerInput.includes("ww1") ||
        lowerInput.includes("ww2")
      ) {
        return "World War studies are crucial for understanding modern history. World War I (1914-1918) was triggered by the assassination of Archduke Franz Ferdinand, while World War II (1939-1945) was largely caused by the rise of fascism and unresolved issues from WWI. Would you like me to explain specific causes, events, or consequences of either war?";
      }
      if (lowerInput.includes("industrial revolution")) {
        return "The Industrial Revolution (1760-1840) transformed Britain from an agricultural to a manufacturing society. Key innovations included the steam engine, textile machinery, and railway systems. This period saw massive social changes including urbanisation and the rise of the working class. What specific aspect would you like to explore?";
      }
      if (lowerInput.includes("roman") || lowerInput.includes("empire")) {
        return "The Roman Empire was one of history's most influential civilisations, lasting from 27 BC to 476 AD in the West. Romans excelled in engineering (roads, aqueducts), law, and military organisation. Their legacy includes Latin language, legal systems, and architectural innovations. Which aspect of Roman history interests you most?";
      }
      return "History helps us understand how past events shape our present world. I can help you explore any historical period from Ancient civilisations to modern times, including British history, world wars, revolutions, and social movements. What historical topic would you like to investigate?";
    }

    if (
      subject === "Mathematics" ||
      lowerInput.includes("math") ||
      lowerInput.includes("algebra") ||
      lowerInput.includes("equation") ||
      lowerInput.includes("calculate")
    ) {
      if (lowerInput.includes("quadratic")) {
        return "Quadratic equations have the form ax² + bx + c = 0. You can solve them using factoring, completing the square, or the quadratic formula: x = [-b ± √(b²-4ac)] / 2a. Would you like me to work through a specific example?";
      }
      if (
        lowerInput.includes("trigonometry") ||
        lowerInput.includes("sin") ||
        lowerInput.includes("cos")
      ) {
        return "Trigonometry deals with relationships in triangles. The basic ratios are: sin(θ) = opposite/hypotenuse, cos(θ) = adjacent/hypotenuse, tan(θ) = opposite/adjacent. These are fundamental for solving triangle problems. What trigonometry concept would you like help with?";
      }
      return "Mathematics is the language of logic and problem-solving! I can help with arithmetic, algebra, geometry, trigonometry, calculus, statistics, and more. From GCSE to A-Level topics, I'll break down complex problems step by step. What maths topic shall we explore?";
    }

    if (
      subject === "Science" ||
      lowerInput.includes("science") ||
      lowerInput.includes("physics") ||
      lowerInput.includes("chemistry") ||
      lowerInput.includes("biology")
    ) {
      if (lowerInput.includes("photosynthesis")) {
        return "Photosynthesis is how plants make food using sunlight! The equation is: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂. This happens in chloroplasts, specifically in the chlorophyll. Plants take in carbon dioxide and water, then use sunlight to create glucose and release oxygen. This process is vital for all life on Earth!";
      }
      if (lowerInput.includes("newton") || lowerInput.includes("motion")) {
        return "Newton's Laws of Motion explain how objects move: 1) An object at rest stays at rest unless acted upon by a force, 2) F = ma (force equals mass times acceleration), 3) For every action, there's an equal and opposite reaction. These laws govern everything from walking to rocket launches!";
      }
      if (
        lowerInput.includes("periodic table") ||
        lowerInput.includes("element")
      ) {
        return "The Periodic Table organises all known elements by atomic number. Elements in the same column (group) have similar properties because they have the same number of electrons in their outer shell. This pattern helps predict how elements will react chemically. Which element or group interests you?";
      }
      return "Science explains the natural world through observation and experimentation! I can help with Physics (forces, energy, waves), Chemistry (atoms, reactions, compounds), and Biology (cells, ecosystems, evolution). What scientific concept would you like to explore?";
    }

    if (
      subject === "English" ||
      lowerInput.includes("english") ||
      lowerInput.includes("essay") ||
      lowerInput.includes("writing") ||
      lowerInput.includes("literature")
    ) {
      if (lowerInput.includes("shakespeare")) {
        return "Shakespeare's works explore timeless themes like love, power, betrayal, and human nature. His plays use literary devices like metaphor, soliloquy, and dramatic irony. Key works include Romeo and Juliet, Macbeth, and Hamlet. Which Shakespeare play or theme would you like to analyse?";
      }
      if (lowerInput.includes("essay")) {
        return "Great essays have a clear structure: Introduction (hook, context, thesis), Body paragraphs (topic sentence, evidence, analysis), and Conclusion (summary, significance). Use PEE (Point, Evidence, Explanation) for strong paragraphs. What type of essay are you working on?";
      }
      return "English Language and Literature develop critical thinking and communication skills. I can help with creative writing, essay structure, literary analysis, grammar, poetry, and exam techniques. What aspect of English would you like to improve?";
    }

    if (
      subject === "Languages" ||
      lowerInput.includes("french") ||
      lowerInput.includes("spanish") ||
      lowerInput.includes("german") ||
      lowerInput.includes("language")
    ) {
      return "Learning languages opens doors to new cultures and opportunities! I can help with grammar, vocabulary, pronunciation, and conversation practice. Whether you're starting with basics or advancing your skills, I'll support your language journey. Which language are you studying?";
    }

    if (
      subject === "Geography" ||
      lowerInput.includes("geography") ||
      lowerInput.includes("climate") ||
      lowerInput.includes("country")
    ) {
      return "Geography studies our world's physical features and human societies. From plate tectonics and climate patterns to urbanisation and globalisation, geography helps us understand our planet. What geographical topic interests you?";
    }

    // Default comprehensive response
    return "I'm here to help you learn across all subjects! I can assist with Mathematics, History, Sciences (Physics, Chemistry, Biology), English Literature and Language, Geography, Languages, and more. I'll adapt my explanations to your level and provide clear, step-by-step guidance. What subject or topic would you like to explore today?";
  };

  const subjects = [
    {
      name: "General",
      icon: <Brain className="w-4 h-4" />,
      colour: "bg-purple-500",
    },
    {
      name: "Mathematics",
      icon: <Calculator className="w-4 h-4" />,
      colour: "bg-blue-500",
    },
    {
      name: "English Literature",
      icon: <BookOpen className="w-4 h-4" />,
      colour: "bg-green-500",
    },
    {
      name: "English Language",
      icon: <PenTool className="w-4 h-4" />,
      colour: "bg-green-600",
    },
    {
      name: "Biology",
      icon: <Microscope className="w-4 h-4" />,
      colour: "bg-emerald-500",
    },
    {
      name: "Chemistry",
      icon: <Atom className="w-4 h-4" />,
      colour: "bg-orange-500",
    },
    {
      name: "Physics",
      icon: <Atom className="w-4 h-4" />,
      colour: "bg-red-500",
    },
    {
      name: "History",
      icon: <Clock className="w-4 h-4" />,
      colour: "bg-amber-500",
    },
    {
      name: "Geography",
      icon: <Globe className="w-4 h-4" />,
      colour: "bg-cyan-500",
    },
    {
      name: "Religious Studies",
      icon: <BookOpen className="w-4 h-4" />,
      colour: "bg-violet-500",
    },
    {
      name: "French",
      icon: <Globe className="w-4 h-4" />,
      colour: "bg-blue-600",
    },
    {
      name: "Spanish",
      icon: <Globe className="w-4 h-4" />,
      colour: "bg-yellow-500",
    },
    {
      name: "German",
      icon: <Globe className="w-4 h-4" />,
      colour: "bg-gray-600",
    },
    {
      name: "Art and Design",
      icon: <Palette className="w-4 h-4" />,
      colour: "bg-pink-500",
    },
    {
      name: "Music",
      icon: <Music className="w-4 h-4" />,
      colour: "bg-indigo-500",
    },
    {
      name: "Computing",
      icon: <Brain className="w-4 h-4" />,
      colour: "bg-slate-500",
    },
    {
      name: "Business Studies",
      icon: <Calculator className="w-4 h-4" />,
      colour: "bg-teal-500",
    },
    {
      name: "Psychology",
      icon: <Brain className="w-4 h-4" />,
      colour: "bg-purple-600",
    },
    {
      name: "Economics",
      icon: <Calculator className="w-4 h-4" />,
      colour: "bg-green-700",
    },
  ];

  const quickPrompts = [
    {
      text: "Explain photosynthesis in plants",
      icon: <Microscope className="w-4 h-4" />,
      category: "Biology",
      subject: "Science",
    },
    {
      text: "Help with quadratic equations",
      icon: <Calculator className="w-4 h-4" />,
      category: "Mathematics",
      subject: "Mathematics",
    },
    {
      text: "Analyse Shakespeare's main themes",
      icon: <BookOpen className="w-4 h-4" />,
      category: "Literature",
      subject: "English",
    },
    {
      text: "Newton's laws of motion explained",
      icon: <Atom className="w-4 h-4" />,
      category: "Physics",
      subject: "Science",
    },
    {
      text: "What caused World War 2?",
      icon: <Globe className="w-4 h-4" />,
      category: "History",
      subject: "History",
    },
    {
      text: "How do chemical bonds form?",
      icon: <Atom className="w-4 h-4" />,
      category: "Chemistry",
      subject: "Science",
    },
    {
      text: "Essay writing structure tips",
      icon: <PenTool className="w-4 h-4" />,
      category: "Writing",
      subject: "English",
    },
    {
      text: "Industrial Revolution impact",
      icon: <Globe className="w-4 h-4" />,
      category: "History",
      subject: "History",
    },
  ];

  const handleQuickPrompt = (prompt, subject) => {
    setSelectedSubject(subject);
    setInputMessage(prompt);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto bg-white min-h-screen">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              AI Learning Assistant
            </h1>
            <p className="text-gray-600">
              Your 24/7 personal tutor for all subjects - ask me anything!
            </p>
          </div>
        </div>

        {/* Subject Selector */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">
            Select Subject (Optional)
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedSubject("")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colours ${
                selectedSubject === ""
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All Subjects
            </button>
            {subjects.map((subject) => (
              <button
                key={subject.name}
                onClick={() => setSelectedSubject(subject.name)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colours flex items-center gap-2 ${
                  selectedSubject === subject.name
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {subject.icon}
                {subject.name}
              </button>
            ))}
          </div>
          {selectedSubject && (
            <p className="text-sm text-gray-600 mt-2">
              Currently focused on:{" "}
              <span className="font-semibold text-purple-600">
                {selectedSubject}
              </span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <Lightbulb className="w-5 h-5" />
              <span className="font-semibold">Instant Help</span>
            </div>
            <p className="text-sm opacity-90">
              Available 24/7 for all subjects
            </p>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5" />
              <span className="font-semibold">UK Curriculum</span>
            </div>
            <p className="text-sm opacity-90">
              Aligned with Key Stages 1-4 & A-Levels
            </p>
          </div>
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5" />
              <span className="font-semibold">Personalised</span>
            </div>
            <p className="text-sm opacity-90">Adapted to your learning style</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Quick Prompts Sidebar */}
        <div className="lg:order-2">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="text-lg">Quick Prompts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {quickPrompts.map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      handleQuickPrompt(prompt.text, prompt.subject)
                    }
                    className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-colours duration-200 group"
                  >
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="text-purple-600 group-hover:scale-110 transition-transform duration-200">
                        {prompt.icon}
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {prompt.category}
                      </Badge>
                    </div>
                    <div className="text-sm font-medium text-gray-800">
                      {prompt.text}
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm font-semibold text-yellow-800">
                    Pro Tip
                  </span>
                </div>
                <p className="text-xs text-yellow-700">
                  Be specific with your questions! Instead of "help with math,"
                  try "explain how to solve quadratic equations step by step."
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-3 lg:order-1">
          <Card className="h-[700px] flex flex-col bg-white">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  <span>AI Chat</span>
                  {selectedSubject && (
                    <Badge variant="outline" className="ml-2">
                      {selectedSubject}
                    </Badge>
                  )}
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Online</span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`flex max-w-xs lg:max-w-md space-x-2 ${message.type === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
                    >
                      <Avatar
                        className={`w-8 h-8 ${message.type === "user" ? "bg-blue-100" : "bg-purple-100"}`}
                      >
                        <AvatarFallback
                          className={
                            message.type === "user"
                              ? "text-blue-600"
                              : "text-purple-600"
                          }
                        >
                          {message.type === "user"
                            ? user?.name?.[0] || "U"
                            : "AI"}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`px-4 py-2 rounded-lg ${
                          message.type === "user"
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">
                          {message.content}
                        </p>
                        <p
                          className={`text-xs mt-1 ${message.type === "user" ? "text-blue-100" : "text-gray-500"}`}
                        >
                          {new Date(message.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex space-x-2">
                      <Avatar className="w-8 h-8 bg-purple-100">
                        <AvatarFallback className="text-purple-600">
                          AI
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-gray-100 px-4 py-2 rounded-lg">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t p-4">
                <div className="flex space-x-2">
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={
                      selectedSubject
                        ? `Ask me anything about ${selectedSubject}...`
                        : "Ask me anything about any subject..."
                    }
                    className="flex-1"
                    disabled={isTyping}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isTyping}
                    className="px-4"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Try asking: "Explain photosynthesis", "Help with algebra",
                  "What caused World War 2?", etc.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
