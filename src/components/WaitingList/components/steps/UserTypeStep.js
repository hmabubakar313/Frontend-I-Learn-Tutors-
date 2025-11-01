import { GraduationCap, Heart, Users } from "lucide-react";
import { Card, CardContent } from "../../../ui/card";
import { Checkbox } from "../../../ui/checkbox";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { RadioGroup, RadioGroupItem } from "../../../ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import { Textarea } from "../../../ui/textarea";

const subjects = [
  "Mathematics",
  "Science",
  "English",
  "History",
  "Geography",
  "Physics",
  "Chemistry",
  "Biology",
  "Computer Science",
  "Art",
  "Music",
  "Languages",
  "Sign Language",
  "Special Education",
  "Test Preparation",
  "Coding",
];

export default function UserTypeStep({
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

  return (
    <div className="space-y-8">
      {/* User Type Selection */}
      <div className="space-y-4">
        <Label className="text-lg font-semibold text-gray-800">I am a: *</Label>
        <RadioGroup
          value={formData.userType}
          onValueChange={(value) => handleInputChange("userType", value)}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <Card
            className={`cursor-pointer transition-all ${formData.userType === "student" ? "ring-4 ring-blue-500 bg-blue-50 shadow-lg" : "hover:shadow-md hover:bg-gray-50"}`}
          >
            <CardContent className="p-6 text-center">
              <RadioGroupItem
                value="student"
                id="student"
                className="sr-only"
              />
              <Label htmlFor="student" className="cursor-pointer">
                <GraduationCap className="w-12 h-12 mx-auto mb-3 text-blue-600" />
                <div className="font-semibold text-gray-800">Student</div>
                <div className="text-sm text-gray-500 mt-1">
                  I want to learn
                </div>
              </Label>
            </CardContent>
          </Card>

          <Card
            className={`cursor-pointer transition-all ${formData.userType === "tutor" ? "ring-4 ring-purple-500 bg-purple-50 shadow-lg" : "hover:shadow-md hover:bg-gray-50"}`}
          >
            <CardContent className="p-6 text-center">
              <RadioGroupItem value="tutor" id="tutor" className="sr-only" />
              <Label htmlFor="tutor" className="cursor-pointer">
                <Users className="w-12 h-12 mx-auto mb-3 text-purple-600" />
                <div className="font-semibold text-gray-800">Tutor/Teacher</div>
                <div className="text-sm text-gray-500 mt-1">
                  I want to teach
                </div>
              </Label>
            </CardContent>
          </Card>

          <Card
            className={`cursor-pointer transition-all ${formData.userType === "parent" ? "ring-4 ring-pink-500 bg-pink-50 shadow-lg" : "hover:shadow-md hover:bg-gray-50"}`}
          >
            <CardContent className="p-6 text-center">
              <RadioGroupItem value="parent" id="parent" className="sr-only" />
              <Label htmlFor="parent" className="cursor-pointer">
                <Heart className="w-12 h-12 mx-auto mb-3 text-pink-600" />
                <div className="font-semibold text-gray-800">
                  Parent/Guardian
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  For my children
                </div>
              </Label>
            </CardContent>
          </Card>
        </RadioGroup>
      </div>
      {errors.userType && (
        <p className="text-red-500 text-sm mt-1">{errors.userType}</p>
      )}

      {/* Student Specific Fields */}
      {formData.userType === "student" && (
        <div className="space-y-6 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
          <h3 className="text-lg font-semibold text-blue-800 flex items-center">
            <GraduationCap className="w-5 h-5 mr-2" />
            Student Information
          </h3>

          <div className="space-y-2">
            <Label
              htmlFor="gradeLevel"
              className="text-sm font-medium text-gray-700"
            >
              Current Grade Level/Education Level *
            </Label>
            {errors.gradeLevel && (
              <p className="text-red-500 text-sm mt-1">{errors.gradeLevel}</p>
            )}
            <Select
              value={formData.gradeLevel}
              onValueChange={(value) => handleInputChange("gradeLevel", value)}
            >
              <SelectTrigger className="h-12 border-2 border-gray-200">
                <SelectValue placeholder="Select your education level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="key_stage_1">
                  Key Stage 1 (Ages 5-7)
                </SelectItem>
                <SelectItem value="key_stage_2">
                  Key Stage 2 (Ages 7-11)
                </SelectItem>
                <SelectItem value="key_stage_3">
                  Key Stage 3 (Ages 11-14)
                </SelectItem>
                <SelectItem value="key_stage_4">
                  Key Stage 4 (GCSE, Ages 14-16)
                </SelectItem>
                <SelectItem value="a_levels">A-Levels (Ages 16-18)</SelectItem>
                <SelectItem value="college">College/University</SelectItem>
                <SelectItem value="adult">Adult Learner</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium text-gray-700">
              Subjects You're Interested In: *
            </Label>
            {errors.subjectsOfInterest && (
              <p className="text-red-500 text-sm mt-1">
                {errors.subjectsOfInterest}
              </p>
            )}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {subjects.map((subject) => (
                <div
                  key={subject}
                  className="flex items-center space-x-2 p-3 rounded-lg hover:bg-white transition-colors border border-gray-200"
                >
                  <Checkbox
                    id={`student-${subject}`}
                    checked={
                      formData.subjectsOfInterest?.includes(subject) || false
                    }
                    onCheckedChange={(checked) =>
                      handleCheckboxChange(
                        "subjectsOfInterest",
                        subject,
                        checked,
                      )
                    }
                    className="border-2"
                  />
                  <Label
                    htmlFor={`student-${subject}`}
                    className="text-sm cursor-pointer flex-1"
                  >
                    {subject}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium text-gray-700">
              Learning Style Preferences:
            </Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "Visual Learning",
                "Audio Learning",
                "Hands-on Learning",
                "Reading/Writing",
                "Interactive Learning",
                "Group Learning",
              ].map((style) => (
                <div
                  key={style}
                  className="flex items-center space-x-2 p-3 rounded-lg hover:bg-white transition-colors border border-gray-200"
                >
                  <Checkbox
                    id={`learning-${style}`}
                    checked={formData.learningStyle?.includes(style) || false}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange("learningStyle", style, checked)
                    }
                    className="border-2"
                  />
                  <Label
                    htmlFor={`learning-${style}`}
                    className="text-sm cursor-pointer flex-1"
                  >
                    {style}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 p-4 bg-white rounded-lg border-2 border-blue-200">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="hasDisability"
                checked={formData.hasDisability || false}
                onCheckedChange={(checked) =>
                  handleInputChange("hasDisability", checked)
                }
                className="border-2"
              />
              <Label
                htmlFor="hasDisability"
                className="font-medium text-gray-700"
              >
                I have special learning needs or disabilities
              </Label>
            </div>

            {formData.hasDisability && (
              <div className="space-y-4 ml-6 p-4 bg-blue-50 rounded-lg">
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-gray-700">
                    Type of Support Needed:
                  </Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {[
                      "Visual Impairment",
                      "Hearing Impairment",
                      "Learning Disability",
                      "ADHD",
                      "Autism Spectrum",
                      "Physical Disability",
                      "Other",
                    ].map((disability) => (
                      <div
                        key={disability}
                        className="flex items-center space-x-2 p-2 rounded border border-gray-200"
                      >
                        <Checkbox
                          id={`disability-${disability}`}
                          checked={
                            formData.disabilityType?.includes(disability) ||
                            false
                          }
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "disabilityType",
                              disability,
                              checked,
                            )
                          }
                          className="border-2"
                        />
                        <Label
                          htmlFor={`disability-${disability}`}
                          className="text-sm cursor-pointer flex-1"
                        >
                          {disability}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="accommodations"
                    className="text-sm font-medium text-gray-700"
                  >
                    Specific Accommodations Needed:
                  </Label>
                  <Textarea
                    id="accommodations"
                    value={formData.accommodationsNeeded || ""}
                    onChange={(e) =>
                      handleInputChange("accommodationsNeeded", e.target.value)
                    }
                    placeholder="Please describe any specific accommodations or support you need..."
                    className="border-2 border-gray-200 focus:border-blue-500"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tutor Specific Fields */}
      {formData.userType === "tutor" && (
        <div className="space-y-6 p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
          <h3 className="text-lg font-semibold text-purple-800 flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Tutor Information
          </h3>

          <div className="space-y-3">
            <Label className="text-sm font-medium text-gray-700">
              Subjects You Can Teach: *
            </Label>
            {errors.teachingSubjects && (
              <p className="text-red-500 text-sm mt-1">
                {errors.teachingSubjects}
              </p>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {subjects.map((subject) => (
                <div
                  key={subject}
                  className="flex items-center space-x-2 p-3 rounded-lg hover:bg-white transition-colors border border-gray-200"
                >
                  <Checkbox
                    id={`teach-${subject}`}
                    checked={
                      formData.teachingSubjects?.includes(subject) || false
                    }
                    onCheckedChange={(checked) =>
                      handleCheckboxChange("teachingSubjects", subject, checked)
                    }
                    className="border-2"
                  />
                  <Label
                    htmlFor={`teach-${subject}`}
                    className="text-sm cursor-pointer flex-1"
                  >
                    {subject}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="experienceLevel"
              className="text-sm font-medium text-gray-700"
            >
              Teaching Experience Level *
            </Label>
            {errors.experienceLevel && (
              <p className="text-red-500 text-sm mt-1">
                {errors.experienceLevel}
              </p>
            )}

            <Select
              value={formData.experienceLevel}
              onValueChange={(value) =>
                handleInputChange("experienceLevel", value)
              }
            >
              <SelectTrigger className="h-12 border-2 border-gray-200">
                <SelectValue placeholder="Select your experience level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">
                  New to Teaching (0-1 years)
                </SelectItem>
                <SelectItem value="intermediate">
                  Some Experience (2-5 years)
                </SelectItem>
                <SelectItem value="experienced">
                  Experienced (5-10 years)
                </SelectItem>
                <SelectItem value="expert">Expert (10+ years)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="qualifications"
              className="text-sm font-medium text-gray-700"
            >
              Qualifications & Certifications
            </Label>
            {errors.qualifications && (
              <p className="text-red-500 text-sm mt-1">
                {errors.qualifications}
              </p>
            )}

            <Textarea
              id="qualifications"
              value={formData.qualifications || ""}
              onChange={(e) =>
                handleInputChange("qualifications", e.target.value)
              }
              placeholder="List your degrees, certifications, and relevant qualifications..."
              className="border-2 border-gray-200 focus:border-purple-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label
                htmlFor="availableHours"
                className="text-sm font-medium text-gray-700"
              >
                Available Hours per Week
              </Label>
              <Select
                value={formData.availableHours}
                onValueChange={(value) =>
                  handleInputChange("availableHours", value)
                }
              >
                <SelectTrigger className="h-12 border-2 border-gray-200">
                  <SelectValue placeholder="Select availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-5">1-5 hours</SelectItem>
                  <SelectItem value="6-10">6-10 hours</SelectItem>
                  <SelectItem value="11-20">11-20 hours</SelectItem>
                  <SelectItem value="21-30">21-30 hours</SelectItem>
                  <SelectItem value="30+">30+ hours</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="hourlyRate"
                className="text-sm font-medium text-gray-700"
              >
                Preferred Hourly Rate (USD)
              </Label>
              <Input
                id="hourlyRate"
                value={formData.hourlyRate || ""}
                onChange={(e) =>
                  handleInputChange("hourlyRate", e.target.value)
                }
                placeholder="$25"
                className="h-12 border-2 border-gray-200 focus:border-purple-500"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium text-gray-700">
              Specializations:
            </Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "Special Needs Education",
                "Test Preparation",
                "Language Learning",
                "STEM Focus",
                "Arts & Creativity",
                "Adult Education",
              ].map((spec) => (
                <div
                  key={spec}
                  className="flex items-center space-x-2 p-3 rounded-lg hover:bg-white transition-colors border border-gray-200"
                >
                  <Checkbox
                    id={`spec-${spec}`}
                    checked={formData.specializations?.includes(spec) || false}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange("specializations", spec, checked)
                    }
                    className="border-2"
                  />
                  <Label
                    htmlFor={`spec-${spec}`}
                    className="text-sm cursor-pointer flex-1"
                  >
                    {spec}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Parent Specific Fields */}
      {formData.userType === "parent" && (
        <div className="space-y-6 p-6 bg-gradient-to-br from-pink-50 to-red-50 rounded-xl border-2 border-pink-200">
          <h3 className="text-lg font-semibold text-pink-800 flex items-center">
            <Heart className="w-5 h-5 mr-2" />
            Parent Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label
                htmlFor="numberOfChildren"
                className="text-sm font-medium text-gray-700"
              >
                Number of Children
              </Label>
              <Select
                value={formData.numberOfChildren}
                onValueChange={(value) =>
                  handleInputChange("numberOfChildren", value)
                }
              >
                <SelectTrigger className="h-12 border-2 border-gray-200">
                  <SelectValue placeholder="Select number" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 child</SelectItem>
                  <SelectItem value="2">2 children</SelectItem>
                  <SelectItem value="3">3 children</SelectItem>
                  <SelectItem value="4+">4+ children</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="childrenAges"
                className="text-sm font-medium text-gray-700"
              >
                Children's Ages
              </Label>
              <Input
                id="childrenAges"
                value={formData.childrenAges || ""}
                onChange={(e) =>
                  handleInputChange("childrenAges", e.target.value)
                }
                placeholder="e.g., 8, 12, 15"
                className="h-12 border-2 border-gray-200 focus:border-pink-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="childrenGrades"
              className="text-sm font-medium text-gray-700"
            >
              Children's Grade Levels
            </Label>
            {errors.childrenGrades && (
              <p className="text-red-500 text-sm mt-1">
                {errors.childrenGrades}
              </p>
            )}

            <Input
              id="childrenGrades"
              value={formData.childrenGrades || ""}
              onChange={(e) =>
                handleInputChange("childrenGrades", e.target.value)
              }
              placeholder="e.g., 3rd grade, 7th grade, 10th grade"
              className="h-12 border-2 border-gray-200 focus:border-pink-500"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium text-gray-700">
              Subjects Your Children Need Help With:
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {subjects.map((subject) => (
                <div
                  key={subject}
                  className="flex items-center space-x-2 p-3 rounded-lg hover:bg-white transition-colors border border-gray-200"
                >
                  <Checkbox
                    id={`child-${subject}`}
                    checked={
                      formData.subjectsNeededHelp?.includes(subject) || false
                    }
                    onCheckedChange={(checked) =>
                      handleCheckboxChange(
                        "subjectsNeededHelp",
                        subject,
                        checked,
                      )
                    }
                    className="border-2"
                  />
                  <Label
                    htmlFor={`child-${subject}`}
                    className="text-sm cursor-pointer flex-1"
                  >
                    {subject}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="childrenSpecialNeeds"
              className="text-sm font-medium text-gray-700"
            >
              Special Needs or Learning Requirements
            </Label>
            <Textarea
              id="childrenSpecialNeeds"
              value={formData.childrenSpecialNeeds || ""}
              onChange={(e) =>
                handleInputChange("childrenSpecialNeeds", e.target.value)
              }
              placeholder="Please describe any special needs, learning disabilities, or specific requirements..."
              className="border-2 border-gray-200 focus:border-pink-500"
            />
          </div>
        </div>
      )}
    </div>
  );
}
