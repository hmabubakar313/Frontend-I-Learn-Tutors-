import {
  AlertTriangle,
  CheckCircle2,
  Cookie,
  CreditCard,
  Download,
  Eye,
  FileText,
  Globe,
  Lock,
  Mail,
  Phone,
  School,
  Shield,
  UserCheck,
  Users,
} from "lucide-react";
import React, { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

const PoliciesPage = () => {
  const [selectedPolicy, setSelectedPolicy] = useState("privacy");

  const policies = [
    {
      id: "privacy",
      title: "Privacy Policy",
      icon: <Shield className="w-5 h-5" />,
      description: "How we protect and use your personal data",
      lastUpdated: "2025-01-15",
    },
    {
      id: "terms",
      title: "Terms of Service",
      icon: <FileText className="w-5 h-5" />,
      description: "Agreement between you and I Learn Tutors",
      lastUpdated: "2025-01-15",
    },
    {
      id: "cookies",
      title: "Cookie Policy",
      icon: <Cookie className="w-5 h-5" />,
      description: "How we use cookies and tracking technologies",
      lastUpdated: "2025-01-15",
    },
    {
      id: "safeguarding",
      title: "Safeguarding Policy",
      icon: <UserCheck className="w-5 h-5" />,
      description: "Protecting children and vulnerable learners",
      lastUpdated: "2025-01-15",
    },
    {
      id: "refund",
      title: "Refund Policy",
      icon: <CreditCard className="w-5 h-5" />,
      description: "Our refund and cancellation policy",
      lastUpdated: "2025-01-15",
    },
    {
      id: "accessibility",
      title: "Accessibility Statement",
      icon: <Eye className="w-5 h-5" />,
      description: "Our commitment to accessibility",
      lastUpdated: "2025-01-15",
    },
  ];

  const policyContent = {
    privacy: {
      title: "Privacy Policy",
      sections: [
        {
          title: "1. Information We Collect",
          content: [
            "Personal Information: Name, email address, phone number, and educational preferences",
            "Payment Information: Billing details for subscriptions and purchases (processed securely via Stripe)",
            "Educational Data: Learning progress, completed worksheets, and tutoring session records",
            "Technical Data: IP address, browser type, device information, and usage patterns",
            "Communication Data: Messages with tutors, support tickets, and feedback",
          ],
        },
        {
          title: "2. How We Use Your Information",
          content: [
            "Provide educational services including worksheets, video calls, and AI tutoring",
            "Process payments and manage subscriptions",
            "Personalise learning experiences and recommendations",
            "Communicate about your account, services, and important updates",
            "Improve our platform and develop new features",
            "Ensure platform safety and prevent fraud",
          ],
        },
        {
          title: "3. Data Sharing and Protection",
          content: [
            "We never sell your personal data to third parties",
            "Data is shared only with trusted service providers (Stripe for payments, AWS for hosting)",
            "All data is encrypted in transit and at rest",
            "Regular security audits and penetration testing",
            "GDPR compliant data processing and storage",
            "Data retention policies: Active accounts indefinitely, inactive accounts 3 years",
          ],
        },
        {
          title: "4. Your Rights",
          content: [
            "Access: Request a copy of your personal data",
            "Rectification: Correct inaccurate or incomplete data",
            "Erasure: Request deletion of your data (right to be forgotten)",
            "Portability: Receive your data in a machine-readable format",
            "Objection: Object to certain types of data processing",
            "Withdrawal: Withdraw consent for data processing at any time",
          ],
        },
        {
          title: "5. Contact Information",
          content: [
            "Data Protection Officer: privacy@ilearnttutors.com",
            "Response time: 72 hours for urgent requests, 30 days for general requests",
            "Postal Address: I Learn Tutors Ltd, London, United Kingdom",
            "Phone: +44 (0) 20 7946 0958",
          ],
        },
      ],
    },
    terms: {
      title: "Terms of Service",
      sections: [
        {
          title: "1. Acceptance of Terms",
          content: [
            "By using I Learn Tutors services, you agree to these terms",
            "These terms apply to all users: students, parents, tutors, and schools",
            "We may update these terms; continued use constitutes acceptance",
            "If you disagree with any terms, please discontinue use immediately",
          ],
        },
        {
          title: "2. Service Description",
          content: [
            "Educational platform providing worksheets, videos, and tutoring services",
            "AI-powered tutoring available 24/7 for registered users",
            "Live video tutoring with qualified educators",
            "Downloadable worksheets and educational resources",
            "Assignment writing services (separate terms apply)",
            "Services available globally with local compliance",
          ],
        },
        {
          title: "3. User Responsibilities",
          content: [
            "Provide accurate registration information",
            "Maintain account security and confidentiality",
            "Use services for educational purposes only",
            "Respect intellectual property rights",
            "Follow community guidelines and code of conduct",
            "Report inappropriate behaviour or content immediately",
          ],
        },
        {
          title: "4. Payment Terms",
          content: [
            "Subscription fees are charged monthly or annually",
            "All payments processed securely through Stripe",
            "Prices may change with 30 days notice",
            "Free trial periods do not auto-renew to paid plans",
            "Assignment writing: Payment required before work begins",
            "Refunds subject to separate refund policy",
          ],
        },
        {
          title: "5. Intellectual Property",
          content: [
            "All worksheets and content are copyrighted by I Learn Tutors",
            "Limited licence granted for personal educational use only",
            "Commercial use or redistribution strictly prohibited",
            "User-generated content remains yours but licensed to us for platform use",
            "Respect third-party intellectual property rights",
            "Report copyright violations to legal@ilearnttutors.com",
          ],
        },
      ],
    },
    cookies: {
      title: "Cookie Policy",
      sections: [
        {
          title: "1. What Are Cookies",
          content: [
            "Small text files stored on your device by websites",
            "Help websites remember your preferences and improve functionality",
            "Essential for many website features to work properly",
            "Can be session-based (temporary) or persistent (long-term)",
          ],
        },
        {
          title: "2. Types of Cookies We Use",
          content: [
            "Essential Cookies: Required for basic website functionality",
            "Performance Cookies: Help us understand how users interact with our site",
            "Functional Cookies: Remember your preferences and settings",
            "Marketing Cookies: Used to deliver relevant advertisements",
          ],
        },
        {
          title: "3. Managing Cookies",
          content: [
            "You can control cookies through your browser settings",
            "Blocking all cookies may affect website functionality",
            "Cookie consent can be updated in your account settings",
            "Third-party cookies subject to their respective privacy policies",
          ],
        },
      ],
    },
    safeguarding: {
      title: "Safeguarding Policy",
      sections: [
        {
          title: "1. Our Commitment",
          content: [
            "Child protection is our highest priority",
            "All tutors undergo enhanced DBS checks",
            "Regular safeguarding training for all staff",
            "Clear reporting procedures for concerns",
            "Compliance with UK safeguarding legislation",
          ],
        },
        {
          title: "2. Safe Learning Environment",
          content: [
            "All video calls are recorded for safety and quality",
            "AI content filtering to prevent inappropriate material",
            "Secure communication channels between tutors and students",
            "Parent/guardian oversight tools and controls",
            "Regular safety audits and assessments",
          ],
        },
        {
          title: "3. Reporting Concerns",
          content: [
            "Immediate reporting: safeguarding@ilearnttutors.com",
            "24/7 emergency hotline: +44 (0) 20 7946 0958",
            "All reports investigated within 24 hours",
            "Cooperation with local authorities when required",
            "Whistleblowing protection for reporters",
          ],
        },
      ],
    },
    refund: {
      title: "Refund Policy",
      sections: [
        {
          title: "1. Subscription Refunds",
          content: [
            "14-day cooling off period for new subscriptions",
            "Pro-rata refunds for annual subscriptions cancelled early",
            "No refunds for monthly subscriptions after 14 days",
            "Free trial users not eligible for refunds",
            "Refunds processed within 5-10 business days",
          ],
        },
        {
          title: "2. Assignment Writing Services",
          content: [
            "NO REFUNDS for completed assignment work",
            "Payment required before work commences",
            "Amendments available for additional fee",
            "Satisfaction guaranteed or revision provided",
            "Plagiarism-free guarantee with Turnitin reports",
          ],
        },
        {
          title: "3. Exceptional Circumstances",
          content: [
            "Medical emergencies may qualify for partial refunds",
            "Technical issues on our end eligible for compensation",
            "Fraudulent charges fully refunded upon investigation",
            "Contact support@ilearnttutors.com for exceptional cases",
          ],
        },
      ],
    },
    accessibility: {
      title: "Accessibility Statement",
      sections: [
        {
          title: "1. Our Commitment to Accessibility",
          content: [
            "Committed to making education accessible to all learners",
            "WCAG 2.1 AA compliance across all platforms",
            "Regular accessibility audits and improvements",
            "Alternative formats available upon request",
            "Assistive technology compatibility testing",
          ],
        },
        {
          title: "2. Accessibility Features",
          content: [
            "Keyboard navigation support throughout the platform",
            "Screen reader compatibility with ARIA labels",
            "High contrast mode and font size adjustment",
            "Audio descriptions for video content",
            "Closed captioning for all educational videos",
            "Mobile-responsive design for all devices",
          ],
        },
        {
          title: "3. Feedback and Support",
          content: [
            "Accessibility feedback: accessibility@ilearnttutors.com",
            "Response time: 48 hours for accessibility concerns",
            "Alternative format requests processed within 5 days",
            "Continuous improvement based on user feedback",
          ],
        },
      ],
    },
  };

  const currentPolicy = policyContent[selectedPolicy];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            📋 Policies & Legal Information
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Transparency and trust are fundamental to our educational platform.
            Review our policies to understand how we protect and serve our
            community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Policy Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Our Policies
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-1">
                  {policies.map((policy) => (
                    <button
                      key={policy.id}
                      onClick={() => setSelectedPolicy(policy.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center space-x-3 ${
                        selectedPolicy === policy.id
                          ? "bg-blue-50 text-blue-700 border-l-4 border-blue-500"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                    >
                      <div
                        className={
                          selectedPolicy === policy.id
                            ? "text-blue-500"
                            : "text-gray-400"
                        }
                      >
                        {policy.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{policy.title}</div>
                        <div className="text-xs text-gray-500">
                          Updated: {policy.lastUpdated}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Policy Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl">
                    {currentPolicy.title}
                  </CardTitle>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
                <CardDescription>
                  Last updated:{" "}
                  {policies.find((p) => p.id === selectedPolicy)?.lastUpdated}
                </CardDescription>
              </CardHeader>
              <CardContent className="prose max-w-none">
                <div className="space-y-8">
                  {currentPolicy.sections.map((section, index) => (
                    <div key={index}>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">
                        {section.title}
                      </h3>
                      <div className="bg-gray-50 rounded-lg p-6">
                        <ul className="space-y-3">
                          {section.content.map((item, itemIndex) => (
                            <li
                              key={itemIndex}
                              className="flex items-start space-x-3"
                            >
                              <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Contact Information */}
                <div className="mt-12 bg-blue-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
                    <Mail className="w-5 h-5 mr-2" />
                    Need Help or Have Questions?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-blue-600" />
                      <span>legal@ilearnttutors.com</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-blue-600" />
                      <span>+44 (0) 20 7946 0958</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Globe className="w-4 h-4 text-blue-600" />
                      <span>London, United Kingdom</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Data Protection</h3>
              <p className="text-sm text-gray-600 mb-4">
                GDPR compliant with enterprise-grade security
              </p>
              <Badge className="bg-green-500 text-white">Verified Secure</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <UserCheck className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Safeguarding</h3>
              <p className="text-sm text-gray-600 mb-4">
                All tutors DBS checked and safety trained
              </p>
              <Badge className="bg-blue-500 text-white">Child Safe</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <CreditCard className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Fair Pricing</h3>
              <p className="text-sm text-gray-600 mb-4">
                Transparent pricing with clear refund policies
              </p>
              <Badge className="bg-purple-500 text-white">Transparent</Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PoliciesPage;
