import {
  Baby,
  BookOpen,
  Clock,
  Download,
  FileText,
  GraduationCap,
  School,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

const BritishCurriculumWorksheets = () => {
  const [worksheets, setWorksheets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(null);

  useEffect(() => {
    fetchWorksheets();
  }, []);

  const fetchWorksheets = async () => {
    try {
      console.log(
        "Fetching from:",
        `${BACKEND_URL}/british-curriculum/worksheets`,
      );

      const response = await fetch(
        `${BACKEND_URL}/british-curriculum/worksheets`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          credentials: "include",
        },
      );

      console.log("Response status:", response.status);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Data received:", data);

      if (data.success) {
        setWorksheets(data.worksheets);
        console.log("Worksheets set:", data.worksheets.length);
      } else {
        console.error("API returned success: false");
        // Set fallback data if API fails
        setWorksheets([]);
      }
    } catch (error) {
      console.error("Error fetching worksheets:", error);
      // Don't let the error break the UI - show empty state
      setWorksheets([]);
    } finally {
      setLoading(false);
    }
  };

  const downloadWorksheet = async (worksheetId, _title) => {
    try {
      setDownloading(worksheetId);
      console.log("Downloading worksheet:", worksheetId);

      const response = await fetch(
        `${BACKEND_URL}/british-curriculum/worksheets/${worksheetId}/download`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          credentials: "include",
        },
      );

      console.log("Download response status:", response.status);

      if (!response.ok) {
        throw new Error(`Download failed! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Download data received:", data.success);

      if (data.success) {
        // Create download link
        const link = document.createElement("a");
        link.href = data.download_url;
        link.download = data.filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        console.log("Download initiated successfully");
      } else {
        throw new Error("Download failed: API returned success: false");
      }
    } catch (error) {
      console.error("Error downloading worksheet:", error);
      alert(
        `Download failed: ${error.message}. Please try again or contact support.`,
      );
    } finally {
      setDownloading(null);
    }
  };

  const getKeyStageIcon = (keyStage) => {
    switch (keyStage) {
      case "EYFS":
        return <Baby className="w-6 h-6 text-pink-500" />;
      case "KS1":
        return <School className="w-6 h-6 text-blue-500" />;
      case "KS2":
        return <BookOpen className="w-6 h-6 text-green-500" />;
      case "KS3":
        return <Users className="w-6 h-6 text-orange-500" />;
      case "KS4":
        return <FileText className="w-6 h-6 text-purple-500" />;
      case "KS5":
        return <GraduationCap className="w-6 h-6 text-red-500" />;
      default:
        return <FileText className="w-6 h-6 text-gray-500" />;
    }
  };

  const getKeyStageColor = (keyStage) => {
    switch (keyStage) {
      case "EYFS":
        return "bg-pink-100 text-pink-800";
      case "KS1":
        return "bg-blue-100 text-blue-800";
      case "KS2":
        return "bg-green-100 text-green-800";
      case "KS3":
        return "bg-orange-100 text-orange-800";
      case "KS4":
        return "bg-purple-100 text-purple-800";
      case "KS5":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">
              Loading British Curriculum Worksheets...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            I Learn Tutors British Curriculum Worksheets
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive worksheets covering all key stages of the British
            curriculum, designed by educational experts with our signature
            branding.
          </p>
        </div>

        {/* Key Features */}
        <div className="bg-white rounded-lg p-6 mb-8 shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-center">
            Key Features
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center">
              <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold">Comprehensive Content</h3>
              <p className="text-sm text-gray-600">
                Full curriculum coverage for each key stage
              </p>
            </div>
            <div className="text-center">
              <Download className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold">Instant Download</h3>
              <p className="text-sm text-gray-600">
                High-quality PDF with I Learn Tutors branding
              </p>
            </div>
            <div className="text-center">
              <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="font-semibold">Ready to Use</h3>
              <p className="text-sm text-gray-600">
                No preparation needed, perfect for immediate use
              </p>
            </div>
          </div>
        </div>

        {/* Worksheets Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {worksheets.map((worksheet) => (
            <Card
              key={worksheet.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    {getKeyStageIcon(worksheet.key_stage)}
                    <div>
                      <CardTitle className="text-lg">
                        {worksheet.title}
                      </CardTitle>
                      <Badge
                        className={`mt-1 ${getKeyStageColor(
                          worksheet.key_stage,
                        )}`}
                      >
                        {worksheet.key_stage}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      Age Range:
                    </p>
                    <p className="text-sm text-gray-600">
                      {worksheet.age_range}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700">Years:</p>
                    <p className="text-sm text-gray-600">{worksheet.years}</p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      Core Subjects:
                    </p>
                    <p className="text-sm text-gray-600">
                      {worksheet.subjects}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">
                      {worksheet.description}
                    </p>
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <Button
                  onClick={() =>
                    downloadWorksheet(worksheet.id, worksheet.title)
                  }
                  disabled={downloading === worksheet.id}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {downloading === worksheet.id ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Generating PDF...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Download className="w-4 h-4" />
                      <span>Download Worksheet</span>
                    </div>
                  )}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Copyright Notice */}
        <div className="text-center mt-12 pt-8 border-t border-gray-200">
          <p className="text-gray-600">
            © I Learn Tutors - All worksheets are branded with our exclusive
            logo and copyright
          </p>
          <p className="text-sm text-gray-500 mt-2">
            These worksheets are designed exclusively for I Learn Tutors and
            feature our professional branding
          </p>
        </div>
      </div>
    </div>
  );
};

export default BritishCurriculumWorksheets;
