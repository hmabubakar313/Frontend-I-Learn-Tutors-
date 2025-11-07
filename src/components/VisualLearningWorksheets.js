import {
  Clock,
  Download,
  Eye,
  Heart,
  ImageIcon,
  Palette,
  Shapes,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import PageLayout from "@/app-layout/PageLayout";

const VisualLearningWorksheets = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [worksheets, setWorksheets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [previewModal, setPreviewModal] = useState(null);

  const topics = [
    { id: "all", name: "All Topics", icon: "🎯", color: "bg-gray-500" },
    { id: "shapes", name: "Shapes", icon: "🔺", color: "bg-blue-500" },
    { id: "colors", name: "Colors", icon: "🎨", color: "bg-purple-500" },
    { id: "animals", name: "Animals", icon: "🐨", color: "bg-green-500" },
    { id: "patterns", name: "Patterns", icon: "🔄", color: "bg-orange-500" },
    { id: "counting", name: "Counting", icon: "🔢", color: "bg-red-500" },
    { id: "memory", name: "Memory", icon: "🧠", color: "bg-pink-500" },
  ];

  // SIMPLE VISUAL LEARNING CONTENT - IMAGES AND SHORT WORDS ONLY
  const visualLearningContent = [
    {
      id: "shapes_basic",
      title: "🔺 Shapes",
      topic: "shapes",
      ageGroup: "3-6",
      level: "basic",
      description: "Learn basic shapes with pictures",
      content: [
        { image: "🔺", word: "Triangle" },
        { image: "⭕", word: "Circle" },
        { image: "⬜", word: "Square" },
        { image: "⭐", word: "Star" },
        { image: "❤️", word: "Heart" },
        { image: "💎", word: "Diamond" },
      ],
    },
    {
      id: "colors_basic",
      title: "🎨 Colors",
      topic: "colors",
      ageGroup: "3-6",
      level: "basic",
      description: "Learn colors with pictures",
      content: [
        { image: "🔴", word: "Red" },
        { image: "🟢", word: "Green" },
        { image: "🔵", word: "Blue" },
        { image: "🟡", word: "Yellow" },
        { image: "🟠", word: "Orange" },
        { image: "🟣", word: "Purple" },
      ],
    },
    {
      id: "animals_basic",
      title: "🐨 Animals",
      topic: "animals",
      ageGroup: "3-8",
      level: "basic",
      description: "Learn animals with pictures",
      content: [
        { image: "🐱", word: "Cat" },
        { image: "🐶", word: "Dog" },
        { image: "🐰", word: "Rabbit" },
        { image: "🐻", word: "Bear" },
        { image: "🐸", word: "Frog" },
        { image: "🐝", word: "Bee" },
      ],
    },
    {
      id: "counting_basic",
      title: "🔢 Numbers",
      topic: "counting",
      ageGroup: "3-6",
      level: "basic",
      description: "Learn numbers with pictures",
      content: [
        { image: "1️⃣", word: "One" },
        { image: "2️⃣", word: "Two" },
        { image: "3️⃣", word: "Three" },
        { image: "4️⃣", word: "Four" },
        { image: "5️⃣", word: "Five" },
        { image: "6️⃣", word: "Six" },
      ],
    },
    {
      id: "fruits_basic",
      title: "🍎 Fruits",
      topic: "food",
      ageGroup: "3-6",
      level: "basic",
      description: "Learn fruits with pictures",
      content: [
        { image: "🍎", word: "Apple" },
        { image: "🍌", word: "Banana" },
        { image: "🍊", word: "Orange" },
        { image: "🍇", word: "Grapes" },
        { image: "🍓", word: "Berry" },
        { image: "🥝", word: "Kiwi" },
      ],
    },
    {
      id: "weather_basic",
      title: "☀️ Weather",
      topic: "weather",
      ageGroup: "4-7",
      level: "basic",
      description: "Learn weather with pictures",
      content: [
        { image: "☀️", word: "Sun" },
        { image: "🌙", word: "Moon" },
        { image: "☁️", word: "Cloud" },
        { image: "🌧️", word: "Rain" },
        { image: "❄️", word: "Snow" },
        { image: "⚡", word: "Storm" },
      ],
    },
  ];

  const filteredContent =
    selectedTopic === "all"
      ? visualLearningContent
      : visualLearningContent.filter((item) => item.topic === selectedTopic);

  const generateSimpleWorksheet = (worksheet) => {
    const htmlContent = `
      <div style="font-family: 'Arial', sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; background: white;">
        <header style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #0f4761; padding-bottom: 20px;">
          <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 10px;">
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAxsAAAMgCAYAAABLY3+n..." alt="I Learn Tutors" style="height: 30px; margin-right: 10px;" />
          </div>
          <h1 style="color: #0f4761; font-size: 28pt; font-weight: bold; margin: 0;">
            ${worksheet.title}
          </h1>
          <p style="color: #666; font-size: 12pt; margin: 10px 0 0 0;">Age ${
            worksheet.ageGroup
          } • ${worksheet.description}</p>
        </header>
        
        <div style="margin-bottom: 25px; background: #f8f9fa; padding: 15px; border-radius: 8px;">
          <div style="display: flex; justify-content: space-between;">
            <div><strong>Name:</strong> ________________</div>
            <div><strong>Date:</strong> __________</div>
          </div>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 20px 0;">
          ${worksheet.content
            .map(
              (item) => `
            <div style="text-align: center; padding: 20px; border: 2px solid #e3f2fd; border-radius: 10px; background: #f8f9fa;">
              <div style="font-size: 48pt; margin-bottom: 10px;">${item.image}</div>
              <div style="font-size: 18pt; font-weight: bold; color: #0f4761;">${item.word}</div>
            </div>
          `
            )
            .join("")}
        </div>
        
        <footer style="margin-top: 40px; padding: 20px; border-top: 3px solid #0f4761; text-align: center; background: #f8f9fa;">
          <p style="color: #666; font-size: 10pt; margin: 5px 0;">© 2025 I Learn Tutors. All rights reserved.</p>
          <p style="color: #0f4761; font-size: 10pt; margin: 5px 0; font-weight: bold;">🌐 www.ilearntutors.com</p>
        </footer>
      </div>
    `;

    // Create and download PDF
    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${worksheet.title.replace(/[^a-z0-9]/gi, "_")}.html`;
    link.click();
    URL.revokeObjectURL(url);

    toast({
      title: "✅ Visual Learning Downloaded!",
      description: `${worksheet.title} worksheet ready for learning!`,
    });
  };

  const generateWorksheet = async (
    topic,
    level = "basic",
    ageGroup = "3-6"
  ) => {
    // Check user subscription status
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

    if (!hasValidAccess) {
      // Show payment modal for non-subscribers
      const confirmed = window.confirm(
        `💳 Premium Feature\n\n` +
          `This visual learning worksheet costs £0.99 to download.\n\n` +
          `Visual Learning: ${
            topic.charAt(0).toUpperCase() + topic.slice(1)
          }\n\n` +
          `Would you like to proceed to payment?`
      );

      if (confirmed) {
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
                worksheet_id: `visual_${topic}_${level}_${ageGroup}`,
                title: `Visual Learning: ${
                  topic.charAt(0).toUpperCase() + topic.slice(1)
                }`,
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
        }
      }
      return;
    }

    // Direct download for subscribers
    try {
      setLoading(true);
      const response = await fetch(
        `${BACKEND_URL}/visual-learning/create-worksheet`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic,
            level,
            age_group: ageGroup,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        const link = document.createElement("a");
        link.href = data.worksheet_pdf;
        link.download = `visual_learning_${topic}_worksheet.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        toast({
          title: "Success!",
          description: `Visual Learning ${topic} worksheet downloaded successfully`,
          variant: "default",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to generate worksheet",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error generating worksheet:", error);
      toast({
        title: "Error",
        description: "Failed to generate worksheet",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const previewWorksheet = async (topic, level = "basic", ageGroup = "3-6") => {
    // Check user subscription status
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

    if (!hasValidAccess) {
      // Show payment prompt for non-subscribers
      const confirmed = window.confirm(
        `💳 Premium Feature\n\n` +
          `This visual learning worksheet costs £0.99 to download.\n\n` +
          `Visual Learning: ${
            topic.charAt(0).toUpperCase() + topic.slice(1)
          }\n\n` +
          `Would you like to proceed to payment to access this content?`
      );

      if (confirmed) {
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
                worksheet_id: `visual_${topic}_${level}_${ageGroup}`,
                title: `Visual Learning: ${
                  topic.charAt(0).toUpperCase() + topic.slice(1)
                }`,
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
        }
      }
      return;
    }

    // Direct preview for subscribers
    try {
      const response = await fetch(
        `${BACKEND_URL}/visual-learning/create-worksheet`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic,
            level,
            age_group: ageGroup,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setPreviewModal({
          title: data.title,
          pdfData: data.worksheet_pdf,
          topic,
          level,
          ageGroup,
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to generate preview",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error generating preview:", error);
      toast({
        title: "Error",
        description: "Failed to generate preview",
        variant: "destructive",
      });
    }
  };

  const filteredWorksheets =
    selectedTopic === "all"
      ? worksheets
      : worksheets.filter((w) => w.topic === selectedTopic);

  // if (loading) {
  //   return (
  //     <div className="p-8">
  //       <div className="animate-pulse">
  //         <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
  //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  //           {[1, 2, 3, 4, 5, 6].map((i) => (
  //             <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
  //           ))}
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <PageLayout title="Visual Learning Worksheets">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Visual Learning Worksheets
        </h1>
        <p className="text-gray-600">
          Interactive visual activities for enhanced learning
        </p>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Choose Topic
        </h3>
        <div className="flex flex-wrap gap-3">
          {topics.map((topic) => (
            <Button
              key={topic.id}
              variant={selectedTopic === topic.id ? "default" : "outline"}
              onClick={() => setSelectedTopic(topic.id)}
              className={selectedTopic === topic.id ? topic.color : ""}
            >
              <span className="mr-2">{topic.icon}</span>
              {topic.name}
            </Button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Quick Generate
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {topics.slice(1).map((topic) => (
            <Card
              key={topic.id}
              className="hover:shadow-lg transition-all duration-200 cursor-pointer group"
            >
              <CardContent className="p-4 text-center">
                <div
                  className={`w-12 h-12 ${topic.color} rounded-xl flex items-center justify-center text-2xl mb-3 mx-auto group-hover:scale-110 transition-transform duration-200`}
                >
                  {topic.icon}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {topic.name}
                </h4>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => previewWorksheet(topic.id)}
                    className="flex-1"
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => generateWorksheet(topic.id)}
                    className="flex-1"
                  >
                    <Download className="w-3 h-3 mr-1" />
                    Get
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          What's Special About Visual Learning?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
            <Shapes className="w-8 h-8 text-blue-600 mb-2" />
            <h4 className="font-semibold text-blue-900">
              Real Visual Elements
            </h4>
            <p className="text-blue-700 text-sm">
              Actual drawn shapes, not just emojis
            </p>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg">
            <Palette className="w-8 h-8 text-purple-600 mb-2" />
            <h4 className="font-semibold text-purple-900">Color Recognition</h4>
            <p className="text-purple-700 text-sm">
              Interactive color learning activities
            </p>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg">
            <Heart className="w-8 h-8 text-green-600 mb-2" />
            <h4 className="font-semibold text-green-900">Age Appropriate</h4>
            <p className="text-green-700 text-sm">
              Designed for ages 3-7 years
            </p>
          </div>
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg">
            <Star className="w-8 h-8 text-orange-600 mb-2" />
            <h4 className="font-semibold text-orange-900">Proper Spacing</h4>
            <p className="text-orange-700 text-sm">
              Enhanced layout and alignment
            </p>
          </div>
        </div>
      </div>

      {previewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="text-lg font-semibold">{previewModal.title}</h3>
              <Button variant="outline" onClick={() => setPreviewModal(null)}>
                Close
              </Button>
            </div>
            <div className="p-4 h-[70vh] overflow-auto">
              <iframe
                src={previewModal.pdfData}
                width="100%"
                height="100%"
                className="border-0"
                title="Worksheet Preview"
              />
            </div>
            <div className="p-4 border-t flex gap-2">
              <Button
                variant="outline"
                onClick={() =>
                  generateWorksheet(
                    previewModal.topic,
                    previewModal.level,
                    previewModal.ageGroup
                  )
                }
                className="flex-1"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Full Worksheet
              </Button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default VisualLearningWorksheets;
