import { Input } from "@headlessui/react";
import { Star, ThumbsDown, ThumbsUp } from "lucide-react";
import { Card, CardContent } from "../../../ui/card";
import { Checkbox } from "../../../ui/checkbox";
import { Label } from "../../../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import { Textarea } from "../../../ui/textarea";

const learningPlatforms = [
  "Khan Academy",
  "Twinkl",
  "Coursera",
  "Udemy",
  "Chegg Tutors",
  "Wyzant",
  "Tutor.com",
  "Preply",
  "Cambly",
  "Duolingo",
  "Other",
];

export default function PlatformExperienceStep({
  formData,
  handleInputChange,
  handleArrayToggle,
  errors,
}) {
  const handleCheckboxChange = (field, value, checked) => {
    handleArrayToggle(field, value);
  };

  const isSocialMediaSelected = formData.referralSource === "social-media";
  const isSocialMediaSourceMissing =
    isSocialMediaSelected && !formData.socialMediaSource;
  const isOtherSourceSelected = formData.referralSource === "other";
  const isOtherSourceMissing = isOtherSourceSelected && !formData.otherSource;

  return (
    <div className="space-y-8">
      {/* Platform Usage */}
      <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200">
        <div className="flex items-center space-x-2 mb-6">
          <Checkbox
            id="usedOtherPlatforms"
            checked={formData.usedOtherPlatforms || false}
            onCheckedChange={(checked) =>
              handleInputChange("usedOtherPlatforms", checked)
            }
            className="border-2"
          />
          <Label
            htmlFor="usedOtherPlatforms"
            className="font-medium text-gray-700"
          >
            I have used other online learning platforms
          </Label>
        </div>

        {formData.usedOtherPlatforms && (
          <div className="space-y-6">
            <div className="space-y-4">
              <Label className="text-sm font-medium text-gray-700">
                Which platforms have you used?
              </Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {learningPlatforms.map((platform) => (
                  <Card
                    key={platform}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      formData.platformsUsed?.includes(platform)
                        ? "ring-2 ring-blue-500 bg-blue-50 shadow-lg"
                        : "hover:bg-gray-50 border-2 border-gray-200"
                    }`}
                    onClick={() => handleArrayToggle("platformsUsed", platform)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id={`platform-${platform}`}
                          checked={
                            formData.platformsUsed?.includes(platform) || false
                          }
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "platformsUsed",
                              platform,
                              checked,
                            )
                          }
                          className="border-2"
                        />
                        <Label
                          htmlFor={`platform-${platform}`}
                          className="text-sm cursor-pointer flex-1"
                        >
                          {platform}
                        </Label>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="platformExperience"
                className="text-sm font-medium text-gray-700"
              >
                What was your experience like? What worked well and what didn't?
              </Label>
              <Textarea
                id="platformExperience"
                value={formData.platformExperience || ""}
                onChange={(e) =>
                  handleInputChange("platformExperience", e.target.value)
                }
                placeholder="Share your experience with other platforms..."
                className="border-2 border-gray-200 focus:border-blue-500 min-h-[120px]"
              />
            </div>

            {/* Rating Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-green-50 border-green-200 border-2">
                <CardContent className="p-4 text-center">
                  <ThumbsUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-green-800">
                    What Worked Well
                  </h4>
                  <p className="text-sm text-green-600 mt-1">
                    Features you loved
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-red-50 border-red-200 border-2">
                <CardContent className="p-4 text-center">
                  <ThumbsDown className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-red-800">
                    What Didn't Work
                  </h4>
                  <p className="text-sm text-red-600 mt-1">
                    Pain points you faced
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-yellow-50 border-yellow-200 border-2">
                <CardContent className="p-4 text-center">
                  <Star className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-yellow-800">
                    Overall Rating
                  </h4>
                  <p className="text-sm text-yellow-600 mt-1">
                    Your general experience
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>

      {/* Referral Source */}
      <div className="space-y-4">
        <Label
          htmlFor="referralSource"
          className="text-lg font-semibold text-gray-800"
        >
          How did you hear about I Learn Tutors?{" "}
          <span className="text-red-500">*</span>
        </Label>
        {errors.referralSource && (
          <p className="text-red-500 text-sm mt-1">{errors.referralSource}</p>
        )}

        <Select
          value={formData.referralSource}
          onValueChange={(value) => handleInputChange("referralSource", value)}
        >
          <SelectTrigger
            className={`h-12 border-2 ${!formData.referralSource ? "border-red-500" : "border-gray-200"}`}
          >
            <SelectValue placeholder="Select source" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="social-media">
              Social Media (Facebook, Instagram, Twitter)
            </SelectItem>
            <SelectItem value="search-engine">
              Search Engine (Google, Bing)
            </SelectItem>
            <SelectItem value="friend-family">
              Friend/Family Recommendation
            </SelectItem>
            <SelectItem value="advertisement">Online Advertisement</SelectItem>
            <SelectItem value="blog-article">Blog/Article</SelectItem>
            <SelectItem value="youtube">YouTube</SelectItem>
            <SelectItem value="podcast">Podcast</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>

        {isSocialMediaSelected && (
          <div className="space-y-2">
            <Label
              htmlFor="socialMediaSource"
              className="text-sm font-medium text-gray-700"
            >
              Which Social Media Platform?{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              id="socialMediaSource"
              value={formData.socialMediaSource || ""}
              onChange={(e) =>
                handleInputChange("socialMediaSource", e.target.value)
              }
              placeholder="e.g., Facebook, Instagram, Twitter"
              className={`h-12 border-2  p-1 w-full ${isSocialMediaSourceMissing ? "border-red-500" : "border-gray-200"}`}
            />
            {errors.socialMediaSource && (
              <p className="text-red-500 text-sm mt-1">
                {errors.socialMediaSource}
              </p>
            )}
          </div>
        )}
        {isOtherSourceSelected && (
          <div className="space-y-2">
            <Label
              htmlFor="otherSource"
              className="text-sm font-medium text-gray-700"
            >
              Which Other Platform? <span className="text-red-500">*</span>
            </Label>
            <Input
              id="otherSource"
              value={formData.otherSource || ""}
              onChange={(e) => handleInputChange("otherSource", e.target.value)}
              placeholder="Please mention the platform"
              className={`h-12 border-2  p-1 w-full ${isOtherSourceMissing ? "border-red-500" : "border-gray-200"}`}
            />
            {errors.otherSource && (
              <p className="text-red-500 text-sm mt-1">{errors.otherSource}</p>
            )}
          </div>
        )}
      </div>

      {/* Expectations */}
      <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
        <h3 className="text-lg font-semibold text-purple-800 mb-4">
          What are your expectations from I Learn Tutors?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "Better Learning Outcomes",
            "More Affordable Pricing",
            "Better Tutor Matching",
            "Improved Accessibility",
            "Advanced Technology",
            "Personalised Experience",
            "Community Support",
            "Progress Tracking",
          ].map((expectation) => (
            <div
              key={expectation}
              className="flex items-center space-x-2 p-3 bg-white rounded-lg border border-gray-200"
            >
              <Checkbox
                id={`expectation-${expectation}`}
                checked={formData.expectations?.includes(expectation) || false}
                onCheckedChange={(checked) =>
                  handleCheckboxChange("expectations", expectation, checked)
                }
                className="border-2"
              />
              <Label
                htmlFor={`expectation-${expectation}`}
                className="text-sm cursor-pointer flex-1"
              >
                {expectation}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
