import { Upload } from "lucide-react";
import { useState } from "react";
import {
  gdprPolicy,
  hardshipFunds,
  platformInfo,
  refundPolicy,
  safeguardingPolicy,
  supportInfo,
  termsConditions,
} from "../contents";

const MainFooter = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: "", content: "" });
  const openModal = (title: string, content: string) => {
    setModalContent({ title, content });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalContent({ title: "", content: "" });
  };
  return (
    <>
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src="/ilearn-tutors-logo.png"
                  alt="I Learn Tutors - Professional Education Logo"
                  className="w-12 h-12 object-contain bg-white rounded-md p-1"
                  style={{
                    display: "block",
                    filter: "drop-shadow(0 2px 4px rgba(255,255,255,0.1))",
                  }}
                />
                <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                  I Learn Tutors
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering UK and international students with expert tutoring
                and AI-powered learning support across all Key Stages.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        platformInfo["Find Tutors"].title,
                        platformInfo["Find Tutors"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Find Tutors
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        platformInfo["AI Assistant"].title,
                        platformInfo["AI Assistant"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    AI Assistant
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        platformInfo["Study Materials"].title,
                        platformInfo["Study Materials"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Study Materials
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        platformInfo["Practice Tests"].title,
                        platformInfo["Practice Tests"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Practice Tests
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Help Center"].title,
                        supportInfo["Help Center"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Help Center
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Contact Us"].title,
                        supportInfo["Contact Us"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Safety"].title,
                        supportInfo["Safety"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Safety
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Community"].title,
                        supportInfo["Community"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Community
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal & Policies</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() =>
                      openModal("🛡️ Safeguarding Policy", safeguardingPolicy)
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Safeguarding Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal("🔒 GDPR Privacy Policy", gdprPolicy)
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    GDPR Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => openModal("❌ Refund Policy", refundPolicy)}
                    className="hover:text-white transition-colours text-left"
                  >
                    Refund Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal("📜 Terms & Conditions", termsConditions)
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Terms & Conditions
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal("🤝 Hardship Funds", hardshipFunds)
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Hardship Funds
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["About Us"].title,
                        supportInfo["About Us"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Work with us"].title,
                        supportInfo["Work with us"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left flex items-center"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Work with us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Quality Standards"].title,
                        supportInfo["Quality Standards"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Quality Standards
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Partnerships"].title,
                        supportInfo["Partnerships"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Partnerships
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8">
            {/* Copyright */}
            <div className="text-center text-sm text-gray-400 border-t border-gray-800 pt-6">
              <p>
                &copy; 2025 I Learn Tutors. All rights reserved. | Registered in
                England & Wales
              </p>
              <p className="mt-1">
                I Learn Tutors®Besiny’s World of Adventures® Full ownership and
                rights notice: All content, characters, names, logos, videos,
                animations, songs, learning materials, and digital assets are
                the exclusive property of I Learn Tutors® and Besiny’s World of
                Adventures® all associated characters are created and owned by
                the founder.Unauthorised use, reproduction, distribution, or
                imitation is strictly prohibited. © I Learn Tutors® | © Besiny’s
                World of Adventures®All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal for Footer Links */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[95vh] overflow-y-auto shadow-2xl border-2 border-gray-200">
            <div className="p-4 sm:p-6 lg:p-8 bg-white">
              <div className="flex justify-between items-start mb-6 sticky top-0 bg-white pb-4 border-b">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 pr-4 leading-tight">
                  {modalContent.title}
                </h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 text-2xl sm:text-3xl font-bold p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                >
                  ×
                </button>
              </div>
              <div
                className="prose prose-sm sm:prose-base lg:prose-lg max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: modalContent.content }}
              />
              <div className="mt-8 flex justify-end sticky bottom-0 bg-white pt-4 border-t">
                <button
                  onClick={closeModal}
                  className="bg-blue-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-base sm:text-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MainFooter;
