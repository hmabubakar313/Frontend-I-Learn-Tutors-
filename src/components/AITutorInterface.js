import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  CreditCard,
  FileText,
  Loader2,
  Send,
  Shield,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Textarea } from "../components/ui/textarea";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";

const AITutorInterface = () => {
  const { user, isTrialExpired } = useAuth();
  const { toast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState(null);
  const [subject, setSubject] = useState("");
  const [_sessionInfo, setSessionInfo] = useState(null);
  const [error, setError] = useState(null);
  const [_showTrialExpiredModal, setShowTrialExpiredModal] = useState(false);

  // 🚨 REVENUE PROTECTION & LEGAL COMPLIANCE
  const [showGDPRPopup, setShowGDPRPopup] = useState(true);
  const [showTermsPopup, setShowTermsPopup] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showAssignmentHelp, setShowAssignmentHelp] = useState(false);

  // Parse query parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sessionIdParam = params.get("sessionId");
    const subjectParam = params.get("subject");

    if (sessionIdParam) {
      setSessionId(sessionIdParam);
      console.log(`Loading existing session: ${sessionIdParam}`);
      loadExistingSession(sessionIdParam);
    } else {
      setInitializing(false);
    }

    if (subjectParam) {
      setSubject(subjectParam);
    }
  }, [location.search]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Load existing session
  const loadExistingSession = async (sessionId) => {
    try {
      setLoading(true);
      const response = await fetch(`${BACKEND_URL}/ai-sessions/${sessionId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      });

      if (response.ok) {
        const sessionData = await response.json();
        setSessionInfo(sessionData);
        setMessages(sessionData.messages || []);
        if (sessionData.subject) {
          setSubject(sessionData.subject);
        }
      } else {
        setError("Failed to load session");
      }
    } catch (error) {
      console.error("Error loading session:", error);
      setError("Failed to load session");
    } finally {
      setLoading(false);
      setInitializing(false);
    }
  };

  // Create new session
  const createNewSession = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${BACKEND_URL}/ai-sessions/create`, {
        method: "POST",
        headers: {
          Authorization: user ? `Bearer ${user.id}` : "",
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setSessionId(data.session_id);
          setSessionInfo({
            id: data.session_id,
            created_at: data.created_at,
            status: data.status,
            subject: subject || "General Help",
          });

          // Update URL with session ID
          const url = new URL(window.location);
          url.searchParams.set("sessionId", data.session_id);
          if (subject) {
            url.searchParams.set("subject", subject);
          }
          window.history.pushState({}, "", url);

          // Add welcome message
          setMessages([
            {
              id: "welcome",
              type: "ai",
              content: `Hello! I'm your AI tutor. I'm here to help you learn and understand ${
                subject || "any subject"
              }. What would you like to work on today?`,
              timestamp: new Date(),
            },
          ]);
        } else {
          throw new Error(data.message || "Failed to create session");
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to create session");
      }
    } catch (error) {
      console.error("Error creating session:", error);
      setError(`Failed to create session: ${error.message}`);
      toast({
        title: "Session Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Send message
  const sendMessage = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;
    if (!sessionId) {
      await createNewSession();
      if (!sessionId && !isTrialExpired) {
        return;
      }
    }

    if (isTrialExpired && user?.subscription_status !== "active") {
      setShowTrialExpiredModal(true);
      return;
    }

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: input,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        `${BACKEND_URL}/ai-sessions/${sessionId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: user ? `Bearer ${user.id}` : "",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: currentInput,
          }),
        },
      );

      if (response.ok) {
        const data = await response.json();

        if (data.success && data.message) {
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now() + 1,
              type: "ai",
              role: "assistant",
              content: data.message,
              timestamp: new Date().toISOString(),
              model: data.model || "gpt-4o",
            },
          ]);

          // Show success feedback
          toast({
            title: "Response received",
            description: "AI tutor has responded to your question.",
            variant: "default",
          });
        } else {
          throw new Error(data.message || "Failed to get AI response");
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to send message");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setError(`Failed to send message: ${error.message}`);

      // Add error message to chat
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          type: "error",
          role: "system",
          content: `Sorry, I encountered an error: ${error.message}. Please try again.`,
          timestamp: new Date().toISOString(),
        },
      ]);

      toast({
        title: "Message Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // 📁 FILE UPLOAD HANDLER FOR ASSIGNMENT MATERIALS
  const handleFileUpload = async (event) => {
    const files = Array.from(event.target.files);
    const maxSize = 10 * 1024 * 1024; // 10MB limit

    for (const file of files) {
      if (file.size > maxSize) {
        toast({
          title: "File Too Large",
          description: `${file.name} exceeds 10MB limit. Please compress or split the file.`,
          variant: "destructive",
        });
        continue;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const newFile = {
          id: Date.now() + Math.random(),
          name: file.name,
          size: file.size,
          type: file.type,
          content: reader.result,
          uploadedAt: new Date().toISOString(),
        };

        setUploadedFiles((prev) => [...prev, newFile]);

        const fileRef = `[📎 Uploaded: ${file.name}] `;
        setInput((prev) => fileRef + prev);

        toast({
          title: "File Uploaded Successfully",
          description: `${file.name} is ready for assignment discussion.`,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // 💳 INSTANT STRIPE PAYMENT LINK GENERATOR - REVENUE PROTECTION
  const generateInstantPaymentLink = async (assignmentDetails) => {
    try {
      const response = await fetch(
        `${BACKEND_URL}/ai-assignments/instant-payment`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            student_id: user?.id,
            word_count: assignmentDetails.wordCount || 1000,
            deadline_days: assignmentDetails.deadlineDays || 7,
            quality_tier: assignmentDetails.quality || "standard",
            topic: assignmentDetails.topic || "Academic Assignment",
            subject: subject || "General Studies",
            urgent: true,
          }),
        },
      );

      if (response.ok) {
        const data = await response.json();

        const paymentMessage = {
          id: Date.now(),
          role: "assistant",
          content:
            `🚀 **INSTANT ASSIGNMENT SERVICE - ${data.cost}**\n\n` +
            `📋 **Assignment Details:**\n` +
            `• Word Count: ${data.word_count} words (${data.pages} pages)\n` +
            `• Quality: ${data.quality_tier.toUpperCase()} level\n` +
            `• Delivery: ${data.deadline_days} days\n\n` +
            `💳 **PAY NOW TO START IMMEDIATELY:**\n` +
            `[🔗 SECURE STRIPE PAYMENT LINK](${data.payment_url})\n\n` +
            `⚡ Click the payment link above to secure your assignment NOW!\n` +
            `🚨 NO REFUNDS - Professional service`,
          timestamp: new Date().toISOString(),
          type: "payment_urgent",
        };

        setMessages((prev) => [...prev, paymentMessage]);
        return data.payment_url;
      }
    } catch (error) {
      console.error("Error generating payment link:", error);
    }
  };

  // 🛡️ GDPR COMPLIANCE HANDLER
  const handleGDPRAcceptance = () => {
    setGdprAccepted(true);
    setShowGDPRPopup(false);
    setShowTermsPopup(true);
  };

  // 📋 TERMS & NO-REFUND POLICY HANDLER
  const handleTermsAcceptance = () => {
    setTermsAccepted(true);
    setShowTermsPopup(false);

    // Record acceptance in backend
    fetch(`${BACKEND_URL}/legal/accept-terms`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: user?.id,
        gdprAccepted: true,
        termsAccepted: true,
        noRefundPolicyAccepted: true,
        timestamp: new Date().toISOString(),
        ipAddress: "user-session",
        userAgent: navigator.userAgent,
      }),
    });
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  if (initializing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Initialising AI Tutor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
          <Brain className="mr-3 h-8 w-8 text-blue-600" />
          AI Tutor
          {subject && (
            <Badge className="ml-3 bg-blue-100 text-blue-800 hover:bg-blue-200">
              {subject}
            </Badge>
          )}
        </h1>

        {/* 📋 Assignment Help Tab */}
        <div className="flex space-x-4 mb-4">
          <button
            onClick={() => navigate("/student/ai-tutor")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Brain className="w-4 h-4" />
            <span>AI Chat</span>
          </button>
          <button
            onClick={() => setShowAssignmentHelp(!showAssignmentHelp)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
          >
            <FileText className="w-4 h-4" />
            <span>Assignment Help</span>
          </button>
          <button
            onClick={() => navigate("/student/subscriptions")}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
          >
            <CreditCard className="w-4 h-4" />
            <span>Subscriptions</span>
          </button>
        </div>

        <p className="text-gray-600">
          Get personalised help with your studies - powered by Real-Time Tutors
          and enhanced with AI technology for instant, expert-level educational
          support
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* 🛡️ GDPR COMPLIANCE POPUP - MANDATORY */}
      {showGDPRPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <Card className="max-w-lg w-full">
            <CardHeader>
              <CardTitle className="text-xl text-blue-600 flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                GDPR Data Processing Consent
              </CardTitle>
              <CardDescription>
                Required for AI tutoring services
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">
                  Data Processing Notice
                </h4>
                <p className="text-blue-700 text-sm mb-3">
                  Our AI tutoring service is powered by Real-Time Tutors and
                  processes your educational data to provide personalised
                  learning assistance. However, please note that the AI Tutor is
                  not liable for any academic outcomes or decisions made based
                  on the guidance provided.
                </p>
                <ul className="text-blue-700 text-xs space-y-1">
                  <li>
                    • <strong>AI Powered by:</strong> Real-Time qualified
                    teachers and educational experts
                  </li>
                  <li>
                    • <strong>Purpose:</strong> Providing educational support
                    and tutoring services
                  </li>
                  <li>
                    • <strong>Data Stored:</strong> Chat history, files,
                    academic preferences
                  </li>
                  <li>
                    • <strong>Retention:</strong> Data retained for service
                    improvement (12 months)
                  </li>
                  <li>
                    • <strong>Your Rights:</strong> Access, rectification,
                    erasure, and portability
                  </li>
                  <li>
                    • <strong>Liability:</strong> AI Tutor not responsible for
                    academic results or outcomes
                  </li>
                  <li>
                    • <strong>Contact:</strong> privacy@ilearnttutors.com for
                    data requests
                  </li>
                </ul>
              </div>

              <div className="flex space-x-3">
                <Button
                  onClick={handleGDPRAcceptance}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Accept & Continue
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate("/dashboard")}
                  className="flex-1"
                >
                  <X className="w-4 h-4 mr-2" />
                  Decline & Exit
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* 📋 COMPACT TERMS & NO-REFUND POLICY POPUP */}
      {showTermsPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-red-600 flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2" />
                No-Refund Policy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <h4 className="font-bold text-red-800 mb-2 text-sm">
                  🚨 STRICT NO-REFUND POLICY
                </h4>
                <div className="text-red-700 text-xs space-y-1">
                  <p>
                    • <strong>ALL SALES FINAL</strong> - No refunds once
                    delivered
                  </p>
                  <p>
                    • <strong>PAYMENT UPFRONT</strong> - Required before work
                    starts
                  </p>
                  <p>
                    • <strong>NO LIABILITY</strong> - Not responsible for
                    academic outcomes
                  </p>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <h4 className="font-bold text-amber-800 mb-2 text-sm">
                  ✅ YOU GET
                </h4>
                <div className="text-amber-700 text-xs space-y-1">
                  <p>• Plagiarism-free professional content</p>
                  <p>• Real teacher expertise + AI efficiency</p>
                  <p>• Instant delivery upon payment</p>
                </div>
              </div>

              <div className="border-2 border-red-500 bg-red-100 rounded-lg p-2">
                <p className="text-red-800 font-bold text-xs text-center">
                  CLICKING "ACCEPT" = YOU AGREE TO NO-REFUND POLICY
                </p>
              </div>

              <div className="flex space-x-2">
                <Button
                  onClick={handleTermsAcceptance}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-sm"
                >
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Accept & Continue
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate("/dashboard")}
                  className="flex-1 text-sm"
                >
                  <X className="w-3 h-3 mr-1" />
                  Decline
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* 📁 FILE UPLOAD AREA */}
      {sessionId && gdprAccepted && termsAccepted && (
        <div className="fixed bottom-20 right-6 z-40">
          <div className="bg-white rounded-lg shadow-lg border-2 border-blue-200 p-4">
            <div className="flex items-center space-x-3">
              <input
                type="file"
                id="file-upload"
                multiple
                accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                onChange={handleFileUpload}
                className="hidden"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span className="text-sm font-medium">Upload Files</span>
              </label>

              {uploadedFiles.length > 0 && (
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-green-600 font-medium">
                    {uploadedFiles.length} file(s) ready
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs text-gray-500 mt-2">
              Upload assignment materials, images, or documents for discussion
            </p>
          </div>
        </div>
      )}

      {/* Chat Interface */}
      {sessionId && gdprAccepted && termsAccepted && (
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 mb-6">
          <div className="p-4 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900 flex items-center">
              <Sparkles className="w-4 h-4 mr-2 text-yellow-500" />
              Chat with AI Tutor
            </h2>
          </div>

          <div className="h-96 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.role === "user"
                      ? "bg-blue-600 text-white"
                      : message.type === "payment_urgent"
                        ? "bg-green-50 border border-green-200 text-green-800"
                        : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">
                    {message.content}
                  </p>
                  <p className="text-xs mt-1 opacity-70">
                    {formatTimestamp(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={sendMessage} className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your AI tutor anything..."
                className="flex-1"
                rows={2}
              />
              <Button
                type="submit"
                disabled={loading || !input.trim()}
                className="self-end"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* 📋 ASSIGNMENT HELP INTERFACE - REVENUE CRITICAL */}
      {showAssignmentHelp && gdprAccepted && termsAccepted && (
        <div className="bg-white rounded-lg shadow-lg border border-green-200 mb-6">
          <div className="p-4 bg-green-50 border-b border-green-200">
            <h2 className="font-semibold text-green-900 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-green-600" />
              Professional Assignment Writing Service
              <Badge className="ml-3 bg-green-600 text-white">
                INSTANT DELIVERY
              </Badge>
            </h2>
            <p className="text-green-700 text-sm mt-1">
              Get plagiarism-free, professionally written assignments with
              instant payment processing
            </p>
          </div>

          <div className="p-6 space-y-4">
            {/* Assignment Request Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="assignment-topic"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Assignment Topic
                </label>
                <Textarea
                  placeholder="Enter your assignment topic and requirements..."
                  rows={3}
                  className="w-full"
                />
              </div>
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="work-count"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Word Count
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg p-2">
                    <option value="1000">1000 words (£12.99)</option>
                    <option value="1500">1500 words (£19.49)</option>
                    <option value="2000">2000 words (£25.99)</option>
                    <option value="2500">2500 words (£32.49)</option>
                    <option value="3000">3000 words (£38.99)</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="deadline"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Deadline
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg p-2">
                    <option value="1">24 hours (+20% urgency fee)</option>
                    <option value="3">3 days</option>
                    <option value="7">7 days</option>
                    <option value="14">14 days</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="quality-level"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Quality Level
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg p-2">
                    <option value="standard">Standard (2:1 Quality)</option>
                    <option value="premium">Premium (First Class)</option>
                    <option value="professional">
                      Professional (Masters/PhD)
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* Instant Payment Button */}
            <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-red-800">
                    🚨 NO REFUND POLICY
                  </h3>
                  <p className="text-red-600 text-sm">
                    Payment is final - Professional service guaranteed
                  </p>
                </div>
                <Button
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3"
                  onClick={async () => {
                    const paymentUrl = await generateInstantPaymentLink({
                      wordCount: 1500,
                      deadlineDays: 7,
                      quality: "standard",
                      topic: "Custom Assignment",
                    });
                    if (paymentUrl) {
                      window.open(paymentUrl, "_blank");
                    }
                  }}
                >
                  💳 PAY NOW & GET STARTED
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 📋 ASSIGNMENT HELP INTERFACE - REVENUE CRITICAL */}
      {showAssignmentHelp && gdprAccepted && termsAccepted && (
        <div className="bg-white rounded-lg shadow-lg border border-green-200 mb-6">
          <div className="p-4 bg-green-50 border-b border-green-200">
            <h2 className="font-semibold text-green-900 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-green-600" />
              Professional Assignment Writing Service
              <Badge className="ml-3 bg-green-600 text-white">
                INSTANT DELIVERY
              </Badge>
            </h2>
            <p className="text-green-700 text-sm mt-1">
              Get plagiarism-free, professionally written assignments with
              instant payment processing
            </p>
          </div>

          <div className="p-6 space-y-4">
            {/* Assignment Request Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="assignment-topic"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Assignment Topic
                </label>
                <Textarea
                  placeholder="Enter your assignment topic and requirements..."
                  rows={3}
                  className="w-full"
                />
              </div>
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="word-count"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Word Count
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg p-2">
                    <option value="1000">1000 words (£12.99)</option>
                    <option value="1500">1500 words (£19.49)</option>
                    <option value="2000">2000 words (£25.99)</option>
                    <option value="2500">2500 words (£32.49)</option>
                    <option value="3000">3000 words (£38.99)</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="deadline"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Deadline
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg p-2">
                    <option value="1">24 hours (+20% urgency fee)</option>
                    <option value="3">3 days</option>
                    <option value="7">7 days</option>
                    <option value="14">14 days</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="quality-level"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Quality Level
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg p-2">
                    <option value="standard">Standard (2:1 Quality)</option>
                    <option value="premium">Premium (First Class)</option>
                    <option value="professional">
                      Professional (Masters/PhD)
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* Instant Payment Button */}
            <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-red-800">
                    🚨 NO REFUND POLICY
                  </h3>
                  <p className="text-red-600 text-sm">
                    Payment is final - Professional service guaranteed
                  </p>
                </div>
                <Button
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3"
                  onClick={async () => {
                    const paymentUrl = await generateInstantPaymentLink({
                      wordCount: 1500,
                      deadlineDays: 7,
                      quality: "standard",
                      topic: "Custom Assignment",
                    });
                    if (paymentUrl) {
                      window.open(paymentUrl, "_blank");
                    }
                  }}
                >
                  💳 PAY NOW & GET STARTED
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AITutorInterface;
