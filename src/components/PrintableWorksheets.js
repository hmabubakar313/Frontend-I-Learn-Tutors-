import {
  Baby,
  BookOpen,
  Brain,
  Calculator,
  CheckCircle,
  Clock,
  CreditCard,
  Download,
  Eye,
  FileText,
  Filter,
  Gamepad2,
  Globe,
  GraduationCap,
  Heart,
  Lock,
  Music,
  Palette,
  PenTool,
  Printer,
  Scissors,
  Search,
  Smile,
  Sparkles,
  Star,
  Unlock,
  Users,
  X,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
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
import PageLayout from "@/app-layout/PageLayout";
import { Box } from "@mui/material";

const PrintableWorksheets = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState("little-learners");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAge, setSelectedAge] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [previewModal, setPreviewModal] = useState({
    open: false,
    worksheet: null,
    previewData: null,
  });
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [processingWorksheetId, setProcessingWorksheetId] = useState(null);
  const { toast } = useToast();

  // Payment handler for non-subscribers
  const handleWorksheetPayment = async (worksheet) => {
    setPaymentProcessing(true);
    setProcessingWorksheetId(worksheet.id);

    try {
      const response = await fetch(
        `${BACKEND_URL}/payments/create-worksheet-payment`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: user ? `Bearer ${user.id}` : "",
          },
          body: JSON.stringify({
            worksheet_id: worksheet.id,
            title: worksheet.title,
            origin_url: window.location.origin,
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.checkout_url) {
          // Redirect to Stripe checkout
          window.location.href = data.checkout_url;
        } else {
          throw new Error(data.message || "Payment setup failed");
        }
      } else {
        throw new Error("Payment service unavailable");
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast({
        title: "Payment Error",
        description: `Failed to process payment: ${error.message}`,
        variant: "destructive",
      });
    } finally {
      setPaymentProcessing(false);
      setProcessingWorksheetId(null);
    }
  };

  // Enhanced download handler with payment check
  const handleDownload = async (worksheet) => {
    // Check if this is a free worksheet (Little Learners should be free)
    const isFreeWorksheet =
      selectedCategory === "little-learners" || worksheet.free === true;

    // Check subscription status with trial expiration
    const isSubscribed =
      user &&
      (user.subscription_tier === "premium" ||
        user.subscription_tier === "unlimited" ||
        user.subscription_status === "active" ||
        user.subscription_status === "trial");

    const isTrialExpired =
      user &&
      (user.trial_expired === true || user.subscription_status === "expired");

    const hasValidAccess = isSubscribed && !isTrialExpired;

    // For free worksheets, allow download without payment
    if (isFreeWorksheet) {
      // Direct download for free worksheets
      setLoadingPreview(true);
      setProcessingWorksheetId(worksheet.id);

      try {
        const response = await fetch(`${BACKEND_URL}/worksheets/generate`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: user ? `Bearer ${user.id}` : "",
          },
          body: JSON.stringify({
            title: worksheet.title,
            subject: worksheet.subject,
            key_stage: worksheet.keyStage || "EYFS",
            worksheet_data: worksheet,
            user_id: user?.id,
            is_free: true,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.worksheet_pdf) {
            // Create download link
            const link = document.createElement("a");
            link.href = `data:application/pdf;base64,${data.worksheet_pdf}`;
            link.download = `${worksheet.title.replace(
              /[^a-z0-9]/gi,
              "_"
            )}.pdf`;
            link.click();

            toast({
              title: "✅ Free Download Complete!",
              description: `${worksheet.title} has been downloaded successfully.`,
            });
          } else {
            throw new Error(data.message || "Download failed");
          }
        } else {
          throw new Error("Download service unavailable");
        }
      } catch (error) {
        console.error("Free download error:", error);
        toast({
          title: "Download Error",
          description: `Failed to download worksheet: ${error.message}`,
          variant: "destructive",
        });
      } finally {
        setLoadingPreview(false);
        setProcessingWorksheetId(null);
      }
      return;
    }

    if (!isSubscribed) {
      // Show payment modal for non-subscribers (premium worksheets only)
      const confirmed = window.confirm(
        `💳 Premium Feature\n\n` +
          `This worksheet costs £0.99 to download.\n\n` +
          `"${worksheet.title}"\n\n` +
          `Would you like to proceed to payment?`
      );

      if (confirmed) {
        await handleWorksheetPayment(worksheet);
      }
      return;
    }

    // Direct download for subscribers
    setLoadingPreview(true);
    setProcessingWorksheetId(worksheet.id);

    try {
      const response = await fetch(`${BACKEND_URL}/worksheets/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: user ? `Bearer ${user.id}` : "",
        },
        body: JSON.stringify({
          title: worksheet.title,
          subject: worksheet.subject,
          key_stage: worksheet.keyStage,
          worksheet_data: worksheet,
          user_id: user?.id,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.worksheet_pdf) {
          // Create download link
          const link = document.createElement("a");
          link.href = data.worksheet_pdf;
          link.download = `${worksheet.title.replace(/[^a-z0-9]/gi, "_")}.pdf`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          toast({
            title: "Download Successful",
            description: `"${worksheet.title}" has been downloaded.`,
            variant: "default",
          });
        } else {
          throw new Error(data.message || "Download failed");
        }
      } else {
        throw new Error("Download service unavailable");
      }
    } catch (error) {
      console.error("Download error:", error);
      toast({
        title: "Download Error",
        description: `Failed to download: ${error.message}`,
        variant: "destructive",
      });
    } finally {
      setLoadingPreview(false);
      setProcessingWorksheetId(null);
    }
  };

  // REAL WORKSHEETS CONVERTED FROM HTML
  const littleLearnersContent = [
    {
      id: "eyfs_phonics_animals_001",
      title: "Letters & Animals - Phonics Practice",
      description:
        "Engaging phonics practice with letter sounds and animal names for early learners",
      age: "3-5",
      category: "Phonics & Early Reading",
      subject: "phonics",
      pages: 1,
      estimated_time: "15-20 minutes",
      difficulty: "Beginner",
      skills: [
        "Letter Recognition",
        "Animal Names",
        "Phonics",
        "Fine Motor Skills",
      ],
      ai_generated: false,
      free: true,
      keyStage: "EYFS",
      examBoard: "Early Years",
      html_content: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-size: 12pt; line-height: 1.4; background: #fff; padding: 40px; max-width: 800px; margin: 0 auto;">
          <header style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #0f4761; padding-bottom: 20px;">
            <h1 style="color: #0f4761; font-size: 24pt; font-weight: bold; margin: 0; text-shadow: 1px 1px 2px rgba(0,0,0,0.1);">
              🌳 Letters & Animals - Phonics Practice
            </h1>
            <p style="color: #666; font-size: 10pt; margin: 10px 0 0 0;">Early Years Foundation Stage (EYFS) • Age 3-5</p>
          </header>
          
          <div style="margin-bottom: 25px; background: #f8f9fa; padding: 15px; border-radius: 8px; border-left: 4px solid #0f4761;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div><strong>Child's Name:</strong> <span style="border-bottom: 2px dotted #ccc; padding-bottom: 2px; min-width: 200px; display: inline-block;">____________________</span></div>
              <div><strong>Date:</strong> <span style="border-bottom: 2px dotted #ccc; padding-bottom: 2px; min-width: 120px; display: inline-block;">______________</span></div>
            </div>
          </div>
          
          <section style="margin-bottom: 30px; background: #fff; border: 2px solid #e3f2fd; border-radius: 10px; padding: 20px;">
            <h3 style="color: #0f4761; font-size: 16pt; margin-bottom: 15px; display: flex; align-items: center;">
              <span style="background: #0f4761; color: white; border-radius: 50%; width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 14pt;">A</span>
              Circle the pictures that start with the /b/ sound
            </h3>
            <div style="background: #f0f8ff; padding: 20px; border-radius: 8px; text-align: center;">
              <div style="font-size: 18pt; margin: 20px 0; display: flex; justify-content: space-around; align-items: center; flex-wrap: wrap;">
                <div style="margin: 10px; text-align: center; border: 2px dashed #ccc; padding: 15px; border-radius: 10px; min-width: 80px;">🔵<br><span style="font-size: 12pt;">ball</span></div>
                <div style="margin: 10px; text-align: center; border: 2px dashed #ccc; padding: 15px; border-radius: 10px; min-width: 80px;">🍌<br><span style="font-size: 12pt;">banana</span></div>
                <div style="margin: 10px; text-align: center; border: 2px dashed #ccc; padding: 15px; border-radius: 10px; min-width: 80px;">🐻<br><span style="font-size: 12pt;">bear</span></div>
                <div style="margin: 10px; text-align: center; border: 2px dashed #ccc; padding: 15px; border-radius: 10px; min-width: 80px;">🍎<br><span style="font-size: 12pt;">apple</span></div>
              </div>
              <p style="font-style: italic; color: #666; font-size: 10pt; margin-top: 15px;">
                💡 Hint: Circle the words that start with the 'b' sound: ball, banana, bear
              </p>
            </div>
          </section>
          
          <footer style="text-align: center; margin-top: 40px; padding: 20px; border-top: 3px solid #0f4761; background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); border-radius: 10px;">
            <h4 style="color: #0f4761; font-size: 16pt; margin-bottom: 15px; display: flex; align-items: center; justify-content: center;">
              <span style="margin-right: 10px;">🌟</span>
              Great job learning about letters and animals!
              <span style="margin-left: 10px;">🌟</span>
            </h4>
            <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #dee2e6;">
              <p style="color: #666; font-size: 9pt; margin: 5px 0;">© 2025 I Learn Tutors. All rights reserved.</p>
              <p style="color: #666; font-size: 9pt; margin: 5px 0;">Educational content designed for Early Years Foundation Stage (EYFS)</p>
              <p style="color: #0f4761; font-size: 9pt; margin: 5px 0; font-weight: bold;">🌐 Visit www.ilearntutors.com for more amazing learning resources!</p>
            </div>
          </footer>
        </div>
      `,
    },
    {
      id: "eyfs_learning_colours_002",
      title: "Learning Colours - Early Years",
      description:
        "Color pictures, match color words, color by number, and practice writing color names",
      age: "3-5",
      category: "Colours & Art",
      subject: "art",
      pages: 1,
      estimated_time: "20-25 minutes",
      difficulty: "Beginner",
      skills: [
        "Color Recognition",
        "Color Words",
        "Fine Motor Skills",
        "Writing Practice",
      ],
      ai_generated: false,
      free: true,
      keyStage: "EYFS",
      examBoard: "Early Years",
      html_content: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-size: 12pt; line-height: 1.4; background: #fff; padding: 40px; max-width: 800px; margin: 0 auto;">
          <header style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #0f4761; padding-bottom: 20px;">
            <h1 style="color: #0f4761; font-size: 24pt; font-weight: bold; margin: 0; text-shadow: 1px 1px 2px rgba(0,0,0,0.1);">
              🎨 Learning Colours - Early Years
            </h1>
            <p style="color: #666; font-size: 10pt; margin: 10px 0 0 0;">Early Years Foundation Stage (EYFS) • Age 3-5</p>
          </header>
          
          <footer style="text-align: center; margin-top: 40px; padding: 20px; border-top: 3px solid #0f4761; background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); border-radius: 10px;">
            <h4 style="color: #0f4761; font-size: 16pt; margin-bottom: 15px; display: flex; align-items: center; justify-content: center;">
              <span style="margin-right: 10px;">🌈</span>
              Wonderful work learning about colours!
              <span style="margin-left: 10px;">🎨</span>
            </h4>
            <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #dee2e6;">
              <p style="color: #666; font-size: 9pt; margin: 5px 0;">© 2025 I Learn Tutors. All rights reserved.</p>
              <p style="color: #666; font-size: 9pt; margin: 5px 0;">Educational content designed for Early Years Foundation Stage (EYFS)</p>
              <p style="color: #0f4761; font-size: 9pt; margin: 5px 0; font-weight: bold;">🌐 Visit www.ilearntutors.com for more amazing learning resources!</p>
            </div>
          </footer>
        </div>
      `,
    },
  ];

  const unlimitedWorksheetsContent = [
    {
      id: "ks1_maths_addition_001",
      title: "Mathematics: Addition and Subtraction",
      subject: "mathematics",
      category: "Mathematics",
      key_stage: "Key Stage 1",
      difficulty: "Easy",
      pages: 2,
      estimated_time: "20-25 minutes",
      topics: [
        "Addition within 20",
        "Subtraction within 20",
        "Number bonds",
        "Word problems",
      ],
      description: "Foundation addition and subtraction skills for ages 5-7",
      skills: ["Addition", "Subtraction", "Number bonds", "Problem solving"],
      age: "5-7",
      keyStage: "KS1",
      examBoard: "AQA",
      free: false,
    },
    {
      id: "ks1_english_phonics_001",
      title: "English: Phonics and Reading",
      subject: "english",
      category: "English",
      key_stage: "Key Stage 1",
      difficulty: "Easy",
      pages: 2,
      estimated_time: "15-20 minutes",
      topics: [
        "Letter sounds",
        "Blending words",
        "Sight words",
        "Simple sentences",
      ],
      description: "Building blocks of reading and phonics awareness",
      skills: ["Phonics", "Reading", "Letter sounds", "Word recognition"],
      age: "5-7",
      keyStage: "KS1",
      examBoard: "AQA",
      free: false,
    },
    {
      id: "ks2_maths_fractions_001",
      title: "Mathematics: Introduction to Fractions",
      subject: "mathematics",
      category: "Mathematics",
      key_stage: "Key Stage 2",
      difficulty: "Medium",
      pages: 3,
      estimated_time: "30-35 minutes",
      topics: [
        "Halves and quarters",
        "Equivalent fractions",
        "Comparing fractions",
        "Fraction of amounts",
      ],
      description: "Understanding fractions and their applications",
      skills: [
        "Fractions",
        "Equivalent fractions",
        "Comparing",
        "Problem solving",
      ],
      age: "7-11",
      keyStage: "KS2",
      examBoard: "Edexcel",
      free: false,
    },
    {
      id: "ks2_science_animals_001",
      title: "Science: Animals and Their Habitats",
      subject: "science",
      category: "Science",
      key_stage: "Key Stage 2",
      difficulty: "Medium",
      pages: 3,
      estimated_time: "25-30 minutes",
      topics: [
        "Animal classifications",
        "Habitats",
        "Food chains",
        "Adaptation",
      ],
      description: "Exploring the natural world and animal life",
      skills: ["Classification", "Habitats", "Food chains", "Adaptation"],
      age: "7-11",
      keyStage: "KS2",
      examBoard: "AQA",
      free: false,
    },
    {
      id: "ks3_english_literature_001",
      title: "English Literature: Poetry Analysis",
      subject: "english",
      category: "English Literature",
      key_stage: "Key Stage 3",
      difficulty: "Hard",
      pages: 4,
      estimated_time: "40-45 minutes",
      topics: [
        "Poetic devices",
        "Themes and meanings",
        "Context analysis",
        "Creative writing",
      ],
      description: "Advanced literature skills and critical thinking",
      skills: [
        "Poetry analysis",
        "Literary devices",
        "Critical thinking",
        "Writing",
      ],
      age: "11-14",
      keyStage: "KS3",
      examBoard: "OCR",
      free: false,
    },
    {
      id: "ks4_maths_algebra_001",
      title: "Mathematics: Algebraic Expressions",
      subject: "mathematics",
      category: "Mathematics",
      key_stage: "Key Stage 4 (GCSE)",
      difficulty: "Hard",
      pages: 4,
      estimated_time: "45-50 minutes",
      topics: [
        "Expanding brackets",
        "Factorising",
        "Solving equations",
        "Quadratic functions",
      ],
      description: "GCSE-level algebra and problem solving",
      skills: ["Algebra", "Equations", "Problem solving", "Functions"],
      age: "14-16",
      keyStage: "KS4",
      examBoard: "AQA",
      free: false,
    },
  ];

  const categories = [
    {
      id: "little-learners",
      name: "Little Learners (3-5)",
      icon: <Baby className="w-5 h-5" />,
      color: "bg-pink-500",
      description: "Free AI-generated EYFS worksheets",
    },
    {
      id: "unlimited",
      name: "Unlimited Worksheets",
      icon: <Brain className="w-5 h-5" />,
      color: "bg-blue-500",
      description: "AI-generated British curriculum - All keystages",
    },
  ];

  const ageGroups = [
    { id: "all", name: "All Ages" },
    { id: "3-5", name: "3-5 Years (EYFS)" },
    { id: "5-7", name: "5-7 Years (KS1)" },
    { id: "7-11", name: "7-11 Years (KS2)" },
    { id: "11-14", name: "11-14 Years (KS3)" },
    { id: "14-16", name: "14-16 Years (KS4/GCSE)" },
    { id: "16-18", name: "16-18 Years (KS5/A-Level)" },
    { id: "18+", name: "18+ Years (University)" },
  ];

  const subjects = [
    { id: "all", name: "All Subjects" },
    { id: "english", name: "English" },
    { id: "mathematics", name: "Mathematics" },
    { id: "science", name: "Science" },
    { id: "history", name: "History" },
    { id: "geography", name: "Geography" },
    { id: "phonics", name: "Phonics" },
    { id: "art", name: "Art & Design" },
    { id: "physics", name: "Physics" },
    { id: "chemistry", name: "Chemistry" },
    { id: "biology", name: "Biology" },
    { id: "research", name: "Research Methods" },
    { id: "statistics", name: "Statistics" },
    { id: "academic_writing", name: "Academic Writing" },
  ];

  const currentContent =
    selectedCategory === "little-learners"
      ? littleLearnersContent
      : unlimitedWorksheetsContent;

  const filteredContent = currentContent.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.category &&
        item.category.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.topics &&
        item.topics.some((topic) =>
          topic.toLowerCase().includes(searchTerm.toLowerCase())
        ));

    const matchesAge = selectedAge === "all" || item.age === selectedAge;
    const matchesSubject =
      selectedSubject === "all" || item.subject === selectedSubject;

    return matchesSearch && matchesAge && matchesSubject;
  });

  const handlePreview = async (worksheet) => {
    try {
      setLoadingPreview(true);
      setPreviewModal({ open: true, worksheet, previewData: null });

      console.log("Generating preview for:", worksheet.title);

      // Create direct PDF URL for better browser compatibility
      const directPdfUrl = `${BACKEND_URL}/printables/preview-pdf/${
        worksheet.id
      }?title=${encodeURIComponent(
        worksheet.title
      )}&category=${encodeURIComponent(selectedCategory)}`;

      // Also generate preview via API for fallback
      const response = await fetch(`${BACKEND_URL}/printables/preview`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          worksheet_id: worksheet.id,
          title: worksheet.title,
          category: selectedCategory,
          subject: worksheet.subject || "comprehensive",
        }),
      });

      if (response.ok) {
        const previewData = await response.json();
        // Add direct PDF URL to preview data
        previewData.direct_pdf_url = directPdfUrl;
        setPreviewModal((prev) => ({ ...prev, previewData }));
      } else {
        // Fallback to direct PDF URL only
        setPreviewModal((prev) => ({
          ...prev,
          previewData: {
            success: true,
            direct_pdf_url: directPdfUrl,
            fallback: true,
          },
        }));
      }
    } catch (error) {
      console.error("Preview failed:", error);
      // Fallback to direct PDF URL
      const directPdfUrl = `${BACKEND_URL}/printables/preview-pdf/${
        worksheet.id
      }?title=${encodeURIComponent(
        worksheet.title
      )}&category=${encodeURIComponent(selectedCategory)}`;
      setPreviewModal((prev) => ({
        ...prev,
        previewData: {
          success: true,
          direct_pdf_url: directPdfUrl,
          fallback: true,
        },
      }));
    } finally {
      setLoadingPreview(false);
    }
  };

  const closePreview = () => {
    setPreviewModal({ open: false, worksheet: null, previewData: null });
  };

  // Preview Modal Component
  const PreviewModal = () => {
    if (!previewModal.open) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="text-lg font-semibold">
              Preview: {previewModal.worksheet?.title}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={closePreview}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="p-4">
            {loadingPreview ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Generating preview...</p>
                </div>
              </div>
            ) : previewModal.previewData?.success ? (
              <div className="space-y-4">
                <div className="bg-gray-100 p-4 rounded-lg">
                  {previewModal.previewData.direct_pdf_url ? (
                    <object
                      data={previewModal.previewData.direct_pdf_url}
                      type="application/pdf"
                      className="w-full h-96"
                      style={{ minHeight: "500px" }}
                    >
                      <div className="flex flex-col items-center justify-center h-96 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg">
                        <FileText className="w-16 h-16 text-gray-400 mb-4" />
                        <p className="text-gray-600 mb-4">PDF Preview Ready</p>
                        <a
                          href={previewModal.previewData.direct_pdf_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Open Preview in New Tab
                        </a>
                      </div>
                    </object>
                  ) : (
                    <object
                      data={previewModal.previewData.preview_pdf}
                      type="application/pdf"
                      className="w-full h-96"
                      style={{ minHeight: "500px" }}
                    >
                      <div className="flex flex-col items-center justify-center h-96 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg">
                        <FileText className="w-16 h-16 text-gray-400 mb-4" />
                        <p className="text-gray-600 mb-4">PDF Preview Ready</p>
                        <a
                          href={previewModal.previewData.preview_pdf}
                          download={`Preview_${previewModal.worksheet?.title?.replace(
                            /[^a-zA-Z0-9]/g,
                            "_"
                          )}.pdf`}
                          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download Preview PDF
                        </a>
                      </div>
                    </object>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleDownload(previewModal.worksheet)}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Full Worksheet
                  </Button>
                  {previewModal.previewData.direct_pdf_url ? (
                    <a
                      href={previewModal.previewData.direct_pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Open in New Tab
                    </a>
                  ) : (
                    <a
                      href={previewModal.previewData.preview_pdf}
                      download={`Preview_${previewModal.worksheet?.title?.replace(
                        /[^a-zA-Z0-9]/g,
                        "_"
                      )}.pdf`}
                      className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Download Preview
                    </a>
                  )}
                  <Button variant="outline" onClick={closePreview}>
                    Close Preview
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-red-600">Failed to generate preview</p>
                <Button
                  variant="outline"
                  onClick={closePreview}
                  className="mt-4"
                >
                  Close
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const WorksheetCard = ({ worksheet }) => {
    const isLittleLearners = selectedCategory === "little-learners";
    const user = JSON.parse(localStorage.getItem("ilearnttutors_user") || "{}");
    const isPremium =
      user?.subscription_status === "premium" ||
      user?.subscription_status === "paid";
    const isLocked = !isLittleLearners && !isPremium;

    return (
      <Card className="group hover:shadow-lg transition-all duration-300 border border-gray-200 bg-white relative overflow-hidden">
        {/* Simple Activity Label */}
        <div className="absolute top-2 right-2 z-10">
          <Badge className="bg-blue-100 text-blue-800 text-xs">Activity</Badge>
        </div>

        {/* Lock indicator for paid content */}
        {isLocked && (
          <div className="absolute top-2 left-2 z-10">
            <Badge
              variant="secondary"
              className="bg-orange-100 text-orange-800 text-xs flex items-center gap-1"
            >
              <Lock className="w-3 h-3" />
              Premium
            </Badge>
          </div>
        )}

        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <CardTitle className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                {worksheet.title}
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 mt-1 line-clamp-2">
                {worksheet.description}
              </CardDescription>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            <Badge variant="outline" className="text-xs">
              <Clock className="w-3 h-3 mr-1" />
              {worksheet.estimated_time}
            </Badge>
            <Badge variant="outline" className="text-xs">
              <FileText className="w-3 h-3 mr-1" />
              {worksheet.pages} pages
            </Badge>
            <Badge
              variant="outline"
              className={`text-xs ${
                worksheet.difficulty === "Beginner"
                  ? "border-green-300 text-green-700"
                  : worksheet.difficulty === "Intermediate"
                  ? "border-yellow-300 text-yellow-700"
                  : worksheet.difficulty === "Advanced"
                  ? "border-orange-300 text-orange-700"
                  : "border-red-300 text-red-700"
              }`}
            >
              {worksheet.difficulty}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <div className="space-y-3">
            <div>
              <p className="text-xs font-medium text-gray-700 mb-1">
                Skills Covered:
              </p>
              <div className="flex flex-wrap gap-1">
                {worksheet.skills?.slice(0, 4).map((skill, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="text-xs bg-blue-50 text-blue-700"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users className="w-4 h-4" />
                <span>{worksheet.age}</span>
                <span>•</span>
                <span className="capitalize">{worksheet.category}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                onClick={() => handlePreview(worksheet)}
                variant="outline"
                className="flex-1"
                size="sm"
              >
                <Eye className="w-4 h-4 mr-1" />
                Preview
              </Button>
              <Button
                onClick={() => handleDownload(worksheet)}
                className={`flex-1 ${
                  user &&
                  (user.subscription_tier === "premium" ||
                    user.subscription_tier === "unlimited")
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
                size="sm"
                disabled={
                  paymentProcessing && processingWorksheetId === worksheet.id
                }
              >
                {paymentProcessing && processingWorksheetId === worksheet.id ? (
                  <>
                    <div className="w-4 h-4 mr-1 animate-spin border-2 border-white border-t-transparent rounded-full" />
                    Processing...
                  </>
                ) : (
                  <>
                    {/* Check if it's a free worksheet first (Little Learners) */}
                    {selectedCategory === "little-learners" ||
                    worksheet.free === true ? (
                      <>
                        <Download className="w-4 h-4 mr-1" />
                        Free Download
                      </>
                    ) : user &&
                      (user.subscription_tier === "premium" ||
                        user.subscription_tier === "unlimited" ||
                        user.subscription_status === "active" ||
                        user.subscription_status === "trial") &&
                      !(
                        user.trial_expired === true ||
                        user.subscription_status === "expired"
                      ) ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Premium Download
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-4 h-4 mr-1" />
                        £0.99 Download
                      </>
                    )}
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <PageLayout
      title={
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Brain className="w-8 h-8 text-blue-600" />
          AI-Powered Printable Worksheets
        </Box>
      }
    >
      <div>
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Unlimited professionally designed worksheets generated by advanced
            AI for the complete British curriculum. From EYFS to University
            level with professional I Learn Tutors branding.
          </p>
        </div>

        {/* Category Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? `${category.color} text-white shadow-lg scale-105`
                  : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:shadow-md"
              }`}
            >
              {category.icon}
              <span>{category.name}</span>
              {selectedCategory === category.id && (
                <Sparkles className="w-4 h-4" />
              )}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search worksheets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Age Filter */}
            <div className="relative">
              <select
                value={selectedAge}
                onChange={(e) => setSelectedAge(e.target.value)}
                className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                {ageGroups.map((age) => (
                  <option key={age.id} value={age.id}>
                    {age.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Subject Filter */}
            <div className="relative">
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-center bg-blue-50 rounded-lg p-2">
              <span className="text-sm font-medium text-blue-700">
                {filteredContent.length} AI Worksheets
              </span>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredContent.map((worksheet) => (
            <WorksheetCard key={worksheet.id} worksheet={worksheet} />
          ))}
        </div>

        {/* Empty State */}
        {filteredContent.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No worksheets found
            </h3>
            <p className="text-gray-600">
              Try adjusting your filters or search terms
            </p>
          </div>
        )}

        {/* Preview Modal */}
        <PreviewModal />
      </div>
    </PageLayout>
  );
};

export default PrintableWorksheets;
