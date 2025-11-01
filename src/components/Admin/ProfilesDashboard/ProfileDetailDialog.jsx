import { Dialog, Transition } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { Fragment } from "react";

export default function ProfileDetailDialog({ profile, onClose }) {
  if (!profile) return null;

  const {
    personalInfo = {},
    userClassification = {},
    learningPreferences = {},
    accessibility = {},
    platformExperience = {},
    preferences = {},
    tutorInfo = {},
    parentInfo = {},
    metadata = {},
    userType = "",
    referrer = "",
    references = [],
  } = profile;

  const InfoRow = ({ label, value }) => (
    <div className="flex justify-between py-2 border-b border-gray-200">
      <span className="font-medium text-gray-600">{label}</span>
      <span className="text-gray-800 text-right">{value || "-"}</span>
    </div>
  );

  const ListRow = ({ label, values }) => (
    <div className="py-2 border-b border-gray-200">
      <span className="font-medium text-gray-600 block">{label}</span>
      <span className="text-gray-800">
        {values && values.length > 0 ? values.join(", ") : "-"}
      </span>
    </div>
  );

  return (
    <Transition appear show={!!profile} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-3xl transform overflow-hidden rounded-lg bg-white p-6 text-left align-middle shadow-xl transition-all max-h-[80vh] overflow-y-auto pb-8">
                <div className="flex justify-between items-center mb-4">
                  <Dialog.Title as="h3" className="text-2xl font-bold">
                    {personalInfo.firstName} {personalInfo.lastName}
                  </Dialog.Title>
                  <button onClick={onClose}>
                    <XMarkIcon className="h-6 w-6 text-gray-600 hover:text-black" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InfoRow label="Email" value={personalInfo.email} />
                    <InfoRow label="Phone" value={personalInfo.phone} />
                    <InfoRow label="Country" value={personalInfo.country} />
                    <InfoRow label="City" value={personalInfo.city} />
                    <InfoRow
                      label="Date of Birth"
                      value={new Date(
                        personalInfo.dateOfBirth,
                      ).toLocaleDateString()}
                    />
                    <InfoRow label="User Type" value={userType} />
                    <InfoRow
                      label="Grade Level"
                      value={userClassification.gradeLevel}
                    />
                    <InfoRow
                      label="Experience Level"
                      value={userClassification.experienceLevel}
                    />
                  </div>

                  <ListRow
                    label="Subjects of Interest"
                    values={learningPreferences.subjectsOfInterest}
                  />
                  <ListRow
                    label="Learning Style"
                    values={learningPreferences.learningStyle}
                  />
                  <ListRow
                    label="Preferred Session Type"
                    values={learningPreferences.preferredSessionType}
                  />
                  <ListRow
                    label="Communication Preference"
                    values={learningPreferences.communicationPreference}
                  />
                  <ListRow
                    label="Learning Goals"
                    values={learningPreferences.learningGoals}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InfoRow
                      label="Has Disability"
                      value={accessibility.hasDisability ? "Yes" : "No"}
                    />
                    <ListRow
                      label="Disability Type"
                      values={accessibility.disabilityType}
                    />
                    <InfoRow
                      label="Accommodations Needed"
                      value={accessibility.accommodationsNeeded}
                    />
                    <InfoRow
                      label="Special Needs (Children)"
                      value={accessibility.childrenSpecialNeeds}
                    />
                  </div>

                  <ListRow
                    label="Used Other Platforms"
                    values={
                      platformExperience.usedOtherPlatforms ? ["Yes"] : ["No"]
                    }
                  />
                  <ListRow
                    label="Platforms Used"
                    values={platformExperience.platformsUsed}
                  />
                  <InfoRow
                    label="Platform Experience"
                    value={platformExperience.platformExperience}
                  />
                  <ListRow
                    label="Expectations"
                    values={platformExperience.expectations}
                  />

                  <ListRow
                    label="Features Wanted"
                    values={preferences.featuresWanted}
                  />
                  <ListRow
                    label="Interested Perks"
                    values={preferences.interestedPerks}
                  />
                  <InfoRow
                    label="Referral Source"
                    value={preferences.referralSource}
                  />
                  <InfoRow
                    label="Recommendations"
                    value={preferences.recommendations}
                  />
                  <InfoRow
                    label="Additional Comments"
                    value={preferences.additionalComments}
                  />

                  {userType === "tutor" && (
                    <>
                      <ListRow
                        label="Teaching Subjects"
                        values={tutorInfo.teachingSubjects}
                      />
                      <InfoRow
                        label="Qualifications"
                        value={tutorInfo.qualifications}
                      />
                      <InfoRow
                        label="Available Hours"
                        value={tutorInfo.availableHours}
                      />
                      <InfoRow
                        label="Hourly Rate"
                        value={tutorInfo.hourlyRate}
                      />
                      <ListRow
                        label="Specializations"
                        values={tutorInfo.specializations}
                      />
                    </>
                  )}

                  {userType === "parent" && (
                    <>
                      <InfoRow
                        label="Number of Children"
                        value={parentInfo.numberOfChildren}
                      />
                      <InfoRow
                        label="Children Ages"
                        value={parentInfo.childrenAges}
                      />
                      <InfoRow
                        label="Children Grades"
                        value={parentInfo.childrenGrades}
                      />
                      <ListRow
                        label="Subjects Needed Help"
                        values={parentInfo.subjectsNeededHelp}
                      />
                    </>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InfoRow
                      label="Form Version"
                      value={metadata.formVersion}
                    />
                    <InfoRow
                      label="Submission Date"
                      value={new Date(profile.submissionDate).toLocaleString()}
                    />
                    <InfoRow label="User Agent" value={metadata.userAgent} />
                    <InfoRow
                      label="Screen Resolution"
                      value={metadata.screenResolution}
                    />
                    <InfoRow label="Timezone" value={metadata.timezone} />
                  </div>

                  {/* Referrer and References */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="font-medium text-gray-600">
                        Referrer
                      </span>
                      <span className="text-gray-800 text-right">
                        {referrer || "-"}
                      </span>
                    </div>
                    <div className="py-2 border-b border-gray-200">
                      <span className="font-medium text-gray-600 block">
                        References
                      </span>
                      <span className="text-gray-800">
                        {Array.isArray(references) && references.length > 0
                          ? references.join(", ")
                          : "-"}
                      </span>
                    </div>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
