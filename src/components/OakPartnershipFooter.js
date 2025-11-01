import React from "react";

const OakPartnershipFooter = ({ className = "" }) => {
  return (
    <footer
      className={`bg-gradient-to-r from-green-800 to-blue-900 text-white py-8 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Partnership Banner */}
        <div className="text-center mb-6 border-b border-green-600 pb-4">
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="text-2xl">🌳</div>
            <div className="text-lg font-semibold">Educational Partnership</div>
            <div className="text-2xl">📚</div>
          </div>
          <p className="text-sm text-green-200">
            Oak National Academy in partnership with I Learn Tutors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* I Learn Tutors Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-yellow-300">
              🌟 I Learn Tutors
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/about"
                  className="hover:text-yellow-300 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/tutors"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Our Tutors
                </a>
              </li>
              <li>
                <a
                  href="/pricing"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Pricing Plans
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Oak Academy Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-green-300">
              🌳 Oak Academy
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/oak-academy/lessons"
                  className="hover:text-green-300 transition-colors"
                >
                  Academy Lessons
                </a>
              </li>
              <li>
                <a
                  href="/oak-academy/worksheets"
                  className="hover:text-green-300 transition-colors"
                >
                  Academy Worksheets
                </a>
              </li>
              <li>
                <a
                  href="/curriculum"
                  className="hover:text-green-300 transition-colors"
                >
                  UK Curriculum
                </a>
              </li>
              <li>
                <a
                  href="/resources"
                  className="hover:text-green-300 transition-colors"
                >
                  Free Resources
                </a>
              </li>
            </ul>
          </div>

          {/* Support Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-blue-300">💬 Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/help"
                  className="hover:text-blue-300 transition-colors"
                >
                  Help Centre
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  className="hover:text-blue-300 transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/tech-support"
                  className="hover:text-blue-300 transition-colors"
                >
                  Technical Support
                </a>
              </li>
              <li>
                <a
                  href="/feedback"
                  className="hover:text-blue-300 transition-colors"
                >
                  Feedback
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-purple-300">⚖️ Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/privacy"
                  className="hover:text-purple-300 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="hover:text-purple-300 transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/gdpr"
                  className="hover:text-purple-300 transition-colors"
                >
                  GDPR Compliance
                </a>
              </li>
              <li>
                <a
                  href="/cookies"
                  className="hover:text-purple-300 transition-colors"
                >
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Partnership Details */}
        <div className="mt-8 pt-6 border-t border-green-600">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <span className="text-2xl">🌳</span>
                <span className="font-bold text-green-300">
                  Oak National Academy
                </span>
                <span className="text-white">×</span>
                <span className="font-bold text-yellow-300">
                  I Learn Tutors
                </span>
              </div>
              <p className="text-xs text-gray-300">
                Providing world-class education through innovative partnerships
              </p>
            </div>

            <div className="text-center md:text-right">
              <p className="text-xs text-gray-300 mb-1">
                © 2025 Oak National Academy in partnership with I Learn Tutors
              </p>
              <p className="text-xs text-gray-400">
                Educational Excellence Through Collaboration
              </p>
            </div>
          </div>
        </div>

        {/* Partnership Benefits */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-6 text-xs text-gray-300">
            <span className="flex items-center gap-1">
              <span className="text-green-400">✓</span>
              UK Curriculum Aligned
            </span>
            <span className="flex items-center gap-1">
              <span className="text-blue-400">✓</span>
              Quality Assured Content
            </span>
            <span className="flex items-center gap-1">
              <span className="text-yellow-400">✓</span>
              Expert Tutoring
            </span>
            <span className="flex items-center gap-1">
              <span className="text-purple-400">✓</span>
              Innovative Technology
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default OakPartnershipFooter;
