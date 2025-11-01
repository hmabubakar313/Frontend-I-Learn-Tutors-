import {
  AlertCircle,
  BookOpen,
  CheckCircle,
  Clock,
  CreditCard,
  Crown,
  Download,
  Info,
  PenTool,
  Search,
  Star,
  X,
} from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";

const AssignmentHelpCenter = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("citation");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [selectedTool, setSelectedTool] = useState(null);
  const [assignmentForm, setAssignmentForm] = useState({
    assignment_type: "essay",
    word_count: 1000,
    academic_level: "undergraduate",
    deadline_days: 7,
    subject: "",
    description: "",
    urgency: "normal",
  });
  const [pricing, setPricing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState("");

  const subjectRef = useRef(null);
  const descriptionRef = useRef(null);

  const tabs = [
    {
      id: "citation",
      name: "Citation Generator",
      icon: <BookOpen className="w-4 h-4" />,
      free: true,
    },
    {
      id: "writing",
      name: "Writing Help",
      icon: <PenTool className="w-4 h-4" />,
      free: false,
    },
    {
      id: "research",
      name: "Research Tools",
      icon: <Search className="w-4 h-4" />,
      free: false,
    },
    {
      id: "proofreading",
      name: "Proofreading",
      icon: <CheckCircle className="w-4 h-4" />,
      free: false,
    },
  ];

  const citationStyles = [
    {
      name: "APA 7th Edition",
      free: true,
      description:
        "American Psychological Association - Most common for essays",
    },
    {
      name: "Harvard",
      free: true,
      description: "Harvard referencing style - UK universities standard",
    },
    {
      name: "MLA",
      free: false,
      description: "Modern Language Association - Literature and humanities",
    },
    {
      name: "Chicago",
      free: false,
      description: "Chicago Manual of Style - History and arts",
    },
    {
      name: "Vancouver",
      free: false,
      description: "Medical and scientific papers",
    },
    { name: "IEEE", free: false, description: "Engineering and technology" },
  ];

  const writingServices = [
    {
      id: "essay_writing",
      title: "Premium Essay Support",
      description:
        "Expert-guided AI tutoring system for comprehensive essay development",
      tier: "standard",
      word_range: "1000-1500 words",
      price: "From £75",
      original_price: "£120",
      features: [
        "Expert-guided AI tutoring system",
        "Complete essay development",
        "UK academic standards",
        "Instant delivery",
        "Unlimited revisions",
      ],
      turnaround: "Instant",
      rating: 4.9,
      popular: true,
    },
    {
      id: "dissertation_help",
      title: "Dissertation Excellence",
      description:
        "Comprehensive dissertation support through advanced AI mentorship",
      tier: "premium",
      word_range: "2000-5000 words",
      price: "From £150",
      original_price: "£250",
      features: [
        "Advanced AI mentorship system",
        "Comprehensive research support",
        "UK academic standards",
        "Chapter-by-chapter guidance",
        "Quality guarantee",
      ],
      turnaround: "Instant",
      rating: 4.8,
      premium: true,
    },
    {
      id: "proofreading_service",
      title: "Academic Enhancement",
      description:
        "Professional proofreading and enhancement through AI-powered analysis",
      tier: "basic",
      word_range: "Any length",
      price: "From £35",
      original_price: "£60",
      features: [
        "AI-powered analysis",
        "Professional enhancement",
        "UK academic standards",
        "Grammar and style",
        "Instant delivery",
      ],
      turnaround: "Instant",
      rating: 4.7,
      value: true,
    },
  ];

  const handleDescriptionChange = (e) => {
    const value = e.target.value;
    setAssignmentForm((prev) => ({
      ...prev,
      description: value,
    }));
  };

  const handleSubjectChange = useCallback((e) => {
    const value = e.target.value;
    setAssignmentForm((prev) => ({
      ...prev,
      subject: value,
    }));
  }, []);

  const getPricing = async () => {
    if (!assignmentForm.subject || !assignmentForm.description) return;
    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/assignment-help/pricing`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: "current_user",
          assignment_type: assignmentForm.assignment_type,
          word_count: assignmentForm.word_count,
          academic_level: assignmentForm.academic_level,
          deadline_days: assignmentForm.deadline_days,
          subject: assignmentForm.subject,
          description: assignmentForm.description,
          urgency: assignmentForm.urgency,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        setPricing(data.pricing);
      }
    } catch (error) {
      console.error("Error getting pricing:", error);
    } finally {
      setLoading(false);
    }
  };

  const getAiAssistance = async () => {
    if (!assignmentForm.subject || !assignmentForm.description) return;
    setLoading(true);
    try {
      const response = await fetch(
        `${BACKEND_URL}/assignment-help/ai-assistance`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_id: "current_user",
            query: assignmentForm.description,
            assignment_type: assignmentForm.assignment_type,
            academic_level: assignmentForm.academic_level,
            subject: assignmentForm.subject,
            word_count: assignmentForm.word_count,
          }),
        },
      );
      if (response.ok) {
        const data = await response.json();
        setAiResponse(data.assignment || data.response);
      }
    } catch (error) {
      console.error("Error getting AI assistance:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = (service) => {
    setSelectedTool(service);
    setShowTermsModal(true);
  };

  const proceedToPayment = () => {
    setShowTermsModal(false);
    setShowPaymentModal(true);
  };

  const processPayment = async () => {
    if (!selectedTool || !pricing) return;
    try {
      const paymentData = {
        assignment_id: `assignment_${Date.now()}`,
        user_id: "current_user",
        amount:
          selectedTool.tier === "premium"
            ? pricing.premium.price
            : pricing.basic.price,
        currency: "gbp",
        tier: selectedTool.tier,
        word_count: assignmentForm.word_count,
        assignment_type: assignmentForm.assignment_type,
      };
      const response = await fetch(
        `${BACKEND_URL}/assignment-help/create-payment`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(paymentData),
        },
      );
      if (response.ok) {
        const data = await response.json();
        window.open(data.checkout_url, "_blank");
      }
    } catch (error) {
      console.error("Payment error:", error);
    }
    setShowPaymentModal(false);
  };

  const TermsModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Terms & Conditions</h3>
          <button
            onClick={() => setShowTermsModal(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="space-y-4 text-sm">
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <h4 className="font-bold text-red-800 mb-2 flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Payment & Refund Policy
            </h4>
            <ul className="text-red-700 space-y-1">
              <li>
                • All payments are final and non-refundable once service is
                delivered
              </li>
              <li>
                • Digital products are delivered instantly - no cancellation
                after delivery
              </li>
              <li>
                • Prices are competitive and reflect premium academic support
                quality
              </li>
              <li>
                • Payment processed securely through Stripe with
                enterprise-grade security
              </li>
            </ul>
          </div>
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-bold text-blue-800 mb-2 flex items-center">
              <Info className="w-5 h-5 mr-2" />
              Academic Support Service Details
            </h4>
            <ul className="text-blue-700 space-y-1">
              <li>
                • Expert-guided AI tutoring system ensures comprehensive
                academic support
              </li>
              <li>
                • Our advanced methodology combines AI with proven educational
                techniques
              </li>
              <li>
                • Personalised learning approach tailored to your academic level
                and requirements
              </li>
              <li>
                • Instant delivery of high-quality academic content and guidance
              </li>
              <li>
                • UK academic standards maintained throughout all services
              </li>
              <li>• 24/7 availability for immediate academic assistance</li>
              <li>
                • Quality guarantee with unlimited revisions for customer
                satisfaction
              </li>
              <li>
                • Confidential and secure handling of all academic materials
              </li>
            </ul>
          </div>
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h4 className="font-bold text-yellow-800 mb-2">
              Academic Integrity & Usage Guidelines
            </h4>
            <ul className="text-yellow-700 space-y-1">
              <li>
                • Content provided is for educational guidance and reference
                purposes
              </li>
              <li>
                • Students are responsible for proper citation and academic
                integrity
              </li>
              <li>
                • Our service supports learning and understanding, not academic
                dishonesty
              </li>
              <li>
                • All content is original and created specifically for your
                requirements
              </li>
            </ul>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-bold mb-2">Service Summary</h4>
            <p className="text-gray-700">
              Service: {selectedTool?.title || "Academic Support"}
            </p>
            <p className="text-gray-700">
              Tier: {selectedTool?.tier?.toUpperCase() || "STANDARD"} (
              {selectedTool?.word_range || "1000 words"})
            </p>
            <p className="text-gray-700 font-bold">
              Price: {selectedTool?.price || "From £75"}
            </p>
            <p className="text-gray-700 font-medium">
              Service Type: Expert-Guided AI Tutoring System
            </p>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => setShowTermsModal(false)}
            className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={proceedToPayment}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
          >
            I Agree & Continue
          </button>
        </div>
      </div>
    </div>
  );

  const CitationGenerator = () => {
    const [sourceType, setSourceType] = useState("website");
    const [citationStyle, setCitationStyle] = useState("apa");
    const [formData, setFormData] = useState({});
    const [generatedCitation, setGeneratedCitation] = useState("");

    const generateCitation = () => {
      const { author, title, url, date } = formData;
      if (citationStyle === "apa") {
        setGeneratedCitation(
          `${author || "Author, A."} (${date || "2024"}). ${
            title || "Title"
          }. Retrieved from ${url || "URL"}`,
        );
      } else if (citationStyle === "harvard") {
        setGeneratedCitation(
          `${author || "Author, A."} ${date || "2024"}, '${
            title || "Title"
          }', viewed ${new Date().toLocaleDateString()}, <${url || "URL"}>.`,
        );
      }
    };

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-2">
            📚 University Citation Generator
          </h2>
          <p className="text-blue-100">
            Generate properly formatted citations for your academic work
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Citation Styles
            </h3>
            <div className="space-y-3">
              {citationStyles.map((style, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{style.name}</h4>
                      <span
                        className={
                          style.free
                            ? "bg-green-100 text-green-800 text-xs px-2 py-1 rounded"
                            : "bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded"
                        }
                      >
                        {style.free ? "FREE" : "PREMIUM"}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{style.description}</p>
                  </div>
                  <button
                    className={
                      style.free
                        ? "bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                        : "bg-gray-200 text-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-300"
                    }
                    onClick={() =>
                      style.free
                        ? setCitationStyle(
                            style.name.toLowerCase().split(" ")[0],
                          )
                        : handlePayment(style)
                    }
                  >
                    {style.free ? "Use Free" : "£0.99"}
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">
              Quick Citation Generator
            </h3>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="source-type"
                  className="block text-sm font-medium mb-1"
                >
                  Source Type
                </label>
                <select
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  value={sourceType}
                  onChange={(e) => setSourceType(e.target.value)}
                >
                  <option value="website">Website</option>
                  <option value="book">Book</option>
                  <option value="journal">Journal Article</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="author"
                  className="block text-sm font-medium mb-1"
                >
                  Author
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="Author name"
                  onChange={(e) =>
                    setFormData({ ...formData, author: e.target.value })
                  }
                />
              </div>
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium mb-1"
                >
                  Title
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="Title of source"
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>
              <div>
                <label htmlFor="url" className="block text-sm font-medium mb-1">
                  URL
                </label>
                <input
                  type="url"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="https://example.com"
                  onChange={(e) =>
                    setFormData({ ...formData, url: e.target.value })
                  }
                />
              </div>
              <button
                onClick={generateCitation}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
              >
                Generate Citation
              </button>
              {generatedCitation && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Generated Citation:</h4>
                  <p className="text-sm text-gray-700 italic">
                    {generatedCitation}
                  </p>
                  <button
                    className="mt-2 text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1"
                    onClick={() =>
                      navigator.clipboard.writeText(generatedCitation)
                    }
                  >
                    <Download className="w-4 h-4" />
                    Copy Citation
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "citation":
        return <CitationGenerator />;
      case "writing":
        return (
          <WritingServices
            assignmentForm={assignmentForm}
            setAssignmentForm={setAssignmentForm}
            subjectRef={subjectRef}
            descriptionRef={descriptionRef}
            handleSubjectChange={handleSubjectChange}
            handleDescriptionChange={handleDescriptionChange}
            loading={loading}
            getPricing={getPricing}
            getAiAssistance={getAiAssistance}
            aiResponse={aiResponse}
            pricing={pricing}
            writingServices={writingServices}
            handlePayment={handlePayment}
          />
        );
      case "research":
        return (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Research Tools</h3>
            <p className="text-gray-600 mb-4">
              Advanced research and analysis tools
            </p>
            <button
              onClick={() =>
                handlePayment({
                  title: "Research Tools Access",
                  price: "£9.99",
                })
              }
              className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
            >
              Unlock Premium Research Tools
            </button>
          </div>
        );
      case "proofreading":
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-2">
                📝 Writing Enhancement Support
              </h2>
              <p className="text-green-100">
                Guided AI powered by real tutors teaching methods - Get
                personalised writing enhancement
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">
                Upload Your Text for Proofreading
              </h3>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="text-content"
                    className="block text-sm font-medium mb-1"
                  >
                    Text Content
                  </label>
                  <textarea
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 h-40"
                    placeholder="Paste your text here for proofreading..."
                    onChange={(e) =>
                      setAssignmentForm({
                        ...assignmentForm,
                        description: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="document-type"
                      className="block text-sm font-medium mb-1"
                    >
                      Document Type
                    </label>
                    <select
                      value={assignmentForm.assignment_type}
                      onChange={(e) =>
                        setAssignmentForm({
                          ...assignmentForm,
                          assignment_type: e.target.value,
                        })
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    >
                      <option value="essay">Essay</option>
                      <option value="report">Report</option>
                      <option value="dissertation">Dissertation</option>
                      <option value="email">Email</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="academic-level"
                      className="block text-sm font-medium mb-1"
                    >
                      Academic Level
                    </label>
                    <select
                      value={assignmentForm.academic_level}
                      onChange={(e) =>
                        setAssignmentForm({
                          ...assignmentForm,
                          academic_level: e.target.value,
                        })
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    >
                      <option value="college">College/A-Level</option>
                      <option value="undergraduate">Undergraduate</option>
                      <option value="masters">Masters</option>
                      <option value="phd">PhD</option>
                    </select>
                  </div>
                </div>
                <button
                  onClick={async () => {
                    if (!assignmentForm.description) return;
                    setLoading(true);
                    try {
                      const response = await fetch(
                        `${BACKEND_URL}/assignment-help/proofreading`,
                        {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            user_id: "current_user",
                            text_content: assignmentForm.description,
                            assignment_type: assignmentForm.assignment_type,
                            academic_level: assignmentForm.academic_level,
                          }),
                        },
                      );
                      if (response.ok) {
                        const data = await response.json();
                        if (data.success && data.proofreading_response) {
                          setAiResponse(data.proofreading_response);
                          toast({
                            title: "✅ Proofreading Complete!",
                            description: `Your ${
                              data.word_count
                            }-word text has been proofread successfully. Cost: £${data.cost.toFixed(
                              2,
                            )}`,
                          });
                        } else {
                          handlePayment({
                            title: "Proofreading Service",
                            tier: "basic",
                            price: `£${data.cost}`,
                            word_range: `${data.word_count} words`,
                            description:
                              "AI powered by real time tutors - Professional proofreading",
                          });
                        }
                      }
                    } catch (error) {
                      console.error("Proofreading error:", error);
                    } finally {
                      setLoading(false);
                    }
                  }}
                  disabled={loading || !assignmentForm.description}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Get Proofreading Quote"}
                </button>
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">
                Our Writing Enhancement Support Includes:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Guided AI powered by real tutors teaching methods
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Grammar and spelling correction
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Sentence structure improvement
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Academic tone and style
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Formatting consistency
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Detailed feedback and suggestions
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );
      default:
        return <CitationGenerator />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🎓 Assignment Help Center
          </h1>
          <p className="text-gray-600 mb-3">
            Advanced AI tutoring powered by expert teaching methodologies -
            Comprehensive academic excellence support
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
            <h2 className="text-lg font-semibold text-blue-900 mb-2">
              Our Academic Excellence Methodology
            </h2>
            <p className="text-blue-800 text-sm leading-relaxed">
              We provide comprehensive academic mentorship through our
              innovative AI tutoring system, powered by proven pedagogical
              methods from experienced educators. Our approach ensures thorough
              conceptual understanding before advancing to assignment
              development, replicating the personalised guidance of premium
              private tutoring.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-6 bg-white p-2 rounded-lg shadow-sm">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {tab.icon}
              {tab.name}
              {tab.free && (
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                  FREE
                </span>
              )}
            </button>
          ))}
        </div>
        {renderTabContent()}
        {showTermsModal && <TermsModal />}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold mb-4">Complete Purchase</h3>
              <div className="mb-4">
                <p className="text-gray-600">Service: {selectedTool?.title}</p>
                <p className="text-gray-600">
                  Tier: {selectedTool?.tier?.toUpperCase() || "BASIC"}
                </p>
                <p className="text-gray-600">
                  Word Range: {selectedTool?.word_range || "N/A"}
                </p>
                <p className="text-xl font-bold text-purple-600">
                  {selectedTool?.price}
                </p>
                <p className="text-sm text-green-600 font-medium mt-2">
                  Service Type: Guided AI Powered by Real Tutors Teaching
                  Methods
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={processPayment}
                  className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  Pay Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignmentHelpCenter;

const WritingServices = ({
  assignmentForm,
  setAssignmentForm,
  subjectRef,
  descriptionRef,
  handleSubjectChange,
  handleDescriptionChange,
  loading,
  getPricing,
  getAiAssistance,
  aiResponse,
  pricing,
  writingServices,
  handlePayment,
}) => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-2">
        ✍️ Premium Academic Writing Support
      </h2>
      <p className="text-purple-100 mb-3">
        Expert-guided AI tutoring system - Achieve academic excellence through
        personalised support
      </p>
      <div className="bg-white/10 p-3 rounded-lg border border-white/20">
        <p className="text-purple-50 text-sm">
          💡 Our innovative methodology combines advanced AI with proven
          educational techniques, delivering the same calibre of support as
          premium private tutoring.
        </p>
      </div>
    </div>
    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-6">
      <h3 className="text-xl font-bold text-green-900 mb-3">
        📝 Free Sample: Psychology Essay Preview
      </h3>
      <div className="bg-white rounded-lg p-4 border-2 border-green-200">
        <h4 className="font-semibold text-gray-800 mb-2">
          Sample: "The Impact of Social Media on Adolescent Mental Health"
        </h4>
        <div className="text-gray-700 text-sm space-y-2">
          <p className="mb-2">**Introduction:**</p>
          <p className="italic text-gray-600">
            Social media platforms have fundamentally transformed how
            adolescents communicate, learn, and perceive themselves within their
            social environment. This essay examines the complex relationship
            between social media usage and mental health outcomes in adolescents
            aged 13-18...
          </p>
          <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-4 rounded-lg mt-3 text-center">
            <p className="text-gray-500 font-medium">
              🔒 Complete 2,500-word essay with references, analysis, and
              conclusion available with Premium Academic Support
            </p>
            <p className="text-green-600 font-bold text-lg mt-2">
              From £75 - Professional Academic Standard
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="text-center">
          <div className="text-green-600 text-2xl mb-2">✅</div>
          <p className="text-sm text-gray-700">UK Academic Standards</p>
        </div>
        <div className="text-center">
          <div className="text-blue-600 text-2xl mb-2">🎯</div>
          <p className="text-sm text-gray-700">Instant Delivery</p>
        </div>
        <div className="text-center">
          <div className="text-purple-600 text-2xl mb-2">💎</div>
          <p className="text-sm text-gray-700">Expert Quality</p>
        </div>
      </div>
    </div>
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">Get Custom Pricing</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label
            htmlFor="assignment-type"
            className="block text-sm font-medium mb-1"
          >
            Assignment Type
          </label>
          <select
            value={assignmentForm.assignment_type}
            onChange={(e) =>
              setAssignmentForm({
                ...assignmentForm,
                assignment_type: e.target.value,
              })
            }
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="essay">Essay</option>
            <option value="dissertation">Dissertation</option>
            <option value="coursework">Coursework</option>
            <option value="research">Research Paper</option>
            <option value="proofreading">Proofreading</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="word-count"
            className="block text-sm font-medium mb-1"
          >
            Word Count
          </label>
          <input
            type="number"
            value={assignmentForm.word_count}
            onChange={(e) =>
              setAssignmentForm({
                ...assignmentForm,
                word_count: parseInt(e.target.value, 10) || 1000,
              })
            }
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
            min={100}
            max={10000}
          />
        </div>
        <div>
          <label
            htmlFor="academic-level"
            className="block text-sm font-medium mb-1"
          >
            Academic Level
          </label>
          <select
            value={assignmentForm.academic_level}
            onChange={(e) =>
              setAssignmentForm({
                ...assignmentForm,
                academic_level: e.target.value,
              })
            }
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="college">College/A-Level</option>
            <option value="undergraduate">Undergraduate</option>
            <option value="masters">Masters</option>
            <option value="phd">PhD</option>
          </select>
        </div>
        <div>
          <label htmlFor="urgency" className="block text-sm font-medium mb-1">
            Urgency
          </label>
          <select
            value={assignmentForm.urgency}
            onChange={(e) =>
              setAssignmentForm({ ...assignmentForm, urgency: e.target.value })
            }
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="normal">Normal (7+ days)</option>
            <option value="urgent">Urgent (3-6 days)</option>
            <option value="express">Express (1-2 days)</option>
          </select>
        </div>
      </div>
      <div className="mb-4">
        <label htmlFor="subject" className="block text-sm font-medium mb-1">
          Subject
        </label>
        <input
          ref={subjectRef}
          id="assignment-subject"
          type="text"
          value={assignmentForm.subject || ""}
          onChange={handleSubjectChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          placeholder="e.g., Psychology, Business, Literature"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="assignment" className="block text-sm font-medium mb-1">
          Assignment Description
        </label>
        <textarea
          ref={descriptionRef}
          id="assignment-description"
          value={assignmentForm.description || ""}
          onChange={handleDescriptionChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          rows={3}
          placeholder="Describe your assignment requirements..."
        />
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => {
            if (!assignmentForm.subject || !assignmentForm.description) {
              alert(
                "Please fill in both Subject and Assignment Description before getting pricing.",
              );
              return;
            }
            getPricing();
          }}
          disabled={loading}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Loading..." : "Get Pricing"}
        </button>
        <button
          onClick={() => {
            if (!assignmentForm.subject || !assignmentForm.description) {
              alert(
                "Please fill in both Subject and Assignment Description before getting AI guidance.",
              );
              return;
            }
            getAiAssistance();
          }}
          disabled={loading}
          className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "Loading..." : "Get AI Guidance"}
        </button>
      </div>
    </div>
    {aiResponse && (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="font-bold text-green-800 mb-2">
          Complete Assignment - Guided AI Powered by Real Tutors Teaching
          Methods
        </h4>
        <p className="text-sm text-green-700 mb-3">
          Your guided AI powered by real tutors teaching methods has provided
          complete assignment assistance in UK English, ready for your review
          and submission.
        </p>
        <div className="text-green-700 whitespace-pre-wrap bg-white p-4 rounded border max-h-96 overflow-y-auto">
          {aiResponse}
        </div>
        <div className="flex gap-2 mt-3">
          <button
            className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
            onClick={() => {
              navigator.clipboard.writeText(aiResponse);
              alert("Guidance copied to clipboard!");
            }}
          >
            Copy Guidance
          </button>
          <button
            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
            onClick={() => {
              alert("Enhancement features coming soon!");
            }}
          >
            Enhance Further
          </button>
        </div>
      </div>
    )}
    {pricing && (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
              BASIC
            </span>
            <span className="text-2xl font-bold text-blue-600">
              £{pricing.basic.price}
            </span>
          </div>
          <h3 className="text-lg font-semibold mb-2">Basic Service</h3>
          <p className="text-gray-600 text-sm mb-4">
            {pricing.basic.word_count} words - {pricing.basic.delivery_time}
          </p>
          <ul className="space-y-2 mb-4">
            {pricing.basic.features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                {feature}
              </li>
            ))}
          </ul>
          <button
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
            onClick={() =>
              handlePayment({ ...writingServices[0], tier: "basic" })
            }
          >
            Order Basic Service
          </button>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border-2 border-purple-200">
          <div className="flex items-center justify-between mb-4">
            <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded flex items-center gap-1">
              <Crown className="w-3 h-3" />
              PREMIUM
            </span>
            <span className="text-2xl font-bold text-purple-600">
              £{pricing.premium.price}
            </span>
          </div>
          <h3 className="text-lg font-semibold mb-2">Premium Service</h3>
          <p className="text-gray-600 text-sm mb-4">
            {pricing.premium.word_count} words - {pricing.premium.delivery_time}
          </p>
          <ul className="space-y-2 mb-4">
            {pricing.premium.features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                {feature}
              </li>
            ))}
          </ul>
          <button
            className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700"
            onClick={() =>
              handlePayment({ ...writingServices[1], tier: "premium" })
            }
          >
            Order Premium Service
          </button>
        </div>
      </div>
    )}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {writingServices.map((service) => (
        <div
          key={service.id}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded flex items-center gap-1">
              <Crown className="w-3 h-3" />
              {service.tier.toUpperCase()}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{service.rating}</span>
            </div>
          </div>
          <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
          <p className="text-gray-600 text-sm mb-4">{service.description}</p>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-purple-600">
                {service.price}
              </span>
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                {service.turnaround}
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <strong>Word Range: </strong>
              {service.word_range}
            </div>
            <ul className="space-y-2">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  {feature}
                </li>
              ))}
            </ul>
            <button
              className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2"
              onClick={() => handlePayment(service)}
            >
              <CreditCard className="w-4 h-4" />
              Order Now
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
