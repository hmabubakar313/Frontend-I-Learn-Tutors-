import { Link } from "react-router-dom";

const CookiePolicy = () => {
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
              Cookie Policy
            </h1>
            <p className="text-gray-600">Last updated: January 2025</p>
          </div>

          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              What Are Cookies?
            </h2>
            <p className="mb-4">
              Cookies are small text files stored on your device when you visit
              our website. They help us provide you with a better experience by
              remembering your preferences and improving our services.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Types of Cookies We Use
            </h2>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Essential Cookies
            </h3>
            <p className="mb-4">
              These cookies are necessary for the website to function properly.
              They enable core functionality such as security, network
              management, and accessibility. You cannot opt out of these
              cookies.
            </p>
            <ul className="list-disc list-inside mb-4 ml-4">
              <li>Authentication and login status</li>
              <li>Security and fraud prevention</li>
              <li>Website functionality and navigation</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Analytics Cookies
            </h3>
            <p className="mb-4">
              These cookies help us understand how visitors interact with our
              website by collecting and reporting information anonymously.
            </p>
            <ul className="list-disc list-inside mb-4 ml-4">
              <li>Page views and user journeys</li>
              <li>Time spent on pages</li>
              <li>Device and browser information</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Functional Cookies
            </h3>
            <p className="mb-4">
              These cookies enable enhanced functionality and personalization,
              such as remembering your preferences and settings.
            </p>
            <ul className="list-disc list-inside mb-4 ml-4">
              <li>Language preferences</li>
              <li>User interface customisations</li>
              <li>Educational progress tracking</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Third-Party Cookies
            </h2>
            <p className="mb-4">
              We use trusted third-party services that may set their own
              cookies:
            </p>
            <ul className="list-disc list-inside mb-4 ml-4">
              <li>
                <strong>Stripe:</strong> For secure payment processing
              </li>
              <li>
                <strong>OpenAI:</strong> For AI tutoring services
              </li>
              <li>
                <strong>Agora:</strong> For video calling functionality
              </li>
              <li>
                <strong>Google Analytics:</strong> For website analytics (if
                enabled)
              </li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Managing Your Cookie Preferences
            </h2>
            <p className="mb-4">
              You can control and manage cookies in several ways:
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Browser Settings
            </h3>
            <p className="mb-4">
              Most web browsers allow you to control cookies through their
              settings. You can:
            </p>
            <ul className="list-disc list-inside mb-4 ml-4">
              <li>Block all cookies</li>
              <li>Block third-party cookies</li>
              <li>Delete cookies when you close your browser</li>
              <li>Get notified when a cookie is set</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Our Cookie Preferences
            </h3>
            <p className="mb-4">
              You can manage your cookie preferences for optional cookies
              through our cookie banner that appears when you first visit our
              site, or by contacting us directly.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Impact of Disabling Cookies
            </h2>
            <p className="mb-4">
              Disabling certain cookies may impact your experience on our
              website:
            </p>
            <ul className="list-disc list-inside mb-4 ml-4">
              <li>You may need to re-enter information repeatedly</li>
              <li>Some features may not work properly</li>
              <li>Personalised content may not be available</li>
              <li>We cannot remember your preferences</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Updates to This Policy
            </h2>
            <p className="mb-4">
              We may update this Cookie Policy from time to time to reflect
              changes in our practices or applicable laws. We will notify you of
              significant changes.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Contact Us
            </h2>
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <p>
                If you have questions about our use of cookies, please contact
                us:
              </p>
              <p>
                <strong>Email:</strong> privacy@ilearnttutors.com
              </p>
              <p>
                <strong>Support:</strong> support@ilearnttutors.com
              </p>
              <p>
                <strong>Address:</strong> I Learn Tutors, Education House,
                London, UK
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;
