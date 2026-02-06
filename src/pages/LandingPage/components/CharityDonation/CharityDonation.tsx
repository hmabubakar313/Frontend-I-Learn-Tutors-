import { Dialog, DialogContent } from "@mui/material";
import { ArrowRight, Globe, Heart, TrendingUp, Users } from "lucide-react";
import { useState } from "react";
import SubscriptionPayment from "@/components/SubscriptionPayment";
import { Button } from "@/components/ui/button";
import CharityDonationForm from "./CharityDonationForm";

const CharityDonation = () => {
  const [showDonationModal, setShowDonationModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  return (
    <>
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl mb-6 shadow-lg">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
              Help Vulnerable Students Access Quality Education
            </h2>
            <div className="max-w-3xl mx-auto space-y-4">
              <p className="text-xl font-semibold text-gray-800">
                Collectively helping vulnerable students all around the world.
              </p>
              <p className="text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                "Be the Future of Your Future."
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Support students who can't afford tutoring. Currently assisting
                education in Morocco (Fez), with plans to expand to Gaza,
                Africa, and other regions. Your donation helps our Live Tutors
                change lives and develop the next generation of Leaders and
                Entrepreneurs.
              </p>
            </div>
          </div>

          {/* Global Mission Highlights */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src="https://primary.jwwb.nl/public/u/m/m/temp-zkjxmneyrcvqehjvmbsi/20250418_113242-high.jpg?enable-io=true&enable=upscale&crop=1600%2C1921%2Cx160%2Cy0%2Csafe&width=1070&height=1284"
                  alt="Aid work in Morocco"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">🇲🇦</span>
                <h3 className="text-xl font-bold text-blue-600">
                  Morocco (Fez)
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Currently providing educational support and tutoring - Real
                photos from our April 2025 village school visits
              </p>
            </div>

            <div className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src="https://primary.jwwb.nl/unsplash/K0E6E0a0R3A.jpg?enable-io=true&enable=upscale&crop=1067%2C1280%2Cx427%2Cy0%2Csafe&width=800&height=960"
                  alt="Community outreach"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">🌍</span>
                <h3 className="text-xl font-bold text-green-600">
                  Gaza & Africa
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Expanding to support education in challenging regions
              </p>
            </div>

            <div className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src="https://primary.jwwb.nl/unsplash/F-SN9vieh_Y.jpg?enable-io=true&enable=upscale&crop=1920%2C2304%2Cx0%2Cy286%2Csafe&width=800&height=960"
                  alt="Future Leaders"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">🚀</span>
                <h3 className="text-xl font-bold text-purple-600">
                  Future Leaders
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Building tomorrow's entrepreneurs and changemakers
              </p>
            </div>
          </div>

          {/* Additional Impact Images */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src="https://primary.jwwb.nl/public/u/m/m/temp-zkjxmneyrcvqehjvmbsi/20250418_115715-high.jpg?enable-io=true&fit=bounds&width=1070&height=535"
                  alt="Students in learning"
                  className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <Heart className="w-6 h-6 text-red-500" />
                <h4 className="text-xl font-bold text-gray-900">
                  Real Impact - Your Donations at Work
                </h4>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Actual photos from our educational programs showing students
                engaged in transformative learning experiences
              </p>
            </div>

            <div className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src="https://primary.jwwb.nl/public/u/m/m/temp-zkjxmneyrcvqehjvmbsi/20250418_115618-high.jpg?enable-io=true&fit=bounds&width=1070&height=535"
                  alt="Building leaders"
                  className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <TrendingUp className="w-6 h-6 text-blue-500" />
                <h4 className="text-xl font-bold text-gray-900">
                  Building Future Leaders
                </h4>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Empowering students worldwide to become tomorrow's entrepreneurs
                and changemakers through quality education
              </p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-4 sm:p-8 md:p-12 shadow-2xl">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8">
                <Button
                  onClick={() => setShowDonationModal(true)}
                  size="lg"
                  className="group bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-bold text-sm sm:text-base md:text-lg py-4 sm:py-6 md:py-8 shadow-xl hover:shadow-2xl transition-all duration-300 w-full"
                >
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6 mr-2 flex-shrink-0" />
                  <span className="text-center flex-1">
                    Donate Now - Support a Student
                  </span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                </Button>

                <Button
                  onClick={() => setShowSubscriptionModal(true)}
                  size="lg"
                  className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold text-sm sm:text-base md:text-lg py-4 sm:py-6 md:py-8 shadow-xl hover:shadow-2xl transition-all duration-300 w-full"
                >
                  <Globe className="w-5 h-5 sm:w-6 sm:h-6 mr-2 flex-shrink-0" />
                  <span className="text-center flex-1">
                    Subscribe Now - Premium Access
                  </span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                </Button>
              </div>

              <div className="text-center space-y-3 border-t border-gray-700 pt-6">
                <p className="text-white text-lg font-semibold">
                  <span className="text-red-400">150+</span> students currently
                  supported •<span className="text-green-400"> 100%</span> goes
                  to education
                </p>
                <p className="text-gray-300 flex items-center justify-center gap-2">
                  <Globe className="w-5 h-5" />
                  Currently active in Morocco (Fez) • Expanding to Gaza & Africa
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Charity Donation Modal */}
      <Dialog
        open={showDonationModal}
        onClose={() => setShowDonationModal(false)}
      >
        <DialogContent className="max-w-full max-h-[90vh] overflow-y-auto p-0">
          <CharityDonationForm
            isOpen={showDonationModal}
            onClose={() => setShowDonationModal(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Subscription Payment Modal */}
      <Dialog
        open={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
      >
        <DialogContent className="max-w-full max-h-[90vh] overflow-y-auto">
          <SubscriptionPayment
            isOpen={showSubscriptionModal}
            onClose={() => setShowSubscriptionModal(false)}
            userId="guest-user"
          />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CharityDonation;
