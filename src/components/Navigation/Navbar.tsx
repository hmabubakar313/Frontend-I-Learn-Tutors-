import { SignInButton } from "@clerk/clerk-react";
import { ChevronDown, Menu, X } from "lucide-react";
import type React from "react";
import { useState } from "react";

// Types
interface NavItem {
  label: string;
  href: string;
}

// Logo Component
const Logo: React.FC = () => (
  <div className="flex items-center gap-3">
    <img
      src="/ilearn-tutors-logo.png"
      alt="I Learn Tutors"
      className="h-12 w-auto object-contain"
      onError={(e) => {
        e.currentTarget.src = "/ilearn-tutors-logo.svg";
      }}
    />
    <span className="hidden sm:block text-sm lg:text-base font-semibold bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent">
      Envision Transforming Entrepreneurs
    </span>
  </div>
);

// Navigation Component
const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "My Plans", href: "/subscription" },
    { label: "Donate Now", href: "/donate" },
    { label: "Assignments", href: "/assignment-help" },
    { label: "Worksheets", href: "/printable-worksheets" },
  ];

  return (
    <nav className="hidden lg:flex items-center">
      <ul className="flex items-center gap-8">
        {navItems.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="text-gray-700 hover:text-teal-600 transition-colors font-medium text-sm"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

// Mobile Menu Component
const MobileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-gray-700 hover:text-teal-600"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <div className="absolute top-20 left-0 right-0 bg-white border-b border-gray-200 shadow-lg z-50">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="space-y-1">
              <a
                href="/"
                className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Home
              </a>
              <a
                href="/subscription"
                className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                📈 My Plans
              </a>
              <a
                href="/donate"
                className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                ❤️ Donate Now
              </a>
              <a
                href="/assignment-help"
                className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                📝 Assignments
              </a>
              <a
                href="/printable-worksheets"
                className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                📄 Worksheets
              </a>

              {/* Sign Up Section */}
              <div className="border-t border-gray-200 pt-3 mt-3">
                <p className="px-4 text-xs font-semibold text-gray-500 mb-2">
                  Sign Up As:
                </p>
                <a
                  href="/signup/student"
                  className="block px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                >
                  👨‍🎓 Student
                </a>
                <a
                  href="/signup/parent"
                  className="block px-4 py-2 text-green-600 hover:bg-green-50 rounded-lg"
                >
                  👨‍👩‍👧‍👦 Parent
                </a>
                <a
                  href="/signup/tutor"
                  className="block px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg"
                >
                  👨‍🏫 Tutor
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Header Component
const Header: React.FC = () => {
  return (
    <header className="bg-white/95 backdrop-blur-sm fixed w-[80vw] md:w-[94vw] top-0 z-40 border-b border-gray-100 mx-[40px] mt-[40px] rounded-[60px] shadow-sm h-[80px]">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left Section - Logo */}
          <Logo />

          {/* Center Navigation - Desktop Only */}
          <Navigation />

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Country & Currency Selectors - Desktop */}
            <div className="hidden md:flex items-center gap-2">
              <button className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 px-3 py-1.5 rounded-full font-semibold text-sm transition-colors">
                <span>🇺🇸 USA</span>
                <ChevronDown size={14} />
              </button>
              <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-1.5 rounded-full font-semibold text-sm transition-colors">
                £25
              </button>
            </div>

            {/* Free Trial Button */}
            <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-full font-semibold text-sm transition-all shadow-md hover:shadow-lg whitespace-nowrap">
              Free Trial
            </button>

            {/* Sign In Button - Desktop */}
            <button className="hidden md:flex items-center gap-1 bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-full font-semibold text-sm transition-all shadow-md hover:shadow-lg">
              <SignInButton />
            </button>

            {/* Mobile Menu Toggle */}
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
