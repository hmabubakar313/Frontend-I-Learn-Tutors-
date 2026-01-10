import {
  Brain,
  FileText,
  MessageCircle,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";
import type React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: <Users className="w-8 h-8 text-blue-600" />,
    title: "Expert Tutors",
    description:
      "Qualified teachers specialising in UK curriculum from Key Stage 1 to A-Levels",
  },
  {
    icon: <Brain className="w-8 h-8 text-purple-600" />,
    title: "AI Assistant",
    description:
      "24/7 AI tutoring support for instant help with homework and concept clarification",
  },
  {
    icon: <Video className="w-8 h-8 text-green-600" />,
    title: "Video Sessions",
    description:
      "One-on-one video tutoring sessions with interactive whiteboard and screen sharing",
  },
  {
    icon: <FileText className="w-8 h-8 text-orange-600" />,
    title: "Study Materials",
    description:
      "Comprehensive library of UK curriculum-aligned resources and practice exercises",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-red-600" />,
    title: "Progress Tracking",
    description:
      "Real-time analytics and progress reports for students and parents",
  },
  {
    icon: <MessageCircle className="w-8 h-8 text-indigo-600" />,
    title: "Messaging",
    description:
      "Secure in-app messaging between students, tutors, and parents",
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Everything Your Child Needs to Excel
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive learning platform combining human expertise with AI
            technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg"
            >
              <CardHeader>
                <div className="mb-4 group-hover:scale-110 transition-transform duration-200">
                  {feature.icon}
                </div>
                <CardTitle className="group-hover:text-blue-600 transition-colours duration-200">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
