import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Clock,
  FileText,
  Globe,
  MessageCircle,
  Shield,
  Star,
  TrendingUp,
  Upload,
  Users,
  Video,
  Volume2,
  Zap,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { useRedirectBasedOnRole } from "../hooks/useRedirectBasedOnRole";
import { BACKEND_URL } from "../services/api";
import CharityDonation from "./CharityDonation";
import FloatingSocialButton from "./FloatingSocialButton";
import MainFooter from "../pages/LandingPage/components/MainFooter";
import SubscriptionPayment from "./SubscriptionPayment";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { useUser } from "@clerk/clerk-react";
import Header from "./Navigation/Navbar";

export default function LandingPage() {
  const { isLoading } = useRedirectBasedOnRole();

  if (isLoading) return <div>Loading...</div>;

  return <LandingPageUI />;
}

const LandingPageUI = () => {
  const navigate = useNavigate();

  // const { isLoaded } = useUser();

  const { t } = useLanguage();
  const [animatedStats, setAnimatedStats] = useState({
    students: 0,
    tutors: 0,
    sessions: 0,
  });
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: "", content: "" });
  const [showDonationModal, setShowDonationModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  const handleDonationClick = async (amount) => {
    if (amount === "custom") {
      // Open modal for custom amount
      setShowDonationModal(true);
    } else {
      // Process fixed amount donation directly
      try {
        const response = await fetch(
          `${BACKEND_URL}/donations/create-payment`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              amount: amount,
              currency: "gbp",
              donation_type: "one-time",
              donor_message: `Quick donation of £${amount}`,
            }),
          }
        );

        if (response.ok) {
          const result = await response.json();
          if (result.success && result.checkout_url) {
            window.location.href = result.checkout_url;
          } else {
            throw new Error("Invalid payment response");
          }
        } else {
          const errorData = await response.json();
          throw new Error(errorData.detail || "Payment creation failed");
        }
      } catch (error) {
        console.error("Donation error:", error);
        alert("Unable to process donation. Please try again.");
      }
    }
  };

  useEffect(() => {
    // Animate stats numbers
    const targets = { students: 10000, tutors: 500, sessions: 25000 };
    const duration = 2000;
    const steps = 60;
    const increment = {
      students: targets.students / steps,
      tutors: targets.tutors / steps,
      sessions: targets.sessions / steps,
    };

    let currentStep = 0;
    const timer = setInterval(() => {
      if (currentStep < steps) {
        setAnimatedStats({
          students: Math.floor(increment.students * currentStep),
          tutors: Math.floor(increment.tutors * currentStep),
          sessions: Math.floor(increment.sessions * currentStep),
        });
        currentStep++;
      } else {
        setAnimatedStats(targets);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const openModal = (title, content) => {
    setModalContent({ title, content });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalContent({ title: "", content: "" });
  };

  // Comprehensive Policy Content
  const safeguardingPolicy = `
    <div class="space-y-6 text-sm">
      <div class="bg-blue-50 p-4 rounded-lg">
        <h4 class="font-semibold text-blue-800 mb-2">🛡️ Our Commitment to Child Safety</h4>
        <p class="text-blue-700">I Learn Tutors is committed to safeguarding and promoting the welfare of all children and young people. We recognise that all children, regardless of age, disability, gender, racial heritage, religious belief, sexual orientation or identity, have the right to protection from abuse.</p>
      </div>
      
      <div class="grid md:grid-cols-2 gap-6">
        <div>
          <h5 class="font-semibold text-gray-800 mb-3">🔍 Safeguarding Measures:</h5>
          <ul class="space-y-2">
            <li>• Enhanced DBS checks for all tutors and staff</li>
            <li>• Mandatory safeguarding training for all personnel</li>
            <li>• Regular monitoring of all tutoring sessions</li>
            <li>• Secure recording of all video interactions</li>
            <li>• Clear reporting procedures for concerns</li>
            <li>• Regular review of safeguarding policies</li>
          </ul>
        </div>
        <div>
          <h5 class="font-semibold text-gray-800 mb-3">👥 Child Protection:</h5>
          <ul class="space-y-2">
            <li>• Parent/guardian oversight encouraged</li>
            <li>• Age-appropriate content and communication</li>
            <li>• Professional boundaries maintained at all times</li>
            <li>• Zero tolerance for inappropriate behaviour</li>
            <li>• Regular welfare checks during sessions</li>
            <li>• 24/7 incident reporting system</li>
          </ul>
        </div>
      </div>
      
      <div class="bg-red-50 border border-red-200 p-4 rounded-lg">
        <h5 class="font-semibold text-red-800 mb-2">🚨 Reporting Concerns</h5>
        <p class="text-red-700 mb-2">If you have any safeguarding concerns, please contact us immediately:</p>
        <ul class="text-red-700">
          <li><strong>Emergency:</strong> Call 999</li>
          <li><strong>Safeguarding Team:</strong> <a href="mailto:safeguarding@ilearn-tutor.com" className="text-blue-600 hover:underline">safeguarding@ilearn-tutor.com</a></li>
          <li><strong>24/7 Hotline:</strong> Available through platform messaging</li>
          <li><strong>NSPCC Helpline:</strong> 0808 800 5000</li>
        </ul>
      </div>
      
      <div class="text-xs text-gray-500">
        <p><strong>Document Reference:</strong> MMSG-001 | <strong>Last Updated:</strong> January 2025 | <strong>Next Review:</strong> January 2026</p>
        <p>This policy is in line with UK government guidance and follows best practices recommended by the NSPCC and local safeguarding partnerships.</p>
      </div>
    </div>
  `;

  const hardshipFunds = `
    <div class="space-y-6 text-sm">
      <div class="bg-blue-50 border-2 border-blue-300 p-4 rounded-lg text-center">
        <h4 class="font-bold text-blue-800 text-lg mb-2">🤝 HARDSHIP FUNDS - FINANCIAL SUPPORT FOR STUDENTS</h4>
        <p class="text-blue-700 font-semibold">Supporting students facing financial difficulties through donor-funded assistance</p>
      </div>
      
      <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-300">
        <h5 class="font-bold text-yellow-800 mb-3">📋 ELIGIBILITY & REQUIREMENTS</h5>
        <p class="text-yellow-700 mb-3">Students (UK and International) facing genuine financial hardship may apply for donor-funded support to access our educational services.</p>
        
        <div class="grid md:grid-cols-2 gap-4">
          <div class="bg-white p-3 rounded border">
            <h6 class="font-semibold text-gray-800 mb-2">🇬🇧 UK Students Requirements:</h6>
            <ul class="space-y-1 text-sm">
              <li>• <strong>Bank Statements:</strong> 6 months recent statements</li>
              <li>• <strong>Under 15 years:</strong> Parent/Guardian bank statements (6 months)</li>
              <li>• <strong>Identification:</strong> 2 forms of valid ID</li>
              <li>• <strong>Personal Information:</strong> Full address and contact details</li>
              <li>• <strong>Financial Statement:</strong> Detailed explanation of circumstances</li>
              <li>• <strong>GDPR Consent:</strong> Agreement to data processing</li>
            </ul>
          </div>
          <div class="bg-white p-3 rounded border">
            <h6 class="font-semibold text-gray-800 mb-2">🌍 International Students Requirements:</h6>
            <ul class="space-y-1 text-sm">
              <li>• <strong>Bank Statements:</strong> 6 months recent statements</li>
              <li>• <strong>Under 15 years:</strong> Parent/Guardian bank statements (6 months)</li>
              <li>• <strong>Identification:</strong> 2 forms of valid ID (passport/national ID)</li>
              <li>• <strong>Personal Information:</strong> Full address and contact details</li>
              <li>• <strong>Financial Statement:</strong> Detailed explanation of circumstances</li>
              <li>• <strong>GDPR Consent:</strong> Agreement to data processing</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="bg-green-50 p-4 rounded-lg border border-green-300">
        <h5 class="font-bold text-green-800 mb-3">✅ APPLICATION PROCESS</h5>
        <div class="space-y-3">
          <div class="bg-white p-3 rounded border">
            <h6 class="font-semibold mb-2">Step 1: Document Preparation</h6>
            <ul class="text-sm space-y-1">
              <li>• Gather 6 months of bank statements (original or certified copies)</li>
              <li>• Prepare 2 forms of identification (passport, driving license, national ID)</li>
              <li>• Draft detailed financial hardship statement</li>
              <li>• For under 15s: Parent/Guardian documents required</li>
            </ul>
          </div>
          <div class="bg-white p-3 rounded border">
            <h6 class="font-semibold mb-2">Step 2: Application Submission</h6>
            <ul class="text-sm space-y-1">
              <li>• Email all documents to: <a href="mailto:charity@ilearn-tutor.com" class="text-blue-600 hover:underline font-semibold">charity@ilearn-tutor.com</a></li>
              <li>• Include subject line: "Hardship Fund Application - [Your Name]"</li>
              <li>• Provide complete contact information</li>
              <li>• Explain specific educational support needed</li>
            </ul>
          </div>
          <div class="bg-white p-3 rounded border">
            <h6 class="font-semibold mb-2">Step 3: Review & Assessment</h6>
            <ul class="text-sm space-y-1">
              <li>• Applications reviewed within 5-10 business days</li>
              <li>• Financial circumstances verified</li>
              <li>• Educational needs assessment conducted</li>
              <li>• Donor fund availability checked</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="bg-red-50 p-4 rounded-lg border border-red-300">
        <h5 class="font-bold text-red-800 mb-3">⚠️ IMPORTANT CONSENT & PRIVACY</h5>
        <div class="space-y-3">
          <div class="bg-white p-3 rounded border">
            <h6 class="font-semibold text-red-700 mb-2">🔒 GDPR Consent Requirements</h6>
            <ul class="text-sm space-y-1">
              <li>• <strong>Data Processing:</strong> Consent to process financial documents</li>
              <li>• <strong>Verification:</strong> Permission to verify bank statements and ID</li>
              <li>• <strong>Communication:</strong> Consent to contact regarding application</li>
              <li>• <strong>Storage:</strong> Agreement to secure document storage (encrypted)</li>
              <li>• <strong>Sharing:</strong> Limited sharing with charity fund administrators</li>
            </ul>
          </div>
          <div class="bg-white p-3 rounded border">
            <h6 class="font-semibold text-red-700 mb-2">📋 Personal Information Consent</h6>
            <ul class="text-sm space-y-1">
              <li>• <strong>Financial Records:</strong> Bank statements and income details</li>
              <li>• <strong>Identity Verification:</strong> ID documents and personal details</li>
              <li>• <strong>Contact Information:</strong> Address, phone, email for communication</li>
              <li>• <strong>Educational Needs:</strong> Academic requirements and support needed</li>
              <li>• <strong>Family Information:</strong> Parent/Guardian details (for under 15s)</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="bg-purple-50 p-4 rounded-lg border border-purple-300">
        <h5 class="font-bold text-purple-800 mb-3">💝 ABOUT OUR HARDSHIP FUNDS</h5>
        <div class="grid md:grid-cols-2 gap-4">
          <div class="bg-white p-3 rounded border">
            <h6 class="font-semibold mb-2">Fund Sources:</h6>
            <ul class="text-sm space-y-1">
              <li>• Generous donations from platform users</li>
              <li>• Corporate charity contributions</li>
              <li>• Educational charity partnerships</li>
              <li>• Community fundraising initiatives</li>
            </ul>
          </div>
          <div class="bg-white p-3 rounded border">
            <h6 class="font-semibold mb-2">Support Provided:</h6>
            <ul class="text-sm space-y-1">
              <li>• Free tutoring sessions (limited duration)</li>
              <li>• Educational resources and materials</li>
              <li>• AI tutoring access</li>
              <li>• Priority academic support</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="bg-gray-100 p-4 rounded border">
        <h5 class="font-bold text-gray-800 mb-3">📞 CONTACT & SUPPORT</h5>
        <div class="space-y-2">
          <p><strong>Hardship Fund Enquiries:</strong> <a href="mailto:charity@ilearn-tutor.com" class="text-blue-600 hover:underline font-semibold">charity@ilearn-tutor.com</a></p>
          <p><strong>Application Support:</strong> <a href="mailto:charity@ilearn-tutor.com" class="text-blue-600 hover:underline font-semibold">charity@ilearn-tutor.com</a></p>
          <p><strong>Document Verification:</strong> <a href="mailto:charity@ilearn-tutor.com" class="text-blue-600 hover:underline font-semibold">charity@ilearn-tutor.com</a></p>
          <p><strong>Privacy Concerns:</strong> <a href="mailto:privacy@ilearn-tutor.com" class="text-blue-600 hover:underline">privacy@ilearn-tutor.com</a></p>
        </div>
      </div>

      <div class="bg-blue-100 p-3 rounded text-center">
        <p class="font-bold text-blue-800">🌟 "Education should be accessible to all, regardless of financial circumstances"</p>
        <p class="text-blue-700 text-sm mt-1">I Learn Tutors Hardship Fund Mission</p>
      </div>

      <div class="text-xs text-gray-500">
        <p><strong>Document Reference:</strong> HF-001 | <strong>Effective Date:</strong> January 2025 | <strong>Version:</strong> 1.0</p>
        <p>Hardship fund availability subject to donor contributions. Applications processed in order received.</p>
      </div>
    </div>
  `;

  const gdprPolicy = `
    <div class="space-y-6 text-sm">
      <div class="bg-green-50 p-4 rounded-lg">
        <h4 class="font-semibold text-green-800 mb-2">🔒 Data Protection Commitment</h4>
        <p class="text-green-700">I Learn Tutors is committed to protecting your personal data and respecting your privacy in accordance with the General Data Protection Regulation (GDPR) and UK Data Protection Act 2018.</p>
      </div>
      
      <div>
        <h5 class="font-semibold text-gray-800 mb-3">📊 What Data We Collect:</h5>
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <h6 class="font-medium text-gray-700 mb-2">Personal Information:</h6>
            <ul class="space-y-1">
              <li>• Name, email address, phone number</li>
              <li>• Age and educational level</li>
              <li>• Payment and billing information</li>
              <li>• Communication preferences</li>
            </ul>
          </div>
          <div>
            <h6 class="font-medium text-gray-700 mb-2">Educational Data:</h6>
            <ul class="space-y-1">
              <li>• Academic progress and performance</li>
              <li>• Learning objectives and goals</li>
              <li>• Session recordings for safeguarding</li>
              <li>• Communication with tutors</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div>
        <h5 class="font-semibold text-gray-800 mb-3">⚖️ Your Rights Under GDPR:</h5>
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <ul class="space-y-2">
              <li><strong>Right to Access:</strong> Request copies of your personal data</li>
              <li><strong>Right to Rectification:</strong> Request correction of inaccurate data</li>
              <li><strong>Right to Erasure:</strong> Request deletion of your data</li>
              <li><strong>Right to Portability:</strong> Receive your data in a usable format</li>
            </ul>
          </div>
          <div>
            <ul class="space-y-2">
              <li><strong>Right to Object:</strong> Object to processing of your data</li>
              <li><strong>Right to Restriction:</strong> Request processing be limited</li>
              <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time</li>
              <li><strong>Right to Complain:</strong> Lodge complaints with the ICO</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div class="bg-blue-50 p-4 rounded-lg">
        <h5 class="font-semibold text-blue-800 mb-2">🔐 How We Protect Your Data:</h5>
        <ul class="text-blue-700 space-y-1">
          <li>• End-to-end encryption for all communications</li>
          <li>• Secure UK-based data centres with ISO 27001 certification</li>
          <li>• Regular security audits and penetration testing</li>
          <li>• Staff training on data protection best practices</li>
          <li>• Limited access on a need-to-know basis only</li>
        </ul>
      </div>
      
      <div class="border-t pt-4">
        <h5 class="font-semibold text-gray-800 mb-2">📞 Contact Our Data Protection Officer:</h5>
        <p><strong>Email:</strong> <a href="mailto:privacy@ilearn-tutor.com" className="text-blue-600 hover:underline">privacy@ilearn-tutor.com</a></p>
        <p><strong>ICO Registration:</strong> ZB908996</p>
        <p><strong>ICO Website:</strong> <a href="https://ico.org.uk" class="text-blue-600 underline">ico.org.uk</a></p>
      </div>
      
      <div class="text-xs text-gray-500">
        <p><strong>Policy Reference:</strong> MMGDPR-001 | <strong>Effective Date:</strong> January 2025 | <strong>Next Review:</strong> January 2026</p>
      </div>
    </div>
  `;

  const refundPolicy = `
    <div class="space-y-6 text-sm">
      <div class="bg-red-50 border-2 border-red-300 p-4 rounded-lg text-center">
        <h4 class="font-bold text-red-800 text-lg mb-2">⚠️ STRICTLY NO REFUNDS POLICY ⚠️</h4>
        <p class="text-red-700 font-semibold">ALL SALES ARE FINAL - NO EXCEPTIONS</p>
      </div>
      
      <div class="grid md:grid-cols-2 gap-6">
        <div>
          <h5 class="font-semibold text-gray-800 mb-3">❌ No Refunds Apply To:</h5>
          <ul class="space-y-2">
            <li>✗ Individual tutoring sessions (including trial sessions)</li>
            <li>✗ Group tutoring sessions and workshops</li>
            <li>✗ AI Assistant subscription access</li>
            <li>✗ Study materials and digital resources</li>
            <li>✗ Platform access and membership fees</li>
            <li>✗ Booking and administrative charges</li>
            <li>✗ Charity donations and contributions</li>
            <li>✗ Subscription packages and bundles</li>
          </ul>
        </div>
        <div>
          <h5 class="font-semibold text-gray-800 mb-3">📋 Important Conditions:</h5>
          <ul class="space-y-2">
            <li>! Payment confirmation constitutes acceptance of this policy</li>
            <li>! Session cancellations within 24 hours = no refund</li>
            <li>! Technical issues resolved via make-up sessions only</li>
            <li>! Student dissatisfaction does not qualify for refunds</li>
            <li>! Subscription cancellations prevent future charges only</li>
            <li>! Disputed payments subject to this no-refund policy</li>
            <li>! Third-party payment processor fees non-refundable</li>
            <li>! Force majeure events do not entitle refunds</li>
          </ul>
        </div>
      </div>
      
      <div class="bg-orange-50 p-4 rounded-lg">
        <h5 class="font-semibold text-orange-800 mb-2">🔄 Alternative Solutions:</h5>
        <div class="text-orange-700 space-y-2">
          <p><strong>Technical Issues:</strong> We provide make-up sessions at no additional cost</p>
          <p><strong>Tutor Mismatch:</strong> We facilitate switching to a different tutor</p>
          <p><strong>Scheduling Conflicts:</strong> Sessions can be rescheduled with 24+ hours notice</p>
          <p><strong>Service Issues:</strong> We offer additional support and resources</p>
        </div>
      </div>
      
      <div class="bg-yellow-50 border border-yellow-300 p-4 rounded-lg">
        <h5 class="font-semibold text-yellow-800 mb-2">💡 Before You Purchase:</h5>
        <p class="text-yellow-700">We strongly encourage all students to:</p>
        <ul class="text-yellow-700 mt-2 space-y-1">
          <li>• Book a £5 trial session before committing to regular sessions</li>
          <li>• Review tutor profiles and qualifications carefully</li>
          <li>• Understand our teaching methodology and approach</li>
          <li>• Contact our support team with any questions</li>
        </ul>
      </div>
      
      <div class="border-t pt-4">
        <h5 class="font-semibold text-gray-800 mb-2">📞 Questions About This Policy:</h5>
        <p><strong>Email:</strong> billing@ilearn-tutor.com</p>
        <p><strong>Support:</strong> Available Monday-Saturday for policy clarification</p>
        <p class="mt-2 text-gray-600">By using I Learn Tutors services, you acknowledge and agree to this refund policy.</p>
      </div>
      
      <div class="text-xs text-gray-500">
        <p><strong>Policy Reference:</strong> MMRF-001 | <strong>Effective Date:</strong> January 2025 | <strong>Legal Jurisdiction:</strong> England & Wales</p>
      </div>
    </div>
  `;

  const termsConditions = `
    <div class="space-y-6 text-sm">
      <div class="bg-blue-50 p-4 rounded-lg">
        <h4 class="font-semibold text-blue-800 mb-2">📜 Terms & Conditions</h4>
        <p class="text-blue-700">These Terms and Conditions govern your use of the I Learn Tutors platform and services. By accessing our platform, you agree to be bound by these terms.</p>
      </div>
      
      <div>
        <h5 class="font-semibold text-gray-800 mb-3">1. Platform Services</h5>
        <p class="mb-2">I Learn Tutors provides:</p>
        <ul class="space-y-1">
          <li>• Online tutoring services with qualified tutors</li>
          <li>• AI-powered educational assistance</li>
          <li>• Study materials and interactive resources</li>
          <li>• Session booking and management platform</li>
          <li>• Progress tracking and analytics</li>
        </ul>
      </div>
      
      <div>
        <h5 class="font-semibold text-gray-800 mb-3">2. User Responsibilities</h5>
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <h6 class="font-medium text-gray-700 mb-2">Students/Parents:</h6>
            <ul class="space-y-1">
              <li>• Provide accurate registration information</li>
              <li>• Maintain appropriate behaviour during sessions</li>
              <li>• Pay fees on time as agreed</li>
              <li>• Respect tutor professional boundaries</li>
              <li>• Follow platform community guidelines</li>
            </ul>
          </div>
          <div>
            <h6 class="font-medium text-gray-700 mb-2">Tutors:</h6>
            <ul class="space-y-1">
              <li>• Maintain valid Enhanced DBS certification</li>
              <li>• Provide accurate qualification information</li>
              <li>• Deliver professional tutoring services</li>
              <li>• Follow safeguarding protocols</li>
              <li>• Respect student privacy and confidentiality</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div>
        <h5 class="font-semibold text-gray-800 mb-3">3. Payment Terms</h5>
        <ul class="space-y-2">
          <li>• All payments processed securely through Stripe</li>
          <li>• Trial sessions: £5 for 30 minutes (non-refundable)</li>
          <li>• Regular sessions priced according to tutor rates</li>
          <li>• Platform commission: 20% of session fees</li>
          <li>• No refunds policy applies to all transactions</li>
          <li>• Subscription cancellations prevent future charges only</li>
        </ul>
      </div>
      
      <div>
        <h5 class="font-semibold text-gray-800 mb-3">4. Intellectual Property</h5>
        <ul class="space-y-2">
          <li>• I Learn Tutors owns all platform technology and branding</li>
          <li>• Study materials remain property of I Learn Tutors</li>
          <li>• Users retain rights to their personal content</li>
          <li>• Session recordings used for safeguarding purposes only</li>
          <li>• No unauthorised distribution of platform content</li>
        </ul>
      </div>
      
      <div>
        <h5 class="font-semibold text-gray-800 mb-3">5. Limitation of Liability</h5>
        <p class="mb-2">I Learn Tutors's liability is limited to:</p>
        <ul class="space-y-1">
          <li>• Direct damages arising from proven platform negligence</li>
          <li>• Maximum liability capped at fees paid in preceding 12 months</li>
          <li>• No liability for educational outcomes or academic results</li>
          <li>• No liability for third-party technical issues</li>
          <li>• No liability for internet connectivity problems</li>
        </ul>
      </div>
      
      <div>
        <h5 class="font-semibold text-gray-800 mb-3">6. Termination</h5>
        <p class="mb-2">Either party may terminate services:</p>
        <ul class="space-y-1">
          <li>• With immediate effect for breach of terms</li>
          <li>• With 30 days notice for convenience</li>
          <li>• Automatic termination for safeguarding concerns</li>
          <li>• All payments remain non-refundable upon termination</li>
        </ul>
      </div>
      
      <div class="bg-gray-50 p-4 rounded-lg">
        <h5 class="font-semibold text-gray-800 mb-2">7. Governing Law</h5>
        <p class="text-gray-700">These terms are governed by English law and subject to the exclusive jurisdiction of English courts. Any disputes will be resolved through UK legal procedures.</p>
      </div>
      
      <div class="border-t pt-4">
        <h5 class="font-semibold text-gray-800 mb-2">📞 Legal Enquiries:</h5>
        <p><strong>Email:</strong> <a href="mailto:legal@ilearn-tutor.com" className="text-blue-600 hover:underline">legal@ilearn-tutor.com</a></p>
        <p><strong>Address:</strong> I Learn Tutors Education Ltd, London, UK</p>
        <p><strong>ICO Registration:</strong> ZB908996</p>
      </div>
      
      <div class="text-xs text-gray-500">
        <p><strong>Document Reference:</strong> MMTC-001 | <strong>Effective Date:</strong> January 2025 | <strong>Version:</strong> 1.0</p>
        <p>These terms may be updated periodically. Continued use constitutes acceptance of revised terms.</p>
      </div>
    </div>
  `;

  const platformInfo = {
    "Find Tutors": {
      title: "🔍 Find Expert Tutors",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-blue-600 mb-3">How to Find the Perfect Tutor:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>1. Browse by Subject:</strong> Filter tutors by Mathematics, English, Science, and more</div>
            <div><strong>2. Select Key Stage:</strong> Choose tutors experienced with your child's level (KS1-4, A-Levels)</div>
            <div><strong>3. Check Credentials:</strong> All tutors are Enhanced DBS checked with verified qualifications</div>
            <div><strong>4. Read Reviews:</strong> See ratings and feedback from other students and parents</div>
            <div><strong>5. Book Trial Session:</strong> Start with a £5 trial session to ensure the right fit</div>
          </div>
          <div class="bg-blue-50 p-3 rounded">
            <strong>Free Features:</strong> Advanced search filters, tutor profiles, scheduling calendar, and instant messaging
          </div>
        </div>
      `,
    },
    "AI Assistant": {
      title: "🤖 24/7 AI Learning Assistant",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-purple-600 mb-3">AI Assistant Capabilities:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>Homework Help:</strong> Step-by-step explanations for Math, Science, and English problems</div>
            <div><strong>Concept Clarification:</strong> Instant answers to curriculum questions in British English</div>
            <div><strong>Study Planning:</strong> Personalised revision schedules based on exam dates</div>
            <div><strong>Practice Questions:</strong> Generate unlimited practice problems for any topic</div>
            <div><strong>Language Support:</strong> Available in 15 languages for international students</div>
          </div>
          <div class="bg-purple-50 p-3 rounded">
            <strong>Always Available:</strong> 24/7 access, no scheduling required, instant responses for urgent homework questions
          </div>
        </div>
      `,
    },
    "Study Materials": {
      title: "📚 Comprehensive Study Resources",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-green-600 mb-3">Available Study Materials:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>Interactive Worksheets:</strong> Curriculum-aligned exercises with automatic marking</div>
            <div><strong>Video Lessons:</strong> Professional recordings covering key topics</div>
            <div><strong>Revision Guides:</strong> Concise summaries for exam preparation</div>
            <div><strong>Past Papers:</strong> GCSE and A-Level past exam papers with mark schemes</div>
            <div><strong>Subject Guides:</strong> Comprehensive coverage from KS1 to A-Level</div>
          </div>
          <div class="bg-green-50 p-3 rounded">
            <strong>All Subjects Covered:</strong> Mathematics, English, Science, Languages, Humanities, and more
          </div>
        </div>
      `,
    },
    "Practice Tests": {
      title: "📝 Practice Tests & Assessments",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-orange-600 mb-3">Test Preparation Tools:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>Mock Exams:</strong> Timed practice tests that simulate real exam conditions</div>
            <div><strong>Topic Tests:</strong> Focused assessments on specific curriculum areas</div>
            <div><strong>Progress Tracking:</strong> Detailed analytics showing strengths and improvement areas</div>
            <div><strong>Instant Feedback:</strong> Immediate results with explanations for incorrect answers</div>
            <div><strong>Adaptive Testing:</strong> Difficulty adjusts based on student performance</div>
          </div>
          <div class="bg-orange-50 p-3 rounded">
            <strong>Exam Ready:</strong> Prepare for SATs, GCSEs, A-Levels, and entrance exams with confidence
          </div>
        </div>
      `,
    },
  };

  const supportInfo = {
    "Help Center": {
      title: "📞 Comprehensive Help & Support",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-blue-600 mb-3">Get Help When You Need It:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>Technical Support:</strong> <a href="mailto:tech@ilearn-tutor.com" className="text-blue-600 hover:underline">tech@ilearn-tutor.com</a> - Platform issues, login problems</div>
            <div><strong>General Support:</strong> <a href="mailto:support@ilearn-tutor.com" className="text-blue-600 hover:underline">support@ilearn-tutor.com</a> - Account help, general inquiries</div>
            <div><strong>Billing Support:</strong> <a href="mailto:billing@ilearn-tutor.com" className="text-blue-600 hover:underline">billing@ilearn-tutor.com</a> - Payment questions, refund policies</div>
            <div><strong>Legal Team:</strong> <a href="mailto:legal@ilearn-tutor.com" className="text-blue-600 hover:underline">legal@ilearn-tutor.com</a> - Terms of service, contracts</div>
            <div><strong>Emergency Support:</strong> <a href="mailto:safeguarding@ilearn-tutor.com" className="text-red-600 hover:underline font-semibold">safeguarding@ilearn-tutor.com</a> - Available 24/7</div>
          </div>
          <div class="bg-blue-50 p-3 rounded">
            <strong>Response Times:</strong> Technical issues: 12 hours | General queries: 24 hours | Emergency: Immediate
          </div>
        </div>
      `,
    },
    "Contact Us": {
      title: "📧 Contact Information",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-green-600 mb-3">Get in Touch:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>Main Office:</strong> I Learn Tutors Education Ltd, London, UK</div>
            <div><strong>General Inquiries:</strong> <a href="mailto:info@ilearn-tutor.com" className="text-blue-600 hover:underline">info@ilearn-tutor.com</a></div>
            <div><strong>Partnership Inquiries:</strong> <a href="mailto:partnerships@ilearn-tutor.com" className="text-blue-600 hover:underline">partnerships@ilearn-tutor.com</a></div>
            <div><strong>Media & Press:</strong> <a href="mailto:press@ilearn-tutor.com" className="text-blue-600 hover:underline">press@ilearn-tutor.com</a></div>
            <div><strong>Careers:</strong> Upload CV via "Work with us" link</div>
          </div>
          <div class="bg-green-50 p-3 rounded">
            <strong>Business Hours:</strong> Support available Monday-Saturday. Tutoring available 7 days a week through booking calendar.
          </div>
        </div>
      `,
    },
    Safety: {
      title: "🛡️ Student Safety Protocols",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-red-600 mb-3">Your Child's Safety is Our Priority:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>Enhanced DBS Checks:</strong> All tutors undergo comprehensive background screening</div>
            <div><strong>Session Monitoring:</strong> All video sessions are recorded for safety purposes</div>
            <div><strong>Safeguarding Training:</strong> Every tutor completes mandatory child protection training</div>
            <div><strong>Secure Platform:</strong> End-to-end encryption for all communications</div>
            <div><strong>Incident Reporting:</strong> 24/7 reporting system for any concerns</div>
          </div>
          <div class="bg-red-50 p-3 rounded">
            <strong>Emergency Contact:</strong> For immediate safeguarding concerns, contact <a href="mailto:safeguarding@ilearn-tutor.com" className="text-red-600 hover:underline font-semibold">safeguarding@ilearn-tutor.com</a> or call 999
          </div>
        </div>
      `,
    },
    Community: {
      title: "👥 Learning Community Guidelines",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-purple-600 mb-3">Building a Positive Learning Environment:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>Respect & Inclusion:</strong> We welcome students from all backgrounds and cultures</div>
            <div><strong>Academic Excellence:</strong> Encouraging growth mindset and continuous improvement</div>
            <div><strong>Peer Support:</strong> Students can form study groups and collaborative learning sessions</div>
            <div><strong>Cultural Celebration:</strong> 15 language support options for international students</div>
            <div><strong>Innovation Focus:</strong> Preparing students for entrepreneurial success - creating tomorrow's Leaders and Entrepreneurs</div>
            <div><strong>Global Mission:</strong> Currently active in Morocco (Fez), expanding to Gaza, Africa, and other destitute countries where our Live Tutors can transform lives</div>
          </div>
          <div class="bg-purple-50 p-3 rounded">
            <strong>Community Values:</strong> Excellence, Inclusivity, Growth, Innovation, and Mutual Respect
          </div>
          <div class="mt-4 p-3 bg-blue-50 rounded">
            <strong>Worldwide Impact:</strong> From UK classrooms to Morocco (Fez) communities, and soon Gaza and Africa - our Live Tutors are changing lives globally to develop the next generation of Leaders and Entrepreneurs.
          </div>
        </div>
      `,
    },
    Partnerships: {
      title: "🤝 Partnership Opportunities",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-blue-600 mb-3">Join Our Educational Network:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>School Partnerships:</strong> Collaborate with I Learn Tutors to provide additional support for your students</div>
            <div><strong>Educational Organisations:</strong> Partner with us to expand learning opportunities and resources</div>
            <div><strong>Technology Partners:</strong> Integrate innovative educational tools and platforms</div>
            <div><strong>Content Creators:</strong> Develop curriculum-aligned materials and resources</div>
            <div><strong>Corporate Partnerships:</strong> Sponsor student scholarships and educational initiatives</div>
          </div>
          <div class="bg-blue-50 p-3 rounded">
            <strong>Partnership Benefits:</strong> Expanded reach, shared expertise, enhanced student outcomes, mutual growth opportunities
          </div>
          <div class="mt-4 p-3 bg-green-50 rounded">
            <strong>Get Started:</strong> Contact our partnerships team at <a href="mailto:partnerships@ilearn-tutor.com" className="text-blue-600 hover:underline">partnerships@ilearn-tutor.com</a> to explore collaboration opportunities
          </div>
        </div>
      `,
    },
    "About Us": {
      title: "🎓 About I Learn Tutors",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-blue-600 mb-3">Transforming Education Through Innovation:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>Our Mission:</strong> I Learn Tutors is dedicated to unlocking the intellectual potential of every student and nurturing the next generation of innovators, entrepreneurs, and academic achievers.</div>
            <div><strong>Founded:</strong> 2025 - Built by educators, for educators and students</div>
            <div><strong>Vision:</strong> Creating a world where quality education is accessible to all, regardless of location or background</div>
            <div><strong>Values:</strong> Excellence, Innovation, Inclusivity, Safety, and Student Success</div>
            <div><strong>Global Reach:</strong> Currently serving students in the UK and Morocco (Fez), with expansion plans to Gaza, Africa, and other regions where educational support is critically needed</div>
            <div><strong>International Mission:</strong> Our Live Tutors are making a difference worldwide, changing lives to create the next generation of Leaders and Entrepreneurs</div>
          </div>
          <div class="bg-blue-50 p-3 rounded">
            <strong>What Makes Us Different:</strong> We combine expert Real time tutoring with cutting-edge AI technology, enhanced safeguarding protocols, and a genuine commitment to student success.
          </div>
          <div class="mt-4 p-3 bg-purple-50 rounded">
            <strong>Our Impact:</strong> 85% of students improve by at least one grade level within 6 months. Over 500+ students supported with 50+ verified expert tutors.
          </div>
        </div>
      `,
    },
    "Quality Standards": {
      title: "⭐ Quality Standards & Accreditation",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-green-600 mb-3">Maintaining Excellence in Education:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>Tutor Standards:</strong> All tutors hold relevant qualifications and undergo rigorous vetting including Enhanced DBS checks</div>
            <div><strong>Curriculum Alignment:</strong> All content follows official UK curriculum guidelines from Key Stage 1 to A-Levels</div>
            <div><strong>Safety Compliance:</strong> Full adherence to UK safeguarding regulations and GDPR data protection</div>
            <div><strong>Quality Assurance:</strong> Regular session monitoring, feedback collection, and continuous improvement processes</div>
            <div><strong>Academic Standards:</strong> Consistent delivery of high-quality educational content and assessments</div>
          </div>
          <div class="bg-green-50 p-3 rounded">
            <strong>Certifications:</strong> ICO Registered (ZB908996), Enhanced DBS Verified, UK Curriculum Compliant, PCI DSS Payment Security
          </div>
          <div class="mt-4 p-3 bg-blue-50 rounded">
            <strong>Continuous Improvement:</strong> We regularly review and update our practices based on student feedback, educational research, and industry best practices.
          </div>
        </div>
      `,
    },
    "Work with us": {
      title: "Join ILearn Tutors - Terms & Conditions for Tutors",
      content: `
        <div class="space-y-6">
          <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h3 class="font-bold text-blue-900 mb-2">📋 Tutor Application & Requirements</h3>
            <p class="text-blue-800">Apply through our comprehensive online form with mandatory qualifications submission and safeguarding verification.</p>
          </div>

          <div class="bg-green-50 p-4 rounded-lg">
            <h4 class="font-semibold text-green-800 mb-3">🎓 Essential Requirements:</h4>
            <ul class="space-y-2 text-green-700">
              <li>• <strong>Enhanced DBS Certificate</strong> - Mandatory upload required</li>
              <li>• <strong>Teaching Qualifications</strong> - Degree + Teaching certification</li>
              <li>• <strong>Safeguarding Training</strong> - Current certificate required</li>
              <li>• <strong>Professional References</strong> - 2 mandatory work references</li>
              <li>• <strong>Identity Verification</strong> - Government ID + Proof of address</li>
            </ul>
          </div>

          <div class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
            <h4 class="font-bold text-yellow-800 mb-3">💰 Commission & Payment Structure</h4>
            <div class="text-yellow-700 space-y-2">
              <p><strong>⚠️ AUTOMATIC DEDUCTIONS:</strong> 20% platform commission is automatically deducted from all session payments</p>
              <div class="bg-white p-3 rounded mt-2">
                <p><strong>Payment Examples:</strong></p>
                <p>• GCSE Session (£25) → You receive: <span class="font-bold text-green-600">£20.00</span></p>
                <p>• A-Level Session (£35) → You receive: <span class="font-bold text-green-600">£28.00</span></p>
                <p>• Premium Session (£50) → You receive: <span class="font-bold text-green-600">£40.00</span></p>
              </div>
              <p class="text-sm"><em>Commission covers platform maintenance, student acquisition, payment processing, and support services.</em></p>
            </div>
          </div>

          <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
            <h4 class="font-bold text-red-800 mb-3">🔒 GDPR & Data Protection</h4>
            <ul class="space-y-1 text-red-700 text-sm">
              <li>• All personal data processed in accordance with UK GDPR</li>
              <li>• Student data must never be shared outside platform</li>
              <li>• Session recordings stored securely for 30 days only</li>
              <li>• Right to data deletion upon contract termination</li>
              <li>• Data breach notification within 72 hours</li>
            </ul>
          </div>

          <div class="bg-purple-50 p-4 rounded-lg">
            <h4 class="font-bold text-purple-800 mb-3">🛡️ Safeguarding Responsibilities</h4>
            <ul class="space-y-1 text-purple-700 text-sm">
              <li>• <strong>Mandatory reporting</strong> of any safeguarding concerns</li>
              <li>• <strong>Professional boundaries</strong> must be maintained at all times</li>
              <li>• <strong>No private contact</strong> with students outside platform</li>
              <li>• <strong>Safeguarding training</strong> must be renewed annually</li>
              <li>• <strong>Background checks</strong> updated every 3 years</li>
            </ul>
          </div>

          <div class="bg-red-100 border-2 border-red-400 p-4 rounded-lg">
            <h4 class="font-bold text-red-800 mb-3">🚨 STRICT NO-CONTACT POLICY</h4>
            <div class="bg-red-50 p-3 rounded mb-3">
              <p class="font-bold text-red-900 text-center">⚠️ ZERO TOLERANCE POLICY ⚠️</p>
            </div>
            <ul class="space-y-2 text-red-800 font-medium text-sm">
              <li>• <strong>NO PHONE NUMBERS</strong> to be shared with students outside this app</li>
              <li>• <strong>NO EMAIL ADDRESSES</strong> to be shared with students outside this app</li>
              <li>• <strong>NO SOCIAL MEDIA</strong> contacts to be shared with students</li>
              <li>• <strong>NO PERSONAL CONTACT</strong> details of any form</li>
            </ul>
            <div class="mt-3 p-3 bg-red-600 text-white rounded text-center">
              <p class="font-bold">⚠️ IMMEDIATE CONSEQUENCES ⚠️</p>
              <p class="text-sm mt-1">Sharing ANY contact information will result in:</p>
              <p class="font-bold">PERMANENT BAN from using this app</p>
            </div>
            <div class="mt-3 p-3 bg-orange-100 border border-orange-400 rounded">
              <p class="text-orange-800 font-semibold text-xs">
                <strong>Even if communication breaks down on the platform:</strong> 
                Account will be SUSPENDED until further notice if ANY contact details are shared. 
                No exceptions. No appeals. Platform communication ONLY.
              </p>
            </div>
          </div>



          <div class="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-300 p-4 rounded-lg">
            <h4 class="font-bold text-green-800 mb-4">✅ TEACHING DOS & DON'TS - PROFESSIONAL CONDUCT GUIDE</h4>
            
            <div class="grid md:grid-cols-2 gap-4">
              <div class="bg-green-100 p-3 rounded-lg">
                <h5 class="font-bold text-green-800 mb-2 flex items-center">
                  <span class="text-green-600 mr-2">✅</span> DO's - REQUIRED BEHAVIOR
                </h5>
                <ul class="space-y-1 text-green-700 text-xs">
                  <li>• <strong>Start sessions on time</strong> and prepared</li>
                  <li>• <strong>Use appropriate language</strong> at all times</li>
                  <li>• <strong>Maintain professional attire</strong> and background</li>
                  <li>• <strong>Focus solely on educational content</strong></li>
                  <li>• <strong>Encourage and motivate students</strong> positively</li>
                  <li>• <strong>Document session progress</strong> after each lesson</li>
                  <li>• <strong>Report technical issues</strong> immediately</li>
                  <li>• <strong>Respect student's learning pace</strong></li>
                  <li>• <strong>Use only approved teaching materials</strong></li>
                  <li>• <strong>End sessions at scheduled time</strong></li>
                </ul>
              </div>

              <div class="bg-red-100 p-3 rounded-lg">
                <h5 class="font-bold text-red-800 mb-2 flex items-center">
                  <span class="text-red-600 mr-2">❌</span> DON'Ts - PROHIBITED BEHAVIOR
                </h5>
                <ul class="space-y-1 text-red-700 text-xs">
                  <li>• <strong>NEVER discuss personal life</strong> with students</li>
                  <li>• <strong>NEVER ask personal questions</strong> beyond academic needs</li>
                  <li>• <strong>NEVER share contact information</strong> (instant ban)</li>
                  <li>• <strong>NEVER meet students in person</strong></li>
                  <li>• <strong>NEVER use inappropriate language</strong> or content</li>
                  <li>• <strong>NEVER discuss other students</strong> or their progress</li>
                  <li>• <strong>NEVER promote external services</strong> or tutoring</li>
                  <li>• <strong>NEVER record sessions privately</strong></li>
                  <li>• <strong>NEVER be alone with camera off</strong></li>
                  <li>• <strong>NEVER ignore safeguarding concerns</strong></li>
                </ul>
              </div>
            </div>

            <div class="mt-4 p-3 bg-yellow-100 border border-yellow-400 rounded">
              <h5 class="font-bold text-yellow-800 mb-2">🎯 SESSION BEST PRACTICES</h5>
              <div class="grid md:grid-cols-3 gap-3 text-xs">
                <div>
                  <strong class="text-yellow-700">Before Session:</strong>
                  <ul class="text-yellow-600 mt-1">
                    <li>• Review student's progress</li>
                    <li>• Prepare lesson materials</li>
                    <li>• Test audio/video</li>
                  </ul>
                </div>
                <div>
                  <strong class="text-yellow-700">During Session:</strong>
                  <ul class="text-yellow-600 mt-1">
                    <li>• Keep cameras on</li>
                    <li>• Stay focused on learning</li>
                    <li>• Maintain professionalism</li>
                  </ul>
                </div>
                <div>
                  <strong class="text-yellow-700">After Session:</strong>
                  <ul class="text-yellow-600 mt-1">
                    <li>• Complete session notes</li>
                    <li>• Submit homework/tasks</li>
                    <li>• Report any concerns</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="mt-4 p-3 bg-blue-100 border border-blue-400 rounded">
              <h5 class="font-bold text-blue-800 mb-2">🔍 PLATFORM MONITORING</h5>
              <p class="text-blue-700 text-xs">
                <strong>All sessions are monitored and recorded.</strong> Platform staff regularly review sessions for quality and compliance. 
                Violations of dos and don'ts will result in immediate investigation and potential account suspension.
              </p>
            </div>
          </div>

          <div class="bg-gray-50 p-4 rounded-lg">
            <h4 class="font-bold text-gray-800 mb-3">📝 Terms & Conditions</h4>
            <div class="text-gray-700 text-sm space-y-2">
              <p><strong>Contract Type:</strong> Self-employed contractor basis</p>
              <p><strong>Session Cancellation:</strong> 24-hour notice required</p>
              <p><strong>Quality Standards:</strong> Minimum 4.0/5.0 rating required</p>
              <p><strong>Platform Compliance:</strong> Must use only approved teaching materials</p>
              <p><strong>Termination:</strong> Either party may terminate with 14 days notice</p>
              <p><strong>Dispute Resolution:</strong> UK law governs all agreements</p>
            </div>
          </div>

          <div class="bg-orange-50 border-2 border-orange-400 p-4 rounded-lg">
            <h4 class="font-bold text-orange-800 mb-3">💰 REFUND POLICY & TUTOR ACCOUNTABILITY</h4>
            
            <div class="bg-orange-100 p-3 rounded mb-3">
              <p class="font-bold text-orange-900 text-center">⚠️ TUTOR RESPONSIBILITY FOR REFUNDS ⚠️</p>
            </div>

            <div class="space-y-3 text-orange-800 text-sm">
              <div class="bg-white p-3 rounded border border-orange-300">
                <h5 class="font-bold mb-2">🕐 Late Arrival Policy:</h5>
                <ul class="space-y-1 text-xs">
                  <li>• <strong>MUST message students via app</strong> if running late</li>
                  <li>• <strong>No automatic refunds</strong> for tardiness with communication</li>
                  <li>• <strong>Session time extends</strong> to compensate for lost minutes</li>
                  <li>• <strong>Professional courtesy required</strong> - inform students immediately</li>
                </ul>
              </div>

              <div class="bg-red-50 p-3 rounded border border-red-300">
                <h5 class="font-bold text-red-800 mb-2">🚫 STRICT NO REFUND POLICY:</h5>
                <ul class="space-y-1 text-red-700 text-xs">
                  <li>• <strong>Platform does NOT provide refunds</strong> for individual late sessions</li>
                  <li>• <strong>Students must resolve</strong> tardiness issues directly with tutors</li>
                  <li>• <strong>App is not responsible</strong> for tutor punctuality or attendance</li>
                  <li>• <strong>One-off lateness</strong> = No refund eligibility</li>
                </ul>
              </div>

              <div class="bg-yellow-50 p-3 rounded border border-yellow-400">
                <h5 class="font-bold text-yellow-800 mb-2">⚡ CONSTANT ABSENCE CONSEQUENCES:</h5>
                <div class="text-yellow-700 text-xs space-y-2">
                  <p><strong>If tutor misses multiple sessions without notice:</strong></p>
                  <ul class="space-y-1 ml-4">
                    <li>• <strong>Payment deduction</strong> from tutor's future earnings</li>
                    <li>• <strong>Refund processed via app</strong> to affected students</li>
                    <li>• <strong>Platform facilitates refund</strong> but money comes from tutor</li>
                    <li>• <strong>Account suspension</strong> for repeated no-shows</li>
                  </ul>
                </div>
              </div>

              <div class="bg-blue-50 p-3 rounded border border-blue-400">
                <h5 class="font-bold text-blue-800 mb-2">💸 COMMISSION ON REFUNDS:</h5>
                <div class="text-blue-700 text-xs">
                  <p class="font-bold mb-2">⚠️ IMPORTANT: 20% Commission Still Required</p>
                  <ul class="space-y-1">
                    <li>• <strong>Refund amount:</strong> 80% returned to student</li>
                    <li>• <strong>Platform commission:</strong> 20% retained for processing</li>
                    <li>• <strong>Total deduction from tutor:</strong> 100% of session fee</li>
                    <li>• <strong>Example:</strong> £25 session = £20 refund to student + £5 platform fee</li>
                  </ul>
                </div>
              </div>

              <div class="bg-gray-100 p-3 rounded border border-gray-400">
                <h5 class="font-bold text-gray-800 mb-2">🔄 REFUND PROCESS:</h5>
                <div class="text-gray-700 text-xs">
                  <ol class="space-y-1 ml-4" style="list-style-type: decimal;">
                    <li><strong>Student reports</strong> repeated missed sessions</li>
                    <li><strong>Platform investigates</strong> session attendance records</li>
                    <li><strong>Tutor account debited</strong> full session amount</li>
                    <li><strong>Student receives refund</strong> via app (80% of fee)</li>
                    <li><strong>Platform retains commission</strong> (20% for processing)</li>
                  </ol>
                </div>
              </div>

              <div class="mt-3 p-3 bg-red-600 text-white rounded text-center">
                <p class="font-bold text-xs">⚠️ KEY RESPONSIBILITY ⚠️</p>
                <p class="text-xs mt-1">Tutors are 100% responsible for session refunds. Platform commission applies even to refunded sessions.</p>
              </div>
            </div>
          </div>

          <div class="bg-orange-50 border-2 border-orange-400 p-4 rounded-lg">
            <h4 class="font-bold text-orange-800 mb-3">💰 REFUND POLICY & TUTOR ACCOUNTABILITY</h4>
            
            <div class="bg-orange-100 p-3 rounded mb-3">
              <p class="font-bold text-orange-900 text-center">⚠️ TUTOR RESPONSIBILITY FOR REFUNDS ⚠️</p>
            </div>

            <div class="space-y-3 text-orange-800 text-sm">
              <div class="bg-white p-3 rounded border border-orange-300">
                <h5 class="font-bold mb-2">🕐 Late Arrival Policy:</h5>
                <ul class="space-y-1 text-xs">
                  <li>• <strong>MUST message students via app</strong> if running late</li>
                  <li>• <strong>No automatic refunds</strong> for tardiness with communication</li>
                  <li>• <strong>Session time extends</strong> to compensate for lost minutes</li>
                  <li>• <strong>Professional courtesy required</strong> - inform students immediately</li>
                </ul>
              </div>

              <div class="bg-red-50 p-3 rounded border border-red-300">
                <h5 class="font-bold text-red-800 mb-2">🚫 STRICT NO REFUND POLICY:</h5>
                <ul class="space-y-1 text-red-700 text-xs">
                  <li>• <strong>Platform does NOT provide refunds</strong> for individual late sessions</li>
                  <li>• <strong>Students must resolve</strong> tardiness issues directly with tutors</li>
                  <li>• <strong>App is not responsible</strong> for tutor punctuality or attendance</li>
                  <li>• <strong>One-off lateness</strong> = No refund eligibility</li>
                </ul>
              </div>

              <div class="bg-yellow-50 p-3 rounded border border-yellow-400">
                <h5 class="font-bold text-yellow-800 mb-2">⚡ CONSTANT ABSENCE CONSEQUENCES:</h5>
                <div class="text-yellow-700 text-xs space-y-2">
                  <p><strong>If tutor misses multiple sessions without notice:</strong></p>
                  <ul class="space-y-1 ml-4">
                    <li>• <strong>Payment deduction</strong> from tutor's future earnings</li>
                    <li>• <strong>Refund processed via app</strong> to affected students</li>
                    <li>• <strong>Platform facilitates refund</strong> but money comes from tutor</li>
                    <li>• <strong>Account suspension</strong> for repeated no-shows</li>
                  </ul>
                </div>
              </div>

              <div class="bg-blue-50 p-3 rounded border border-blue-400">
                <h5 class="font-bold text-blue-800 mb-2">💸 COMMISSION ON REFUNDS:</h5>
                <div class="text-blue-700 text-xs">
                  <p class="font-bold mb-2">⚠️ IMPORTANT: 20% Commission Still Required</p>
                  <ul class="space-y-1">
                    <li>• <strong>Refund amount:</strong> 80% returned to student</li>
                    <li>• <strong>Platform commission:</strong> 20% retained for processing</li>
                    <li>• <strong>Total deduction from tutor:</strong> 100% of session fee</li>
                    <li>• <strong>Example:</strong> £25 session = £20 refund to student + £5 platform fee</li>
                  </ul>
                </div>
              </div>

              <div class="bg-gray-100 p-3 rounded border border-gray-400">
                <h5 class="font-bold text-gray-800 mb-2">🔄 REFUND PROCESS:</h5>
                <div class="text-gray-700 text-xs">
                  <ol class="space-y-1 ml-4" style="list-style-type: decimal;">
                    <li><strong>Student reports</strong> repeated missed sessions</li>
                    <li><strong>Platform investigates</strong> session attendance records</li>
                    <li><strong>Tutor account debited</strong> full session amount</li>
                    <li><strong>Student receives refund</strong> via app (80% of fee)</li>
                    <li><strong>Platform retains commission</strong> (20% for processing)</li>
                  </ol>
                </div>
              </div>

              <div class="mt-3 p-3 bg-red-600 text-white rounded text-center">
                <p class="font-bold text-xs">⚠️ KEY RESPONSIBILITY ⚠️</p>
                <p class="text-xs mt-1">Tutors are 100% responsible for session refunds. Platform commission applies even to refunded sessions.</p>
              </div>
            </div>
          </div>

          <div class="bg-orange-50 border-2 border-orange-400 p-4 rounded-lg">
            <h4 class="font-bold text-orange-800 mb-3">💰 REFUND POLICY & TUTOR ACCOUNTABILITY</h4>
            
            <div class="bg-orange-100 p-3 rounded mb-3">
              <p class="font-bold text-orange-900 text-center">⚠️ TUTOR RESPONSIBILITY FOR REFUNDS ⚠️</p>
            </div>

            <div class="space-y-3 text-orange-800 text-sm">
              <div class="bg-white p-3 rounded border border-orange-300">
                <h5 class="font-bold mb-2">🕐 Late Arrival Policy:</h5>
                <ul class="space-y-1 text-xs">
                  <li>• <strong>MUST message students via app</strong> if running late</li>
                  <li>• <strong>No automatic refunds</strong> for tardiness with communication</li>
                  <li>• <strong>Session time extends</strong> to compensate for lost minutes</li>
                  <li>• <strong>Professional courtesy required</strong> - inform students immediately</li>
                </ul>
              </div>

              <div class="bg-red-50 p-3 rounded border border-red-300">
                <h5 class="font-bold text-red-800 mb-2">🚫 STRICT NO REFUND POLICY:</h5>
                <ul class="space-y-1 text-red-700 text-xs">
                  <li>• <strong>Platform does NOT provide refunds</strong> for individual late sessions</li>
                  <li>• <strong>Students must resolve</strong> tardiness issues directly with tutors</li>
                  <li>• <strong>App is not responsible</strong> for tutor punctuality or attendance</li>
                  <li>• <strong>One-off lateness</strong> = No refund eligibility</li>
                </ul>
              </div>

              <div class="bg-yellow-50 p-3 rounded border border-yellow-400">
                <h5 class="font-bold text-yellow-800 mb-2">⚡ CONSTANT ABSENCE CONSEQUENCES:</h5>
                <div class="text-yellow-700 text-xs space-y-2">
                  <p><strong>If tutor misses multiple sessions without notice:</strong></p>
                  <ul class="space-y-1 ml-4">
                    <li>• <strong>Payment deduction</strong> from tutor's future earnings</li>
                    <li>• <strong>Refund processed via app</strong> to affected students</li>
                    <li>• <strong>Platform facilitates refund</strong> but money comes from tutor</li>
                    <li>• <strong>Account suspension</strong> for repeated no-shows</li>
                  </ul>
                </div>
              </div>

              <div class="bg-blue-50 p-3 rounded border border-blue-400">
                <h5 class="font-bold text-blue-800 mb-2">💸 COMMISSION ON REFUNDS:</h5>
                <div class="text-blue-700 text-xs">
                  <p class="font-bold mb-2">⚠️ IMPORTANT: 20% Commission Still Required</p>
                  <ul class="space-y-1">
                    <li>• <strong>Refund amount:</strong> 80% returned to student</li>
                    <li>• <strong>Platform commission:</strong> 20% retained for processing</li>
                    <li>• <strong>Total deduction from tutor:</strong> 100% of session fee</li>
                    <li>• <strong>Example:</strong> £25 session = £20 refund to student + £5 platform fee</li>
                  </ul>
                </div>
              </div>

              <div class="bg-gray-100 p-3 rounded border border-gray-400">
                <h5 class="font-bold text-gray-800 mb-2">🔄 REFUND PROCESS:</h5>
                <div class="text-gray-700 text-xs">
                  <ol class="space-y-1 ml-4" style="list-style-type: decimal;">
                    <li><strong>Student reports</strong> repeated missed sessions</li>
                    <li><strong>Platform investigates</strong> session attendance records</li>
                    <li><strong>Tutor account debited</strong> full session amount</li>
                    <li><strong>Student receives refund</strong> via app (80% of fee)</li>
                    <li><strong>Platform retains commission</strong> (20% for processing)</li>
                  </ol>
                </div>
              </div>

              <div class="mt-3 p-3 bg-red-600 text-white rounded text-center">
                <p class="font-bold text-xs">⚠️ KEY RESPONSIBILITY ⚠️</p>
                <p class="text-xs mt-1">Tutors are 100% responsible for session refunds. Platform commission applies even to refunded sessions.</p>
              </div>
            </div>
          </div>

          <div class="mt-6 p-4 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-lg text-center">
            <h4 class="font-bold mb-2">📋 Ready to Apply?</h4>
            <p class="mb-3">Complete application with DBS, qualifications, and safeguarding certificates</p>
            <a href="/apply-tutor" class="inline-block bg-white text-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              🚀 Start Application Process
            </a>
          </div>

          <div class="text-xs text-gray-500 mt-4 p-3 bg-gray-100 rounded">
            <p><strong>By applying, you confirm:</strong> Understanding of 20% commission deduction, agreement to GDPR compliance, commitment to safeguarding standards, acceptance of Enhanced DBS requirement, and <strong class="text-red-600">STRICT ADHERENCE TO NO-CONTACT POLICY</strong> (sharing any contact details = permanent ban).</p>
          </div>
        </div>
      `,
    },
    "Support Vulnerable Students": {
      title: "❤️ Support Vulnerable Students - Education for All",
      content: `
        <div class="space-y-4">
          <h4 class="font-semibold text-red-600 mb-3">Help Us Make Education Accessible to Everyone:</h4>
          <div class="space-y-3 text-sm">
            <div><strong>Our Mission:</strong> Ensuring that every child, regardless of their financial circumstances, has access to quality education and tutoring support</div>
            <div><strong>Who We Help:</strong> Students from low-income families, care leavers, refugee children, and those facing financial hardship</div>
            <div><strong>What We Provide:</strong> Free tutoring sessions, study materials, AI assistant access, and educational support</div>
            <div><strong>Current Impact:</strong> Supporting 150+ vulnerable students with over 500 hours of free tutoring monthly</div>
            <div><strong>Scholarship Program:</strong> Full academic year support including GCSE and A-Level preparation</div>
          </div>
          <div class="bg-red-50 p-3 rounded">
            <strong>How Your Donation Helps:</strong>
            <br />• £5 provides 1 hour of tutoring for a vulnerable student
            <br />• £25 covers a full week of AI assistant access
            <br />• £100 sponsors exam preparation materials for 10 students
            <br />• £500 funds a full scholarship for one student per term
          </div>
          <div class="bg-blue-50 p-3 rounded">
            <strong>Current Global Impact:</strong>
            <br />• Currently assisting with education in Morocco (Fez)
            <br />• Supporting 150+ vulnerable students with over 500 hours of free tutoring monthly
            <br />• Expanding to Gaza, Africa, and other destitute countries
            <br />• Our Live Tutors are making a difference and changing lives to create the next generation of Leaders and Entrepreneurs
          </div>
          <div class="mt-4 p-3 bg-purple-50 rounded">
            <strong>Our Vision:</strong> We hope to carry our work to communities worldwide where our Live Tutors can transform lives, nurture leadership, and develop the entrepreneurs who will build tomorrow's solutions.
          </div>
          <div class="mt-4 p-3 bg-green-50 rounded">
            <strong>How to Donate:</strong>
            <br />• Email: <a href="mailto:charity@ilearn-tutor.com" className="text-blue-600 hover:underline">charity@ilearn-tutor.com</a> for donation options
            <br />• Bank Transfer: Available for larger donations
            <br />• Corporate Sponsorship: Partner with us to sponsor students
            <br />• Volunteer Tutoring: Donate your time and expertise
          </div>
          <div class="mt-4 p-3 bg-yellow-50 rounded">
            <strong>Transparency Promise:</strong> 100% of donations go directly to student support. All administrative costs are covered separately to ensure maximum impact.
          </div>
        </div>
      `,
    },
  };

  const features = [
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Expert Tutors",
      description:
        "Qualified teachers specialising in UK curriculum from Key Stage 1 to A-Levels",
    },
    {
      icon: <Brain className="w-8 h-8 text-purple-600" />,
      title: "AI Assistant",
      description:
        "24/7 AI tutoring support for instant help with homework and concept clarification",
    },
    {
      icon: <Video className="w-8 h-8 text-green-600" />,
      title: "Video Sessions",
      description:
        "One-on-one video tutoring sessions with interactive whiteboard and screen sharing",
    },
    {
      icon: <FileText className="w-8 h-8 text-orange-600" />,
      title: "Study Materials",
      description:
        "Comprehensive library of UK curriculum-aligned resources and practice exercises",
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-red-600" />,
      title: "Progress Tracking",
      description:
        "Real-time analytics and progress reports for students and parents",
    },
    {
      icon: <MessageCircle className="w-8 h-8 text-indigo-600" />,
      title: "Messaging",
      description:
        "Secure in-app messaging between students, tutors, and parents",
    },
  ];

  const keyStages = [
    {
      name: "Key Stage 1",
      ages: "Ages 5-7",
      subjects: "Reading, Writing, Maths",
    },
    {
      name: "Key Stage 2",
      ages: "Ages 7-11",
      subjects: "Core subjects + Science",
    },
    {
      name: "Key Stage 3",
      ages: "Ages 11-14",
      subjects: "Extended curriculum",
    },
    { name: "Key Stage 4", ages: "Ages 14-16", subjects: "GCSE preparation" },
    {
      name: "A-Levels",
      ages: "Ages 16-18",
      subjects: "University preparation",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Header />
      <FloatingSocialButton />

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-pink-600/10"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            <Badge
              variant="secondary"
              className="mb-6 px-4 py-2 text-sm font-medium"
            >
              <Zap className="w-4 h-4 mr-2" />
              UK Curriculum Specialists • Ages 5-16
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Transform Learning
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Achieve Excellence
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {t("welcomeSubtitle") ||
                "Expert tutors, AI assistance, and comprehensive UK curriculum support from Key Stage 1 to A-Levels. Transform your child's academic potential with personalised learning."}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white px-8 py-4 text-lg font-bold"
                onClick={() => navigate("/signup/student")}
              >
                🎉 Start FREE 3-Day Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg"
                onClick={() => navigate("/apply-tutor")}
              >
                📝 Apply as Tutor
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {animatedStats.students.toLocaleString()}+
              </div>
              <div className="text-gray-600">Students Learning</div>
              <div className="text-xs text-blue-500 mt-1">
                🇬🇧 UK & 🇲🇦 Morocco (Fez)
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                {animatedStats.tutors.toLocaleString()}+
              </div>
              <div className="text-gray-600">Expert Tutors</div>
              <div className="text-xs text-purple-500 mt-1">
                Creating Future Leaders
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-pink-600 mb-2">
                {animatedStats.sessions.toLocaleString()}+
              </div>
              <div className="text-gray-600">Sessions Completed</div>
              <div className="text-xs text-pink-500 mt-1">
                🌍 Expanding to Gaza & Africa
              </div>
            </div>
          </div>

          {/* Global Mission Banner */}
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white text-center">
            <h3 className="text-xl font-semibold mb-2">
              Our Global Educational Mission
            </h3>
            <p className="text-blue-100">
              Currently transforming lives in <strong>Morocco (Fez)</strong> •
              Expanding to <strong>Gaza, Africa</strong> and other regions • Our
              Live Tutors are creating the next generation of{" "}
              <strong>Leaders and Entrepreneurs</strong> worldwide
            </p>
          </div>
        </div>
      </section>

      {/* Charity Causes & Global Impact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-red-50 via-pink-50 to-orange-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-full mb-6">
              <span className="text-2xl">❤️</span>
            </div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
              Supporting Vulnerable Students Worldwide
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Your donations directly fund free education for children facing
              hardship. We're transforming lives in Morocco, expanding to Gaza,
              Africa, and supporting vulnerable UK students.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🇲🇦</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Morocco (Fez)</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Currently supporting 80+ students with free education and
                  digital literacy programs
                </p>
                <Badge className="bg-red-100 text-red-700">
                  Active Program
                </Badge>
              </CardContent>
            </Card>

            <Card className="bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🇵🇸</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Gaza Support</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Preparing emergency education support for displaced children
                  and families
                </p>
                <Badge className="bg-green-100 text-green-700">
                  Launching Soon
                </Badge>
              </CardContent>
            </Card>

            <Card className="bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌍</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Africa Expansion</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Building educational partnerships across sub-Saharan Africa
                </p>
                <Badge className="bg-orange-100 text-orange-700">
                  In Development
                </Badge>
              </CardContent>
            </Card>

            <Card className="bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🇬🇧</span>
                </div>
                <h3 className="font-bold text-lg mb-2">UK Hardship Fund</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Supporting 70+ vulnerable UK students with free tutoring and
                  resources
                </p>
                <Badge className="bg-blue-100 text-blue-700">
                  Active Program
                </Badge>
              </CardContent>
            </Card>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                  Your Impact in Numbers
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">
                      Students supported monthly:
                    </span>
                    <span className="font-bold text-lg text-blue-600">
                      150+
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">
                      Free tutoring hours provided:
                    </span>
                    <span className="font-bold text-lg text-green-600">
                      500+ hours
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">
                      Countries with active programs:
                    </span>
                    <span className="font-bold text-lg text-purple-600">
                      2+ expanding
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">
                      Scholarship recipients (full year):
                    </span>
                    <span className="font-bold text-lg text-red-600">
                      25+ students
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                  Donation Impact
                </h3>
                <div className="space-y-3">
                  <div className="bg-red-50 p-3 rounded-lg">
                    <span className="font-bold text-red-700">£5</span> = 1 hour
                    of tutoring for a vulnerable student
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <span className="font-bold text-blue-700">£25</span> = Full
                    week of AI assistant access
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <span className="font-bold text-green-700">£100</span> =
                    Exam prep materials for 10 students
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <span className="font-bold text-purple-700">£500</span> =
                    Full scholarship for one student per term
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    onClick={async () => {
                      try {
                        const response = await fetch(
                          `${BACKEND_URL}/payments/direct-donation?amount=2500`,
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                          }
                        );
                        const result = await response.json();
                        if (result.success) {
                          window.location.href = result.checkout_url;
                        }
                      } catch (e) {
                        console.error("Payment error:", e);
                      }
                    }}
                    className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white py-3 px-6 rounded-lg font-bold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
                  >
                    ❤️ Donate £25 - Transform a Life
                  </button>
                  <button
                    onClick={() => navigate("/donate")}
                    className="w-full border-2 border-red-500 text-red-600 hover:bg-red-50 py-3 px-6 rounded-lg font-semibold transition-all duration-200"
                  >
                    🌍 View All Charity Causes
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-sm text-yellow-800 text-center">
                <strong>100% Transparency Promise:</strong> All donations go
                directly to student support. Administrative costs are covered
                separately to ensure maximum impact for vulnerable students.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us / Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              About I Learn Tutors
            </h2>
            <div className="max-w-4xl mx-auto space-y-6">
              <p className="text-xl text-gray-700 leading-relaxed">
                <strong>Our Mission:</strong> I Learn Tutors is dedicated to
                unlocking the intellectual potential of every student and
                nurturing the next generation of innovators, entrepreneurs, and
                academic achievers. We believe that quality education is the
                foundation for creating future changemakers who will drive
                progress and innovation in our world.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mt-12">
                <div className="bg-white rounded-lg p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <TrendingUp className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Empowering Knowledge
                    </h3>
                  </div>
                  <p className="text-gray-600">
                    We provide comprehensive, curriculum-aligned education that
                    goes beyond traditional learning. Our platform combines
                    expert Real time tutoring with cutting-edge AI technology to
                    create personalised learning experiences that adapt to each
                    student's unique needs and learning style.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                      <Brain className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Building Future Leaders
                    </h3>
                  </div>
                  <p className="text-gray-600">
                    We cultivate critical thinking, creativity, and
                    entrepreneurial mindset in students. Our tutors don't just
                    teach subjects—they inspire confidence, foster innovation,
                    and help students develop the skills needed to become
                    tomorrow's entrepreneurs and industry leaders.
                  </p>
                </div>
              </div>

              <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-4 text-center">
                  Why I Learn Tutors is Ideal for Everyone
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <Shield className="w-8 h-8 mx-auto mb-3 text-blue-200" />
                    <h4 className="font-semibold mb-2">For Students</h4>
                    <p className="text-blue-100 text-sm">
                      Personalised learning paths, 24/7 AI support, and expert
                      tutors who understand your unique goals and challenges.
                    </p>
                  </div>
                  <div className="text-center">
                    <Users className="w-8 h-8 mx-auto mb-3 text-purple-200" />
                    <h4 className="font-semibold mb-2">For Parents</h4>
                    <p className="text-purple-100 text-sm">
                      Complete transparency with progress tracking, Enhanced
                      DBS-checked tutors, and curriculum-aligned learning that
                      supports school success.
                    </p>
                  </div>
                  <div className="text-center">
                    <Award className="w-8 h-8 mx-auto mb-3 text-pink-200" />
                    <h4 className="font-semibold mb-2">For Educators</h4>
                    <p className="text-pink-100 text-sm">
                      Join our community of verified professionals, share your
                      expertise, earn competitive rates, and make a lasting
                      impact on student success.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="text-lg text-gray-700 font-medium">
                  "Education is the most powerful weapon which you can use to
                  change the world." - Nelson Mandela
                </p>
                <p className="text-gray-600 mt-4">
                  At I Learn Tutors, we're not just teaching subjects, we're
                  shaping minds, inspiring innovation, and building the
                  foundation for a brighter future. Whether you're a student
                  seeking academic excellence, a parent supporting your child's
                  journey, or an educator passionate about making a difference,
                  I Learn Tutors provides the tools, expertise, and community to
                  achieve extraordinary results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Everything Your Child Needs to Excel
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive learning platform combining human expertise with AI
              technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg"
              >
                <CardHeader>
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-200">
                    {feature.icon}
                  </div>
                  <CardTitle className="group-hover:text-blue-600 transition-colours duration-200">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* UK Curriculum Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">UK Curriculum Expertise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive support for every stage of your child's educational
              journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {keyStages.map((stage, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                    {index + 1}
                  </div>
                  <CardTitle className="text-lg group-hover:text-blue-600 transition-colours duration-200">
                    {stage.name}
                  </CardTitle>
                  <CardDescription className="font-semibold text-gray-700">
                    {stage.ages}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-gray-600">{stage.subjects}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Stage Practice Sessions & Unlimited Worksheets */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <img
                src="/ilearn-tutors-logo.png"
                alt="I Learn Tutors"
                className="w-16 h-16 object-contain mr-4"
                onError={(e) => {
                  e.target.src = "/ilearn-tutors-logo.svg";
                  e.target.onerror = null;
                }}
              />
              <h2 className="text-4xl font-bold">
                Key Stage Practice Sessions & Unlimited Worksheets
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive practice materials for every Key Stage - Unlimited
              access for subscribers
            </p>
          </div>

          {/* Key Stage Practice Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Practice Sessions */}
            <Card className="group hover:shadow-2xl transition-all duration-300">
              <CardHeader className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl">
                  Key Stage Practice Sessions
                </CardTitle>
                <CardDescription className="text-blue-100">
                  Interactive practice for all UK curriculum levels
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  {[
                    {
                      stage: "Key Stage 1 (Ages 5-7)",
                      subjects: "Phonics, Number bonds, Basic writing",
                      sessions: "50+ sessions",
                    },
                    {
                      stage: "Key Stage 2 (Ages 7-11)",
                      subjects:
                        "Times tables, Reading comprehension, Science basics",
                      sessions: "75+ sessions",
                    },
                    {
                      stage: "Key Stage 3 (Ages 11-14)",
                      subjects:
                        "Algebra, Literature analysis, Science concepts",
                      sessions: "100+ sessions",
                    },
                    {
                      stage: "Key Stage 4 (Ages 14-16)",
                      subjects: "GCSE preparation, Advanced topics",
                      sessions: "120+ sessions",
                    },
                    {
                      stage: "A-Levels (Ages 16-18)",
                      subjects: "University preparation, Specialist subjects",
                      sessions: "150+ sessions",
                    },
                  ].map((ks, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-lg p-4 hover:bg-blue-50 transition-colours"
                    >
                      <h4 className="font-bold text-lg text-blue-600">
                        {ks.stage}
                      </h4>
                      <p className="text-gray-600 text-sm mb-2">
                        {ks.subjects}
                      </p>
                      <Badge
                        variant="outline"
                        className="bg-green-100 text-green-800"
                      >
                        {ks.sessions}
                      </Badge>
                    </div>
                  ))}
                </div>
                <Button
                  className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  onClick={() => navigate("/exam-boards")}
                >
                  🎓 Edexcel, AQA, OCR Exam Prep
                </Button>
              </CardContent>
            </Card>

            {/* Unlimited Worksheets */}
            <Card className="group hover:shadow-2xl transition-all duration-300">
              <CardHeader className="text-center bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-t-lg">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl">Unlimited Worksheets</CardTitle>
                <CardDescription className="text-green-100">
                  Endless practice materials for subscribers
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  {[
                    {
                      language: "Arabic Language",
                      icon: "🇸🇦",
                      worksheets: "500+ worksheets",
                      features: "Audio pronunciation, Cultural content",
                    },
                    {
                      language: "French Language",
                      icon: "🇫🇷",
                      worksheets: "400+ worksheets",
                      features: "Native audio, Grammar focus",
                    },
                    {
                      language: "Spanish Language",
                      icon: "🇪🇸",
                      worksheets: "400+ worksheets",
                      features: "Pronunciation guides, Culture",
                    },
                    {
                      language: "English Language",
                      icon: "🇬🇧",
                      worksheets: "600+ worksheets",
                      features: "Phonics, Grammar, Writing",
                    },
                    {
                      language: "All Key Stage Subjects",
                      icon: "📚",
                      worksheets: "1000+ worksheets",
                      features: "Math, Science, History, Geography",
                    },
                  ].map((lang, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-lg p-4 hover:bg-green-50 transition-colours"
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-2xl">{lang.icon}</span>
                        <h4 className="font-bold text-lg text-green-600">
                          {lang.language}
                        </h4>
                      </div>
                      <Badge
                        variant="outline"
                        className="bg-orange-100 text-orange-800 mb-2"
                      >
                        {lang.worksheets}
                      </Badge>
                      <p className="text-gray-600 text-sm">{lang.features}</p>
                    </div>
                  ))}
                </div>
                <Button
                  className="w-full mt-6 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
                  onClick={() => navigate("/exam-boards")}
                >
                  🎯 UK Exam Board Practice
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Audio & Video Features */}
          <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-center mb-8">
                🎯 Real Audio & Video APIs Included
              </h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Volume2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">Professional Audio</h4>
                  <p className="text-purple-100">
                    Native pronunciation for Arabic, French, Spanish, English
                    with multiple accent options
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Video className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">Educational Videos</h4>
                  <p className="text-purple-100">
                    AI-generated educational content with cultural context and
                    interactive elements
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">
                    Multi-Language Support
                  </h4>
                  <p className="text-purple-100">
                    Complete support for 7+ languages with cultural immersion
                    content
                  </p>
                </div>
              </div>

              <div className="text-center mt-8">
                <Button
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-gray-100 font-bold text-wrap"
                  onClick={() => navigate("/unlimited-worksheets")}
                >
                  🚀 Subscribe for Unlimited Access - Start Learning Now!
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Charity Donation Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-50 via-pink-50 to-rose-50 border-y border-red-100">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-full p-3">
              <Users className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Help Vulnerable Students Access Quality Education
          </h2>
          <div className="space-y-3 max-w-2xl mx-auto">
            <p className="text-lg text-gray-700">
              Collectively helping vulnerable students all around the world.
            </p>
            <p className="text-2xl font-bold text-transparent bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text">
              "Be the Future of Your Future."
            </p>
            <p className="text-gray-600">
              Support students who can't afford tutoring. Currently assisting
              education in Morocco (Fez), with plans to expand to Gaza, Africa,
              and other destitute countries. Your donation helps our Live Tutors
              change lives and develop the next generation of Leaders and
              Entrepreneurs.
            </p>
          </div>

          {/* Global Mission Highlights */}
          <div className="mt-8 grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white rounded-lg p-4 shadow-md">
              <div className="mb-3">
                <img
                  src="https://primary.jwwb.nl/public/u/m/m/temp-zkjxmneyrcvqehjvmbsi/20250418_113242-high.jpg?enable-io=true&enable=upscale&crop=1600%2C1921%2Cx160%2Cy0%2Csafe&width=1070&height=1284"
                  alt="Aid work in Morocco - visiting local village schools April 2025"
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
              <div className="text-2xl mb-2">🇲🇦</div>
              <h3 className="font-semibold text-blue-600">Morocco (Fez)</h3>
              <p className="text-gray-600">
                Currently providing educational support and tutoring - Real
                photos from our April 2025 village school visits
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md">
              <div className="mb-3">
                <img
                  src="https://primary.jwwb.nl/unsplash/K0E6E0a0R3A.jpg?enable-io=true&enable=upscale&crop=1067%2C1280%2Cx427%2Cy0%2Csafe&width=800&height=960"
                  alt="Community outreach and educational support"
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
              <div className="text-2xl mb-2">🌍</div>
              <h3 className="font-semibold text-green-600">Gaza & Africa</h3>
              <p className="text-gray-600">
                Expanding to support education in challenging regions
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md">
              <div className="mb-3">
                <img
                  src="https://primary.jwwb.nl/unsplash/F-SN9vieh_Y.jpg?enable-io=true&enable=upscale&crop=1920%2C2304%2Cx0%2Cy286%2Csafe&width=800&height=960"
                  alt="Support services for vulnerable students"
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
              <div className="text-2xl mb-2">🚀</div>
              <h3 className="font-semibold text-purple-600">Future Leaders</h3>
              <p className="text-gray-600">I Learn Tutors</p>
            </div>
          </div>

          {/* Additional Impact Images */}
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4 shadow-md">
              <img
                src="https://primary.jwwb.nl/public/u/m/m/temp-zkjxmneyrcvqehjvmbsi/20250418_115715-high.jpg?enable-io=true&fit=bounds&width=1070&height=535"
                alt="Students engaged in learning activities"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="font-semibold text-gray-900 mb-2">
                Real Impact - Your Donations at Work
              </h4>
              <p className="text-gray-600 text-sm">
                Actual photos from our educational programs showing students
                engaged in transformative learning experiences
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md">
              <img
                src="https://primary.jwwb.nl/public/u/m/m/temp-zkjxmneyrcvqehjvmbsi/20250418_115618-high.jpg?enable-io=true&fit=bounds&width=1070&height=535"
                alt="Students participating in educational activities"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="font-semibold text-gray-900 mb-2">
                Building Future Leaders
              </h4>
              <p className="text-gray-600 text-sm">
                Empowering students worldwide to become tomorrow's entrepreneurs
                and changemakers through quality education
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={() => setShowDonationModal(true)}
                className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                ❤️ Donate Now - Support a Student
              </Button>
              <Button
                onClick={() => setShowSubscriptionModal(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                🚀 Subscribe Now - Premium Access
              </Button>
              <div className="text-sm text-gray-600">
                <span className="font-semibold">150+ students</span> currently
                supported • <span className="font-semibold">100%</span> goes to
                education
                <br />
                <span className="text-blue-600 font-medium">
                  🌍 Currently active in Morocco (Fez) • Expanding to Gaza &
                  Africa
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Parents Are Saying</h2>
            <p className="text-xl text-gray-600">
              Real stories from families using I Learn Tutors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Parent of Emma, Year 10",
                content:
                  "I Learn Tutors has transformed Emma's confidence in Mathematics. Her GCSE preparation is going brilliantly!",
                rating: 5,
              },
              {
                name: "David Chen",
                role: "Parent of Alex, Year 8",
                content:
                  "The AI assistant helps Alex with homework every evening. It's like having a tutor available 24/7.",
                rating: 5,
              },
              {
                name: "Lisa Williams",
                role: "Parent of Sophie, Year 12",
                content:
                  "The A-Level Physics tutor is exceptional. Sophie's grades have improved dramatically.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <CardDescription className="text-base leading-relaxed italic">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Child's Learning?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of families already using I Learn Tutors to achieve
            academic excellence
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate("/auth/student")}
              className="px-8 py-4 text-lg font-semibold bg-white text-blue-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              🎉 Start FREE 3-Day Trial
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
          <div className="mt-8 flex items-center justify-center space-x-8 text-sm opacity-75">
            <div className="flex items-center">
              <Shield className="w-4 h-4 mr-2" />
              Secure & Safe
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              24/7 Support
            </div>
            <div className="flex items-center">
              <Award className="w-4 h-4 mr-2" />
              Qualified Tutors
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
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
                        platformInfo["Find Tutors"].content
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
                        platformInfo["AI Assistant"].content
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
                        platformInfo["Study Materials"].content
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
                        platformInfo["Practice Tests"].content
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
                        supportInfo["Help Center"].content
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
                        supportInfo["Contact Us"].content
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
                        supportInfo["Safety"].content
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
                        supportInfo["Community"].content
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
                        supportInfo["About Us"].content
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
                        supportInfo["Work with us"].content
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
                        supportInfo["Quality Standards"].content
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
                        supportInfo["Partnerships"].content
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
                DBS Checked Tutors | Enhanced Safeguarding Standards | ICO
                Registered: ZB908996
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

      {/* Charity Donation Section - Standard Layout */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              🤝 Support Education for All
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Help us provide free tutoring to disadvantaged students across the
              UK and internationally
            </p>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto mt-3">
              Supporting vulnerable learners in Morocco (Fez), expanding to
              Gaza, Africa, and underserved communities worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">
                Make a Difference Today
              </h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span>£10 provides one hour of free tutoring</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span>£50 supports a student for one week</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span>£200 funds a month of comprehensive support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span>100% of donations go directly to student support</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <h4 className="text-xl font-bold mb-6 text-center">
                Choose Your Donation
              </h4>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <Button
                  className="h-16 text-lg font-bold bg-blue-500 hover:bg-blue-600"
                  onClick={() => handleDonationClick(10)}
                >
                  £10
                </Button>
                <Button
                  className="h-16 text-lg font-bold bg-green-500 hover:bg-green-600"
                  onClick={() => handleDonationClick(25)}
                >
                  £25
                </Button>
                <Button
                  className="h-16 text-lg font-bold bg-purple-500 hover:bg-purple-600"
                  onClick={() => handleDonationClick(50)}
                >
                  £50
                </Button>
                <Button
                  className="h-16 text-lg font-bold bg-red-500 hover:bg-red-600"
                  onClick={() => handleDonationClick(100)}
                >
                  £100
                </Button>
              </div>
              <Button
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-bold"
                onClick={() => handleDonationClick("custom")}
              >
                Custom Amount
              </Button>
              <p className="text-sm text-gray-500 mt-4 text-center">
                Secure donation powered by Stripe. Tax-deductible in the UK.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Charity Donation Modal */}
      <CharityDonation
        isOpen={showDonationModal}
        onClose={() => setShowDonationModal(false)}
      />

      {/* Subscription Payment Modal */}
      <SubscriptionPayment
        isOpen={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
        userId="guest-user"
      />

      {/* Main Footer with Little Learners Tab */}
      <MainFooter />
    </div>
  );
};
