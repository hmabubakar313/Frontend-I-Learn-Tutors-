import { BookOpen, FileText } from "lucide-react";
import type React from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const PracticeSection: React.FC = () => {
  const navigate = useNavigate();

  const practiceList = [
    {
      stage: "Key Stage 1 (Ages 5-7)",
      subjects: "Phonics, Number bonds, Basic writing",
      sessions: "50+ sessions",
    },
    {
      stage: "Key Stage 2 (Ages 7-11)",
      subjects: "Times tables, Reading comprehension, Science basics",
      sessions: "75+ sessions",
    },
    {
      stage: "Key Stage 3 (Ages 11-14)",
      subjects: "Algebra, Literature analysis, Science concepts",
      sessions: "100+ sessions",
    },
    {
      stage: "Key Stage 4 (Ages 14-16)",
      subjects: "GCSE preparation, Advanced topics",
      sessions: "120+ sessions",
    },
    {
      stage: "A-Levels (Ages 16-18)",
      subjects: "University preparation, Specialist subjects",
      sessions: "150+ sessions",
    },
  ];

  const worksheets = [
    {
      language: "Arabic Language",
      icon: "🇸🇦",
      worksheets: "500+ worksheets",
      features: "Audio pronunciation, Cultural content",
    },
    {
      language: "French Language",
      icon: "🇫🇷",
      worksheets: "400+ worksheets",
      features: "Native audio, Grammar focus",
    },
    {
      language: "Spanish Language",
      icon: "🇪🇸",
      worksheets: "400+ worksheets",
      features: "Pronunciation guides, Culture",
    },
    {
      language: "English Language",
      icon: "🇬🇧",
      worksheets: "600+ worksheets",
      features: "Phonics, Grammar, Writing",
    },
    {
      language: "All Key Stage Subjects",
      icon: "📚",
      worksheets: "1000+ worksheets",
      features: "Math, Science, History, Geography",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <img
              src="/ilearn-tutors-logo.png"
              alt="I Learn Tutors"
              className="w-16 h-16 object-contain mr-4"
            />
            <h2 className="text-4xl font-bold">
              Key Stage Practice Sessions & Unlimited Worksheets
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive practice materials for every Key Stage - Unlimited
            access for subscribers
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <Card className="group hover:shadow-2xl transition-all duration-300">
            <CardHeader className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8" />
              </div>
              <CardTitle className="text-2xl">
                Key Stage Practice Sessions
              </CardTitle>
              <CardDescription className="text-blue-100">
                Interactive practice for all UK curriculum levels
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                {practiceList.map((ks, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-lg p-4 hover:bg-blue-50 transition-colours"
                  >
                    <h4 className="font-bold text-lg text-blue-600">
                      {ks.stage}
                    </h4>
                    <p className="text-gray-600 text-sm mb-2">{ks.subjects}</p>
                    <Badge
                      variant="outline"
                      className="bg-green-100 text-green-800"
                    >
                      {ks.sessions}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button
                className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600"
                onClick={() => navigate("/exam-boards")}
              >
                🎓 Edexcel, AQA, OCR Exam Prep
              </Button>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-300">
            <CardHeader className="text-center bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-t-lg">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8" />
              </div>
              <CardTitle className="text-2xl">Unlimited Worksheets</CardTitle>
              <CardDescription className="text-green-100">
                Endless practice materials for subscribers
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                {worksheets.map((lang, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-lg p-4 hover:bg-green-50 transition-colours"
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-2xl">{lang.icon}</span>
                      <h4 className="font-bold text-lg text-green-600">
                        {lang.language}
                      </h4>
                    </div>
                    <Badge
                      variant="outline"
                      className="bg-orange-100 text-orange-800 mb-2"
                    >
                      {lang.worksheets}
                    </Badge>
                    <p className="text-gray-600 text-sm">{lang.features}</p>
                  </div>
                ))}
              </div>
              <Button
                className="w-full mt-6 bg-gradient-to-r from-green-600 to-teal-600"
                onClick={() => navigate("/exam-boards")}
              >
                🎯 UK Exam Board Practice
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <CardContent className="p-8">
            <h3 className="text-3xl font-bold text-center mb-8">
              🎯 Real Audio & Video APIs Included
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white">🔊</span>
                </div>
                <h4 className="text-xl font-bold mb-2">Professional Audio</h4>
                <p className="text-purple-100">
                  Native pronunciation for Arabic, French, Spanish, English with
                  multiple accent options
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white">🎥</span>
                </div>
                <h4 className="text-xl font-bold mb-2">Educational Videos</h4>
                <p className="text-purple-100">
                  AI-generated educational content with cultural context and
                  interactive elements
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white">🌐</span>
                </div>
                <h4 className="text-xl font-bold mb-2">
                  Multi-Language Support
                </h4>
                <p className="text-purple-100">
                  Complete support for 7+ languages with cultural immersion
                  content
                </p>
              </div>
            </div>

            <div className="text-center mt-8">
              <Button
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100 font-bold text-wrap"
              >
                🚀 Subscribe for Unlimited Access - Start Learning Now!
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default PracticeSection;
