import type React from "react";

// badge import removed (not used in this component)

type Props = {
  openModal: (title: string, content: string) => void;
  safeguardingPolicy: string;
  gdprPolicy: string;
  refundPolicy: string;
  termsConditions: string;
  hardshipFunds: string;
  platformInfo: Record<string, { title: string; content: string }>;
  supportInfo: Record<string, { title: string; content: string }>;
};

const FooterContent: React.FC<Props> = ({
  openModal,
  safeguardingPolicy,
  gdprPolicy,
  refundPolicy,
  termsConditions,
  hardshipFunds,
  platformInfo,
  supportInfo,
}) => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/ilearn-tutors-logo.png"
                alt="I Learn Tutors - Professional Education Logo"
                className="w-12 h-12 object-contain bg-white rounded-md p-1"
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                I Learn Tutors
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              Empowering UK and international students with expert tutoring and
              AI-powered learning support across all Key Stages.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {Object.keys(platformInfo)
                .slice(0, 4)
                .map((k) => (
                  <li key={k}>
                    <button
                      onClick={() =>
                        openModal(
                          platformInfo[k].title,
                          platformInfo[k].content,
                        )
                      }
                      className="hover:text-white transition-colours text-left"
                    >
                      {k}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {Object.keys(supportInfo)
                .slice(0, 4)
                .map((k) => (
                  <li key={k}>
                    <button
                      onClick={() =>
                        openModal(supportInfo[k].title, supportInfo[k].content)
                      }
                      className="hover:text-white transition-colours text-left"
                    >
                      {k}
                    </button>
                  </li>
                ))}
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
                  onClick={() => openModal("🤝 Hardship Funds", hardshipFunds)}
                  className="hover:text-white transition-colours text-left"
                >
                  Hardship Funds
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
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
  );
};

export default FooterContent;
