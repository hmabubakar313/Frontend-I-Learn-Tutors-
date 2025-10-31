import {
  BookOpen,
  MessageSquare,
  Mic,
  Palette,
  Users,
  Video,
} from "lucide-react";
import { Card, CardContent } from "../../../ui/card";
import { Checkbox } from "../../../ui/checkbox";
import { Label } from "../../../ui/label";

export default function LearningJourneyStep({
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

  const sessionTypes = [
    {
      id: "One-on-One Sessions",
      icon: <Video className="w-5 h-5" />,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      id: "Group Sessions",
      icon: <Users className="w-5 h-5" />,
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-200",
    },
    {
      id: "Self-Paced Learning",
      icon: <BookOpen className="w-5 h-5" />,
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-200",
    },
    {
      id: "Live Classes",
      icon: <Mic className="w-5 h-5" />,
      color: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-200",
    },
    {
      id: "Recorded Sessions",
      icon: <Video className="w-5 h-5" />,
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-200",
    },
    {
      id: "Interactive Workshops",
      icon: <Palette className="w-5 h-5" />,
      color: "text-pink-600",
      bg: "bg-pink-50",
      border: "border-pink-200",
    },
  ];

  const communicationTypes = [
    {
      id: "Video Calls",
      icon: <Video className="w-5 h-5" />,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      id: "Voice Calls",
      icon: <Mic className="w-5 h-5" />,
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-200",
    },
    {
      id: "Text Chat",
      icon: <MessageSquare className="w-5 h-5" />,
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-200",
    },
    {
      id: "Sign Language",
      icon: <Users className="w-5 h-5" />,
      color: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-200",
    },
    {
      id: "Screen Sharing",
      icon: <Video className="w-5 h-5" />,
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-200",
    },
    {
      id: "Interactive Whiteboard",
      icon: <Palette className="w-5 h-5" />,
      color: "text-pink-600",
      bg: "bg-pink-50",
      border: "border-pink-200",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Previous Experience */}
      <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200">
        <div className="flex items-center space-x-2 mb-4">
          <Checkbox
            id="previousTutoring"
            checked={formData.previousTutoringExperience || false}
            onCheckedChange={(checked) =>
              handleInputChange("previousTutoringExperience", checked)
            }
            className="border-2"
          />
          <Label
            htmlFor="previousTutoring"
            className="font-medium text-gray-700"
          >
            I have previous tutoring/teaching experience
          </Label>
        </div>
      </div>

      {/* Preferred Session Types */}
      <div className="space-y-4">
        <Label className="text-lg font-semibold text-gray-800">
          Preferred Session Types:
        </Label>
        {errors.preferredSessionType && (
          <p className="text-red-500 text-sm mt-1">
            {errors.preferredSessionType}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sessionTypes.map((type) => (
            <Card
              key={type.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                formData.preferredSessionType?.includes(type.id)
                  ? `ring-2 ring-indigo-500 ${type.bg} shadow-lg`
                  : `hover:${type.bg} ${type.border} border-2`
              }`}
              onClick={() => handleArrayToggle("preferredSessionType", type.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id={`session-${type.id}`}
                    checked={
                      formData.preferredSessionType?.includes(type.id) || false
                    }
                    onCheckedChange={(checked) =>
                      handleCheckboxChange(
                        "preferredSessionType",
                        type.id,
                        checked,
                      )
                    }
                    className="border-2"
                  />
                  <div className={type.color}>{type.icon}</div>
                  <Label
                    htmlFor={`session-${type.id}`}
                    className="text-sm font-medium cursor-pointer flex-1"
                  >
                    {type.id}
                  </Label>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Communication Preferences */}
      <div className="space-y-4">
        <Label className="text-lg font-semibold text-gray-800">
          Communication Preferences:
        </Label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {communicationTypes.map((comm) => (
            <Card
              key={comm.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                formData.communicationPreference?.includes(comm.id)
                  ? `ring-2 ring-purple-500 ${comm.bg} shadow-lg`
                  : `hover:${comm.bg} ${comm.border} border-2`
              }`}
              onClick={() =>
                handleArrayToggle("communicationPreference", comm.id)
              }
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id={`comm-${comm.id}`}
                    checked={
                      formData.communicationPreference?.includes(comm.id) ||
                      false
                    }
                    onCheckedChange={(checked) =>
                      handleCheckboxChange(
                        "communicationPreference",
                        comm.id,
                        checked,
                      )
                    }
                    className="border-2"
                  />
                  <div className={comm.color}>{comm.icon}</div>
                  <Label
                    htmlFor={`comm-${comm.id}`}
                    className="text-sm font-medium cursor-pointer flex-1"
                  >
                    {comm.id}
                  </Label>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Learning Goals */}
      <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
        <h3 className="text-lg font-semibold text-green-800 mb-4">
          What are your main learning goals?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "Improve Academic Performance",
            "Test Preparation",
            "Learn New Skills",
            "Career Development",
            "Personal Interest",
            "Special Needs Support",
          ].map((goal) => (
            <div
              key={goal}
              className="flex items-center space-x-2 p-3 bg-white rounded-lg border border-gray-200"
            >
              <Checkbox
                id={`goal-${goal}`}
                checked={formData.learningGoals?.includes(goal) || false}
                onCheckedChange={(checked) =>
                  handleCheckboxChange("learningGoals", goal, checked)
                }
                className="border-2"
              />
              <Label
                htmlFor={`goal-${goal}`}
                className="text-sm cursor-pointer flex-1"
              >
                {goal}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
