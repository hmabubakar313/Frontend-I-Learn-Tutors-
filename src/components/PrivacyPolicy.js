import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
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
              Privacy Policy
            </h1>
            <p className="text-gray-600">Last updated: January 2025</p>
          </div>

          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Information We Collect
            </h2>
            <p className="mb-4">
              We collect personal information when you register, including your
              name, email, and educational preferences. For tutors, we also
              collect qualifications and experience. We use Stripe for secure
              payment processing and do not store credit card details.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. How We Use Your Information
            </h2>
            <p className="mb-4">
              Your information is used to provide educational services, generate
              personalized worksheets, process payments, connect you with
              tutors, and improve our AI tutoring system. We also use it to send
              important account updates.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. Information Sharing
            </h2>
            <p className="mb-4">
              We partner with Oak National Academy to improve educational
              outcomes using anonymized data. We share necessary information
              with tutors for sessions and with parents for students under 18.
              We use trusted third-party services like Stripe, OpenAI, and
              Agora. We never sell your personal information.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Data Security
            </h2>
            <p className="mb-4">
              We implement industry-standard security including SSL encryption,
              secure database storage, regular security audits, and compliance
              with GDPR and UK data protection laws.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Your Rights
            </h2>
            <p className="mb-4">
              Under GDPR, you can access, correct, delete, export, restrict
              processing, or object to marketing use of your data. Contact
              privacy@ilearnttutors.com to exercise these rights.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Children's Privacy
            </h2>
            <p className="mb-4">
              For users under 16, we require parental consent and limit data
              collection to educational necessities. We never use children's
              data for marketing.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              7. Contact Us
            </h2>
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <p>
                <strong>Email:</strong> privacy@ilearnttutors.com
              </p>
              <p>
                <strong>Support:</strong> support@ilearn-tutor.com
              </p>
              <p>
                <strong>Address:</strong> I Learn Tutors, Education House,
                London, UK
              </p>
            </div>

            <p className="text-sm text-gray-600">
              This policy may be updated from time to time. We will notify you
              of significant changes via email.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
