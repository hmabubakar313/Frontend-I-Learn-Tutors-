import {
  Accessibility,
  BarChart,
  Brain,
  Calendar,
  Globe,
  Smartphone,
  Trophy,
  Users,
} from "lucide-react";
import { Card, CardContent } from "../../../ui/card";
import { Checkbox } from "../../../ui/checkbox";
import { Label } from "../../../ui/label";
import { Textarea } from "../../../ui/textarea";

export default function PreferencesStep({
  formData,
  handleInputChange,
  handleArrayToggle,
  errors,
}) {
  const handleCheckboxChange = (field, value, checked) => {
    if (checked) {
      handleArrayToggle(field, value);
    } else {
      handleArrayToggle(field, value);
    }
  };

  const features = [
    {
      id: "AI-Powered Matching",
      icon: <Brain className="w-5 h-5" />,
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-200",
    },
    {
      id: "Progress Tracking",
      icon: <BarChart className="w-5 h-5" />,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      id: "Gamification",
      icon: <Trophy className="w-5 h-5" />,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
      border: "border-yellow-200",
    },
    {
      id: "Mobile App",
      icon: <Smartphone className="w-5 h-5" />,
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-200",
    },
    {
      id: "Offline Resources",
      icon: <Globe className="w-5 h-5" />,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      border: "border-indigo-200",
    },
    {
      id: "Parent Dashboard",
      icon: <Users className="w-5 h-5" />,
      color: "text-pink-600",
      bg: "bg-pink-50",
      border: "border-pink-200",
    },
    {
      id: "Peer Learning Groups",
      icon: <Users className="w-5 h-5" />,
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-200",
    },
    {
      id: "Virtual Reality Learning",
      icon: <Brain className="w-5 h-5" />,
      color: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-200",
    },
    {
      id: "Sign Language Support",
      icon: <Accessibility className="w-5 h-5" />,
      color: "text-teal-600",
      bg: "bg-teal-50",
      border: "border-teal-200",
    },
    {
      id: "Multi-language Support",
      icon: <Globe className="w-5 h-5" />,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
      border: "border-cyan-200",
    },
    {
      id: "Accessibility Tools",
      icon: <Accessibility className="w-5 h-5" />,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
    },
    {
      id: "Study Planner",
      icon: <Calendar className="w-5 h-5" />,
      color: "text-violet-600",
      bg: "bg-violet-50",
      border: "border-violet-200",
    },
  ];

  const perks = [
    {
      id: "Discounted Pricing",
      icon: <Trophy className="w-5 h-5" />,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
      border: "border-yellow-200",
    },
    {
      id: "Free Trial Period",
      icon: <Calendar className="w-5 h-5" />,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      id: "Priority Support",
      icon: <Users className="w-5 h-5" />,
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-200",
    },
    {
      id: "Beta Feature Access",
      icon: <Brain className="w-5 h-5" />,
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-200",
    },
    {
      id: "Free Resources",
      icon: <Globe className="w-5 h-5" />,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      border: "border-indigo-200",
    },
    {
      id: "Exclusive Webinars",
      icon: <Users className="w-5 h-5" />,
      color: "text-pink-600",
      bg: "bg-pink-50",
      border: "border-pink-200",
    },
    {
      id: "Community Access",
      icon: <Users className="w-5 h-5" />,
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-200",
    },
    {
      id: "Personalised Onboarding",
      icon: <Accessibility className="w-5 h-5" />,
      color: "text-teal-600",
      bg: "bg-teal-50",
      border: "border-teal-200",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Features Wanted */}
      <div className="space-y-4">
        <Label className="text-lg font-semibold text-gray-800">
          Features you'd like to see in I Learn Tutors:
        </Label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature) => (
            <Card
              key={feature.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                formData.featuresWanted?.includes(feature.id)
                  ? `ring-2 ring-indigo-500 ${feature.bg} shadow-lg`
                  : `hover:${feature.bg} ${feature.border} border-2`
              }`}
              onClick={() => handleArrayToggle("featuresWanted", feature.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id={`feature-${feature.id}`}
                    checked={
                      formData.featuresWanted?.includes(feature.id) || false
                    }
                    onCheckedChange={(checked) =>
                      handleCheckboxChange(
                        "featuresWanted",
                        feature.id,
                        checked,
                      )
                    }
                    className="border-2"
                  />
                  <div className={feature.color}>{feature.icon}</div>
                  <Label
                    htmlFor={`feature-${feature.id}`}
                    className="text-sm font-medium cursor-pointer flex-1"
                  >
                    {feature.id}
                  </Label>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        <Label
          htmlFor="recommendations"
          className="text-lg font-semibold text-gray-800"
        >
          What specific features or improvements would you like to see? Any
          suggestions?
        </Label>
        <Textarea
          id="recommendations"
          value={formData.recommendations || ""}
          onChange={(e) => handleInputChange("recommendations", e.target.value)}
          placeholder="Share your ideas and suggestions for making I Learn Tutors the best learning platform..."
          className="border-2 border-gray-200 focus:border-indigo-500 min-h-[120px]"
        />
      </div>

      {/* Early Bird Perks */}
      <div className="space-y-4">
        <Label className="text-lg font-semibold text-gray-800">
          Early Bird Perks You're Most Interested In:
        </Label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {perks.map((perk) => (
            <Card
              key={perk.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                formData.interestedPerks?.includes(perk.id)
                  ? `ring-2 ring-green-500 ${perk.bg} shadow-lg`
                  : `hover:${perk.bg} ${perk.border} border-2`
              }`}
              onClick={() => handleArrayToggle("interestedPerks", perk.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id={`perk-${perk.id}`}
                    checked={
                      formData.interestedPerks?.includes(perk.id) || false
                    }
                    onCheckedChange={(checked) =>
                      handleCheckboxChange("interestedPerks", perk.id, checked)
                    }
                    className="border-2"
                  />
                  <div className={perk.color}>{perk.icon}</div>
                  <Label
                    htmlFor={`perk-${perk.id}`}
                    className="text-sm font-medium cursor-pointer flex-1"
                  >
                    {perk.id}
                  </Label>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Additional Comments */}
      <div className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border-2 border-orange-200">
        <h3 className="text-lg font-semibold text-orange-800 mb-4">
          Anything else you'd like us to know?
        </h3>
        <Textarea
          value={formData.additionalComments || ""}
          onChange={(e) =>
            handleInputChange("additionalComments", e.target.value)
          }
          placeholder="Share any additional thoughts, concerns, or suggestions..."
          className="border-2 border-orange-200 focus:border-orange-500 bg-white"
        />
      </div>
    </div>
  );
}
