import React from "react";
import { Link } from "react-router-dom";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <Link
              to="/"
              className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
            >
              ← Back to Home
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Terms of Service
            </h1>
            <p className="text-gray-600">Last updated: January 2025</p>
          </div>

          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="mb-4">
              By accessing and using I Learn Tutors, you accept and agree to be
              bound by these Terms of Service. If you do not agree to these
              terms, please do not use our services.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Service Description
            </h2>
            <p className="mb-4">
              I Learn Tutors provides online educational services including AI
              tutoring, live video tutoring sessions, downloadable worksheets,
              and educational content in partnership with Oak National Academy.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. User Accounts
            </h2>
            <p className="mb-4">
              You must provide accurate information when creating an account.
              You are responsible for maintaining the security of your account
              and all activities under your account. Students under 16 require
              parental consent.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Payment Terms
            </h2>
            <p className="mb-4">
              We offer both free and paid services. Payments are processed
              securely through Stripe. Subscription fees are charged monthly or
              annually as selected. Refunds are subject to our refund policy.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. User Conduct
            </h2>
            <p className="mb-4">
              Users must conduct themselves respectfully and appropriately.
              Prohibited activities include harassment, sharing inappropriate
              content, attempting to hack or disrupt our services, and violating
              any applicable laws.
            </p>

            <h2 className="text-2xl font-semibold text-red-900 mb-4">
              🚨 5.1 TUTOR CONTACT SHARING - STRICT PROHIBITION
            </h2>
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 mb-6">
              <div className="bg-red-100 p-4 rounded-lg mb-4">
                <h4 className="font-bold text-red-900 mb-2">
                  ⛔ ABSOLUTE PROHIBITION
                </h4>
                <p className="text-red-800 font-semibold">
                  Tutors are STRICTLY FORBIDDEN from sharing ANY contact
                  information with students, including:
                </p>
              </div>
              <ul className="space-y-2 text-red-800 font-medium text-sm">
                <li>
                  • <strong>NO PHONE NUMBERS</strong> to be shared with students
                  outside this app
                </li>
                <li>
                  • <strong>NO EMAIL ADDRESSES</strong> to be shared with
                  students outside this app
                </li>
                <li>
                  • <strong>NO SOCIAL MEDIA</strong> contacts to be shared with
                  students
                </li>
                <li>
                  • <strong>NO PERSONAL CONTACT</strong> details of any form
                </li>
                <li>
                  • <strong>NO EXTERNAL PLATFORMS</strong> (WhatsApp, Discord,
                  Telegram, etc.)
                </li>
              </ul>
              <div className="mt-4 p-4 bg-red-600 text-white rounded text-center">
                <p className="font-bold text-lg">⚠️ IMMEDIATE CONSEQUENCES ⚠️</p>
                <p className="text-sm mt-2">
                  Sharing ANY contact information will result in:
                </p>
                <p className="font-bold text-xl">
                  PERMANENT ACCOUNT SUSPENSION
                </p>
                <p className="text-sm mt-2">
                  • IMMEDIATE termination of all sessions
                </p>
                <p className="text-sm">• NO REFUND of any fees paid</p>
                <p className="text-sm">• PERMANENT BAN from platform</p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5.2 Refund Policy - Tutor Performance
            </h2>
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6 mb-6">
              <h4 className="font-bold text-yellow-900 mb-3">
                💰 Student Refund Conditions
              </h4>
              <p className="text-yellow-800 mb-3">
                Students are eligible for refunds ONLY in the following
                circumstances:
              </p>
              <ul className="space-y-2 text-yellow-800">
                <li>
                  • <strong>Tutor No-Show:</strong> Tutor fails to join
                  scheduled session
                </li>
                <li>
                  • <strong>Tutor Late (15+ minutes):</strong> Tutor joins
                  session more than 15 minutes late
                </li>
                <li>
                  • <strong>Technical Failure:</strong> Platform technical
                  issues prevent session completion
                </li>
              </ul>
              <div className="mt-4 p-4 bg-orange-100 border border-orange-400 rounded">
                <h4 className="font-bold text-orange-900 mb-2">
                  🏦 Platform Commission Policy
                </h4>
                <p className="text-orange-800 font-semibold">
                  <strong>IMPORTANT:</strong> Even when students receive refunds
                  due to tutor issues, I Learn Tutors retains 20% commission for
                  platform maintenance and payment processing.
                </p>
                <p className="text-orange-700 text-sm mt-2">
                  This policy ensures platform sustainability while protecting
                  student interests.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Intellectual Property
            </h2>
            <p className="mb-4">
              All content, including worksheets, educational materials, and
              AI-generated content, remains the property of I Learn Tutors or
              our partners including Oak National Academy. Users may use
              materials for personal educational purposes only.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              7. Tutoring Services
            </h2>
            <p className="mb-4">
              Our tutors are qualified professionals, but we cannot guarantee
              specific educational outcomes. Tutoring sessions are subject to
              availability and proper conduct by all parties.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              8. Limitation of Liability
            </h2>
            <p className="mb-4">
              I Learn Tutors provides services "as is" and cannot be held liable
              for any indirect damages. Our total liability is limited to the
              amount you have paid for our services.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              9. Termination
            </h2>
            <p className="mb-4">
              Either party may terminate service at any time. We reserve the
              right to suspend or terminate accounts for violation of these
              terms or inappropriate conduct.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              10. Contact Information
            </h2>
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <p>
                <strong>Email:</strong> legal@ilearnttutors.com
              </p>
              <p>
                <strong>Support:</strong> support@ilearnttutors.com
              </p>
              <p>
                <strong>Address:</strong> I Learn Tutors, Education House,
                London, UK
              </p>
            </div>

            <p className="text-sm text-gray-600">
              These terms may be updated from time to time. Continued use of our
              services constitutes acceptance of any changes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
